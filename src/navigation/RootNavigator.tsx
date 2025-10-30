import React from 'react';
import { ActivityIndicator, View, StyleSheet, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { COLORS } from '../constants/colors';
import { useAuth } from '../contexts/AuthContext';

// Navigators
import AuthNavigator from './AuthNavigator';
import MainTabNavigator from './MainTabNavigator';

// Screens
import RouteDetailScreen from '../screens/Route/RouteDetailScreen';
import OrderDetailScreen from '../screens/Orders/OrderDetailScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator: React.FC = () => {
  const { isLoggedIn, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Đang tải...</Text>
      </View>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      {!isLoggedIn ? (
        // Auth Stack - Khi chưa đăng nhập
        <Stack.Screen
          name="Auth"
          component={AuthNavigator}
          options={{
            headerShown: false,
            animationTypeForReplace: 'pop',
          }}
        />
      ) : (
        // Main Stack - Khi đã đăng nhập
        <>
          <Stack.Screen
            name="Main"
            component={MainTabNavigator}
            options={{
              headerShown: false,
              animationTypeForReplace: 'push',
            }}
          />

          <Stack.Screen
            name="RouteDetail"
            component={RouteDetailScreen}
            options={{
              headerShown: false,
              presentation: 'card',
              animation: 'slide_from_bottom',
            }}
          />

          <Stack.Screen
            name="OrderDetail"
            component={OrderDetailScreen}
            options={{
              headerShown: false,
              presentation: 'card',
              animation: 'slide_from_right',
            }}
          />
        </>
      )}
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: COLORS.gray,
  },
});

export default RootNavigator;
