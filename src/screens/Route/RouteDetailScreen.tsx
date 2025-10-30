import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
  Animated,
  PanResponder,
  Dimensions,
  ScrollView,
} from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { COLORS } from '../../constants/colors';
import routeService from '../../services/routeService';
import backendRouteService from '../../services/backendRouteService';
import googleDirectionsService from '../../services/googleDirectionsService';
import { RouteResponse, RouteStep } from '../../types/route.types';
import { RootStackScreenProps } from '../../navigation/types';
import { styles } from './RouteDetailScreen.styles.ts';

const SCREEN_HEIGHT = Dimensions.get('window').height;
const DRAWER_PEEK_HEIGHT = 120; // Chiều cao khi thu gọn
const DRAWER_FULL_HEIGHT = SCREEN_HEIGHT * 0.65; // Chiều cao khi mở

type Props = RootStackScreenProps<'RouteDetail'>;

const RouteDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  // ===== TẤT CẢ useState phải ở đầu =====
  const [loading, setLoading] = useState(true);
  const [routeData, setRouteData] = useState<RouteResponse | null>(null);
  const [routeCoordinates, setRouteCoordinates] = useState<Array<{latitude: number; longitude: number}>>([]);
  const [loadingDirections, setLoadingDirections] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<{latitude: number; longitude: number} | null>(null);
  const [selectedStep, setSelectedStep] = useState<RouteStep | null>(null);
  const [isDrawerExpanded, setIsDrawerExpanded] = useState(false);
  const [scrollEnabled, setScrollEnabled] = useState(false);
  // ===== TẤT CẢ useRef phải sau useState =====
  const mapRef = useRef<MapView>(null);
  const drawerPosition = useRef(new Animated.Value(DRAWER_PEEK_HEIGHT)).current;
  const scrollViewRef = useRef<ScrollView>(null);

  // ===== TẤT CẢ useEffect phải cuối cùng =====
  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (routeData && currentLocation) {
      loadDirections();
    }
  }, [routeData, currentLocation]);

  // PanResponder cho drawer
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        // Chỉ handle pan nếu:
        // 1. Drawer đang thu gọn HOẶC
        // 2. Drawer đang mở và scroll ở top (cho phép kéo xuống)
        const isAtTop = !scrollEnabled;
        return !isDrawerExpanded || isAtTop;
      },
      onPanResponderGrant: () => {
        // Disable scroll khi bắt đầu drag drawer
        setScrollEnabled(false);
      },
      onPanResponderMove: (_, gestureState) => {
        const newHeight = DRAWER_PEEK_HEIGHT - gestureState.dy;

        // Giới hạn trong khoảng PEEK_HEIGHT đến FULL_HEIGHT
        if (newHeight >= DRAWER_PEEK_HEIGHT && newHeight <= DRAWER_FULL_HEIGHT) {
          drawerPosition.setValue(newHeight);
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        const velocity = gestureState.vy;
        const newHeight = DRAWER_PEEK_HEIGHT - gestureState.dy;

        // Quyết định expand hay collapse dựa trên:
        // 1. Velocity (tốc độ vuốt)
        // 2. Vị trí hiện tại

        if (velocity < -0.5) {
          // Vuốt lên nhanh → Expand
          expandDrawer();
        } else if (velocity > 0.5) {
          // Vuốt xuống nhanh → Collapse
          collapseDrawer();
        } else {
          // Vuốt chậm → Dựa vào vị trí
          const threshold = (DRAWER_FULL_HEIGHT + DRAWER_PEEK_HEIGHT) / 2;
          if (newHeight > threshold) {
            expandDrawer();
          } else {
            collapseDrawer();
          }
        }
      },
    })
  ).current;

  const expandDrawer = () => {
    setIsDrawerExpanded(true);
    Animated.spring(drawerPosition, {
      toValue: DRAWER_FULL_HEIGHT,
      useNativeDriver: false,
      tension: 50,
      friction: 8,
    }).start(() => {
      // Enable scroll sau khi drawer mở xong
      setScrollEnabled(true);
    });
  };

  const collapseDrawer = () => {
    setIsDrawerExpanded(false);
    setScrollEnabled(false);
    Animated.spring(drawerPosition, {
      toValue: DRAWER_PEEK_HEIGHT,
      useNativeDriver: false,
      tension: 50,
      friction: 8,
    }).start();
  };

  const handleStepPress = (step: RouteStep) => {
    setSelectedStep(step);
    // Zoom đến marker
    if (mapRef.current) {
      mapRef.current.animateToRegion({
        latitude: step.latitude,
        longitude: step.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }, 500);
    }
  };

  const loadData = async () => {
    try {
      const data = await routeService.getRouteById(route.params.routeId);
      setRouteData(data);

      // Lấy vị trí hiện tại
      const location = await routeService.getCurrentLocation();
      setCurrentLocation(location);
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể tải lộ trình');
    } finally {
      setLoading(false);
    }
  };

  const loadDirections = async () => {
    if (!routeData || !currentLocation) return;

    setLoadingDirections(true);
    try {
      const waypoints = routeData.optimizedRoute.map(step => ({
        latitude: step.latitude,
        longitude: step.longitude,
      }));

      // Gọi Backend Service (đang dùng mock data)
      console.log('🚀 Đang tải đường đi từ Backend...');

      const coordinates = await backendRouteService.getOptimizedRoute(
        currentLocation,
        waypoints
      );

      if (coordinates && coordinates.length > 0) {
        setRouteCoordinates(coordinates);
        console.log(`✅ Đã load ${coordinates.length} điểm thành công`);
      } else {
        throw new Error('Không có dữ liệu đường đi');
      }

    } catch (error) {
      console.error('❌ Lỗi khi load directions:', error);

      // Fallback: dùng interpolation
      console.log('📍 Fallback: Sử dụng interpolation');
      try {
        const destination = waypoints[waypoints.length - 1];
        const intermediateWaypoints = waypoints.slice(0, -1);

        const fallbackCoordinates = await googleDirectionsService.getDirections(
          currentLocation,
          destination,
          intermediateWaypoints
        );

        setRouteCoordinates(fallbackCoordinates);
      } catch (fallbackError) {
        console.error('❌ Fallback cũng lỗi:', fallbackError);

        // Last resort: đường thẳng
        const straightLine = [
          currentLocation,
          ...routeData.optimizedRoute.map(step => ({
            latitude: step.latitude,
            longitude: step.longitude,
          })),
        ];
        setRouteCoordinates(straightLine);
      }
    } finally {
      setLoadingDirections(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Đang tải...</Text>
      </View>
    );
  }

  if (!routeData) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Không tìm thấy lộ trình</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Quay lại</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Tính vị trí trung tâm
  const allCoordinates = routeData.optimizedRoute.map(step => ({
    latitude: step.latitude,
    longitude: step.longitude,
  }));

  if (currentLocation) {
    allCoordinates.unshift(currentLocation);
  }

  const centerLat = allCoordinates.reduce((sum, c) => sum + c.latitude, 0) / allCoordinates.length;
  const centerLng = allCoordinates.reduce((sum, c) => sum + c.longitude, 0) / allCoordinates.length;

  return (
    <View style={styles.container}>
      {/* Back button */}
      <TouchableOpacity
        style={styles.backButtonTop}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonTopText}>← Quay lại</Text>
      </TouchableOpacity>

      {/* Map */}
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: centerLat,
          longitude: centerLng,
          latitudeDelta: 0.1,
          longitudeDelta: 0.1,
        }}
        showsUserLocation={true}
      >
        {/* Marker vị trí hiện tại */}
        {currentLocation && (
          <Marker
            coordinate={currentLocation}
            title="Vị trí của bạn"
            pinColor="blue"
          />
        )}

        {/* Markers cho các điểm giao hàng */}
        {routeData.optimizedRoute.map((step) => (
          <Marker
            key={step.orderId}
            coordinate={{
              latitude: step.latitude,
              longitude: step.longitude,
            }}
            title={`${step.stepNumber}. ${step.customerName}`}
            description={step.address}
          >
            <View style={styles.markerContainer}>
              <View
                style={[
                  styles.markerCircle,
                  { backgroundColor: COLORS.primary },
                ]}
              >
                <Text style={styles.markerText}>{step.stepNumber}</Text>
              </View>
            </View>
          </Marker>
        ))}

        {/* Polyline - Đường đi thực tế hoặc đường thẳng */}
        {routeCoordinates.length > 1 && (
          <Polyline
            coordinates={routeCoordinates}
            strokeColor={COLORS.primary}
            strokeWidth={4}
            lineCap="round"
            lineJoin="round"
          />
        )}
      </MapView>

      {/* Loading indicator cho directions */}
      {loadingDirections && (
        <View style={styles.directionsLoader}>
          <ActivityIndicator size="small" color={COLORS.white} />
          <Text style={styles.directionsLoaderText}>Đang tải đường đi...</Text>
        </View>
      )}

      {/* Drawer Bottom Sheet */}
      <Animated.View
        style={[styles.drawer, { height: drawerPosition }]}
        {...panResponder.panHandlers}
      >
        {/* Drawer Handle - Kéo lên xuống */}
        <View style={styles.drawerHandleContainer}>
          <View style={styles.drawerHandleBar} />
        </View>

        {/* Drawer Header - Luôn hiển thị */}
        <View style={styles.drawerHeader}>
          <View style={styles.drawerHeaderTop}>
            <Text style={styles.drawerTitle}>Lộ trình #{routeData?.routeId}</Text>
            <View style={styles.drawerBadge}>
              <Text style={styles.drawerBadgeText}>
                {routeData?.optimizedRoute.length} điểm
              </Text>
            </View>
          </View>
          <View style={styles.drawerHeaderBottom}>
            <View style={styles.infoItem}>
              <Text style={styles.infoIcon}>📏</Text>
              <Text style={styles.infoValue}>
                {routeData?.totalDistance.toFixed(1)} km
              </Text>
            </View>
            <View style={styles.infoDivider} />
            <View style={styles.infoItem}>
              <Text style={styles.infoIcon}>⏱️</Text>
              <Text style={styles.infoValue}>
                {routeData?.totalTime} phút
              </Text>
            </View>
          </View>
        </View>

        {/* Drawer Content - ScrollView */}
        <ScrollView
          ref={scrollViewRef}
          style={styles.drawerContent}
          contentContainerStyle={styles.drawerContentContainer}
          scrollEnabled={scrollEnabled}
          showsVerticalScrollIndicator={false}
          bounces={true}
        >
          {routeData?.optimizedRoute.map((step, index) => (
            <TouchableOpacity
              key={step.orderId}
              style={[
                styles.stepCard,
                selectedStep?.orderId === step.orderId && styles.stepCardSelected,
              ]}
              onPress={() => handleStepPress(step)}
              activeOpacity={0.7}
            >
              {/* Step Number Badge - Góc trái */}
              <View style={styles.stepNumberContainer}>
                <View
                  style={[
                    styles.stepNumberBadge,
                    {
                      backgroundColor:
                        step.status === 'COMPLETED'
                          ? COLORS.success
                          : step.status === 'IN_PROGRESS'
                            ? COLORS.secondary
                            : COLORS.primary,
                    },
                  ]}
                >
                  <Text style={styles.stepNumberText}>{step.stepNumber}</Text>
                </View>
              </View>

              {/* Step Content */}
              <View style={styles.stepContent}>
                {/* Customer Name */}
                <Text style={styles.stepCustomerName} numberOfLines={1}>
                  {step.customerName}
                </Text>

                {/* Address */}
                <View style={styles.stepAddressRow}>
                  <Text style={styles.stepAddressIcon}>📍</Text>
                  <Text style={styles.stepAddress} numberOfLines={2}>
                    {step.address}
                  </Text>
                </View>

                {/* Details Row */}
                <View style={styles.stepDetailsRow}>
                  <View style={styles.stepDetailItem}>
                    <Text style={styles.stepDetailIcon}>🕒</Text>
                    <Text style={styles.stepDetailText}>{step.arrivalTime}</Text>
                  </View>
                  <View style={styles.stepDetailItem}>
                    <Text style={styles.stepDetailIcon}>📏</Text>
                    <Text style={styles.stepDetailText}>
                      {step.distance.toFixed(1)} km
                    </Text>
                  </View>
                  <View style={styles.stepDetailItem}>
                    <Text style={styles.stepDetailIcon}>⏱️</Text>
                    <Text style={styles.stepDetailText}>
                      {step.estimatedTime}p
                    </Text>
                  </View>
                </View>

                {/* Status Badge */}
                <View style={styles.stepFooter}>
                  <View
                    style={[
                      styles.statusBadge,
                      {
                        backgroundColor:
                          step.status === 'COMPLETED'
                            ? COLORS.success
                            : step.status === 'IN_PROGRESS'
                              ? COLORS.secondary
                              : COLORS.gray,
                      },
                    ]}
                  >
                    <Text style={styles.statusText}>
                      {step.status === 'COMPLETED'
                        ? '✓ Đã giao'
                        : step.status === 'IN_PROGRESS'
                          ? '→ Đang giao'
                          : '○ Chưa giao'}
                    </Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}

          {/* Bottom Padding */}
          <View style={styles.drawerBottomPadding} />
        </ScrollView>
      </Animated.View>
    </View>
  );
};


export default RouteDetailScreen;
