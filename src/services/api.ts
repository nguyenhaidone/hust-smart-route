import axios from 'axios';

// Base URL - Thay đổi khi có backend thực
const BASE_URL = 'http://localhost:8080';

export const API_ENDPOINTS = {
  // User Service
  USERS: '/api/users',
  USER_BY_ID: (id: number) => `/api/users/${id}`,
  USERS_BY_STATUS: '/api/users/get-by-status',

  // Order Service
  ORDERS: '/api/v1.0/orders',
  ORDER_BY_ID: (id: number) => `/api/v1.0/orders/${id}`,
  UPDATE_ORDER_STATUS: (orderId: string) => `/api/v1.0/orders/${orderId}/status`,

  // Routing Service
  ROUTING_OPTIMIZATION: '/v1.0/api/routing-optimization',
  ROUTE_BY_ID: (routeId: number) => `/v1.0/api/route/${routeId}`,
  UPDATE_ROUTE_STATUS: (routeId: number) => `/v1.0/api/${routeId}/status`,
  HEALTH: '/v1.0/api/health',
};

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Có thể thêm token vào đây nếu cần
    // const token = await AsyncStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      // Server responded with error
      console.error('API Error:', error.response.data);
    } else if (error.request) {
      // Request made but no response
      console.error('Network Error:', error.request);
    } else {
      // Something else happened
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

export default apiClient;
