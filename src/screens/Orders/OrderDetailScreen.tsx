import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Linking,
} from 'react-native';
import { COLORS } from '../../constants/colors';
import orderService from '../../services/orderService';
import { Order, OrderStatus } from '../../types/order.types';
import { RootStackScreenProps } from '../../navigation/types';

type Props = RootStackScreenProps<'OrderDetail'>;

const OrderDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState<Order | null>(null);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    loadOrderDetail();
  }, []);

  const loadOrderDetail = async () => {
    try {
      const orderData = await orderService.getOrderById(route.params.orderId);
      setOrder(orderData);
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể tải thông tin đơn hàng');
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const handleCallCustomer = () => {
    if (order) {
      Linking.openURL(`tel:${order.mobilePhone}`);
    }
  };

  const handleOpenMap = () => {
    if (order) {
      const url = `https://www.google.com/maps/search/?api=1&query=${order.latitudeInput},${order.longitudeInput}`;
      Linking.openURL(url);
    }
  };

  const handleUpdateStatus = async (newStatus: OrderStatus) => {
    if (!order) return;

    setUpdating(true);
    try {
      await orderService.updateOrderStatus(order.orderId, newStatus);
      Alert.alert('Thành công', 'Đã cập nhật trạng thái đơn hàng', [
        {
          text: 'OK',
          onPress: () => {
            navigation.goBack();
          },
        },
      ]);
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể cập nhật trạng thái');
    } finally {
      setUpdating(false);
    }
  };

  const handleStartDelivery = () => {
    Alert.alert(
      'Bắt đầu giao hàng',
      'Bạn có chắc chắn muốn bắt đầu giao đơn hàng này?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Bắt đầu',
          onPress: () => handleUpdateStatus(OrderStatus.IN_PROGRESS),
        },
      ]
    );
  };

  const handleCompleteDelivery = () => {
    Alert.alert(
      'Hoàn thành giao hàng',
      'Xác nhận đã giao hàng thành công?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Hoàn thành',
          onPress: () => handleUpdateStatus(OrderStatus.COMPLETED),
        },
      ]
    );
  };

  const getStatusInfo = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.ASSIGNED:
        return {
          text: 'Chuẩn bị giao',
          color: COLORS.secondary,
          bgColor: COLORS.secondary + '30',
        };
      case OrderStatus.IN_PROGRESS:
        return {
          text: 'Đang giao',
          color: COLORS.primary,
          bgColor: COLORS.primary + '20',
        };
      case OrderStatus.COMPLETED:
        return {
          text: 'Đã giao',
          color: COLORS.success,
          bgColor: COLORS.success + '20',
        };
      case OrderStatus.CANCELLED:
        return {
          text: 'Đã hủy',
          color: COLORS.error,
          bgColor: COLORS.error + '20',
        };
      default:
        return {
          text: 'Đã tạo',
          color: COLORS.gray,
          bgColor: COLORS.gray + '20',
        };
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

  if (!order) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Không tìm thấy đơn hàng</Text>
      </View>
    );
  }

  const statusInfo = getStatusInfo(order.status);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chi tiết đơn hàng</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Order ID Card */}
        <View style={styles.orderIdCard}>
          <Text style={styles.orderIdLabel}>Mã đơn hàng</Text>
          <Text style={styles.orderIdValue}>{order.orderId}</Text>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: statusInfo.bgColor },
            ]}
          >
            <Text style={[styles.statusText, { color: statusInfo.color }]}>
              {statusInfo.text}
            </Text>
          </View>
        </View>

        {/* Amount Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>💰 Thông tin thanh toán</Text>
          </View>
          <View style={styles.amountRow}>
            <Text style={styles.amountLabel}>Tổng tiền</Text>
            <Text style={styles.amountValue}>
              {orderService.formatCurrency(order.orderAmount)}
            </Text>
          </View>
        </View>

        {/* Customer Info Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>👤 Thông tin khách hàng</Text>
          </View>
          <InfoRow label="Họ tên" value={order.customerName} />
          <InfoRow label="Số điện thoại" value={order.mobilePhone} />

          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleCallCustomer}
          >
            <Text style={styles.actionButtonText}>📞 Gọi điện</Text>
          </TouchableOpacity>
        </View>

        {/* Delivery Address Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>📍 Địa chỉ giao hàng</Text>
          </View>
          <Text style={styles.addressText}>{order.addressInput}</Text>
          <View style={styles.coordinatesRow}>
            <Text style={styles.coordinatesText}>
              📐 {order.latitudeInput.toFixed(6)}, {order.longitudeInput.toFixed(6)}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleOpenMap}
          >
            <Text style={styles.actionButtonText}>🗺️ Mở bản đồ</Text>
          </TouchableOpacity>
        </View>

        {/* Pickup Address Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>📦 Điểm lấy hàng</Text>
          </View>
          <Text style={styles.addressText}>{order.addressOutput}</Text>
        </View>

        {/* Timeline Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>🕒 Lịch sử</Text>
          </View>
          <TimelineItem
            time={orderService.formatDateTime(order.createdAt)}
            label="Đơn hàng được tạo"
          />
          <TimelineItem
            time={orderService.formatDateTime(order.updatedAt)}
            label="Cập nhật lần cuối"
            isLast
          />
        </View>
      </ScrollView>

      {/* Action Buttons */}
      {order.status === OrderStatus.ASSIGNED && (
        <View style={styles.bottomActions}>
          <TouchableOpacity
            style={[styles.bottomButton, styles.startButton]}
            onPress={handleStartDelivery}
            disabled={updating}
          >
            {updating ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <Text style={styles.bottomButtonText}>▶️ Bắt đầu giao hàng</Text>
            )}
          </TouchableOpacity>
        </View>
      )}

      {order.status === OrderStatus.IN_PROGRESS && (
        <View style={styles.bottomActions}>
          <TouchableOpacity
            style={[styles.bottomButton, styles.completeButton]}
            onPress={handleCompleteDelivery}
            disabled={updating}
          >
            {updating ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <Text style={styles.bottomButtonText}>✓ Hoàn thành giao hàng</Text>
            )}
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const InfoRow: React.FC<{ label: string; value: string }> = ({
                                                               label,
                                                               value,
                                                             }) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

const TimelineItem: React.FC<{
  time: string;
  label: string;
  isLast?: boolean;
}> = ({ time, label, isLast }) => (
  <View style={styles.timelineItem}>
    <View style={styles.timelineDot} />
    {!isLast && <View style={styles.timelineLine} />}
    <View style={styles.timelineContent}>
      <Text style={styles.timelineTime}>{time}</Text>
      <Text style={styles.timelineLabel}>{label}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundGray,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundGray,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: COLORS.gray,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundGray,
  },
  errorText: {
    fontSize: 16,
    color: COLORS.gray,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.primary,
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white + '30',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  orderIdCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orderIdLabel: {
    fontSize: 14,
    color: COLORS.gray,
    marginBottom: 8,
  },
  orderIdValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 12,
  },
  statusBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  amountLabel: {
    fontSize: 16,
    color: COLORS.gray,
  },
  amountValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  infoLabel: {
    fontSize: 14,
    color: COLORS.gray,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.black,
  },
  addressText: {
    fontSize: 15,
    color: COLORS.black,
    lineHeight: 22,
    marginBottom: 8,
  },
  coordinatesRow: {
    marginBottom: 12,
  },
  coordinatesText: {
    fontSize: 12,
    color: COLORS.gray,
    fontFamily: 'monospace',
  },
  actionButton: {
    backgroundColor: COLORS.primary,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  actionButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '600',
  },
  timelineItem: {
    flexDirection: 'row',
    paddingVertical: 8,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
    marginTop: 4,
    marginRight: 12,
  },
  timelineLine: {
    position: 'absolute',
    left: 5.5,
    top: 16,
    bottom: -8,
    width: 1,
    backgroundColor: COLORS.border,
  },
  timelineContent: {
    flex: 1,
  },
  timelineTime: {
    fontSize: 13,
    color: COLORS.gray,
    marginBottom: 2,
  },
  timelineLabel: {
    fontSize: 14,
    color: COLORS.black,
    fontWeight: '500',
  },
  bottomActions: {
    backgroundColor: COLORS.white,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  bottomButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  startButton: {
    backgroundColor: COLORS.primary,
  },
  completeButton: {
    backgroundColor: COLORS.success,
  },
  bottomButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default OrderDetailScreen;
