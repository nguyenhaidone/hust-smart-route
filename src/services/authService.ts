import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient, { API_ENDPOINTS } from './api';
import { LoginRequest, RegisterRequest, UserResponse, UserStatus } from '../types/user.types';

// FAKE DATA - Sẽ thay thế bằng API thực khi có backend
const FAKE_USERS: UserResponse[] = [
  {
    id: 1,
    username: 'driver1',
    name: 'Nguyễn Văn A',
    birthYear: 1990,
    hometown: 'Hà Nội',
    phone: '0901234567',
    address: '123 Đường Láng, Đống Đa, Hà Nội',
    licensePlate: '29A-12345',
    vehicleType: 'Xe tải',
    status: 'ACTIVE',
  },
  {
    id: 2,
    username: 'driver2',
    name: 'Trần Thị B',
    birthYear: 1985,
    hometown: 'Hồ Chí Minh',
    phone: '0912345678',
    address: '456 Nguyễn Huệ, Quận 1, TP.HCM',
    licensePlate: '51B-67890',
    vehicleType: 'Xe tải nhỏ',
    status: 'ACTIVE',
  },
];

class AuthService {
  // Đăng nhập
  async login(data: LoginRequest): Promise<UserResponse> {
    try {
      // TODO: Thay thế bằng API call thực
      // const response = await apiClient.post(API_ENDPOINTS.USERS + '/login', data);
      // return response.data;

      // FAKE API Response
      await this.simulateDelay(1000);

      const user = FAKE_USERS.find(
        (u) => u.username === data.username
      );

      if (!user) {
        throw new Error('Tên đăng nhập hoặc mật khẩu không đúng');
      }

      // Giả lập check password (trong thực tế sẽ check ở backend)
      if (data.password !== 'password123') {
        throw new Error('Tên đăng nhập hoặc mật khẩu không đúng');
      }

      // Lưu thông tin user vào AsyncStorage
      await AsyncStorage.setItem('user', JSON.stringify(user));
      await AsyncStorage.setItem('isLoggedIn', 'true');

      return user;
    } catch (error) {
      throw error;
    }
  }

  // Đăng ký
  async register(data: RegisterRequest): Promise<UserResponse> {
    try {
      // TODO: Thay thế bằng API call thực
      // const response = await apiClient.post(API_ENDPOINTS.USERS, data);
      // return response.data;

      // FAKE API Response
      await this.simulateDelay(1000);

      // Check username đã tồn tại
      const existingUser = FAKE_USERS.find((u) => u.username === data.username);
      if (existingUser) {
        throw new Error('Tên đăng nhập đã tồn tại');
      }

      const newUser: UserResponse = {
        id: FAKE_USERS.length + 1,
        username: data.username,
        name: data.name,
        birthYear: data.birthYear,
        hometown: data.hometown,
        phone: data.phone,
        address: data.address,
        licensePlate: data.licensePlate,
        vehicleType: data.vehicleType,
        status: data.status,
      };

      // Thêm user mới vào danh sách fake
      FAKE_USERS.push(newUser);

      // Lưu thông tin user vào AsyncStorage
      await AsyncStorage.setItem('user', JSON.stringify(newUser));
      await AsyncStorage.setItem('isLoggedIn', 'true');

      return newUser;
    } catch (error) {
      throw error;
    }
  }

  // Đăng xuất
  async logout(): Promise<void> {
    try {
      await AsyncStorage.removeItem('user');
      await AsyncStorage.removeItem('isLoggedIn');
    } catch (error) {
      throw error;
    }
  }

  // Kiểm tra trạng thái đăng nhập
  async isLoggedIn(): Promise<boolean> {
    try {
      const isLoggedIn = await AsyncStorage.getItem('isLoggedIn');
      return isLoggedIn === 'true';
    } catch (error) {
      console.log("🚀 ~ isLoggedIn ~ error: ", error);
      return false;
    }
  }

  // Lấy thông tin user hiện tại
  async getCurrentUser(): Promise<UserResponse | null> {
    try {
      const userJson = await AsyncStorage.getItem('user');
      if (userJson) {
        return JSON.parse(userJson);
      }
      return null;
    } catch (error) {
      console.log("🚀 ~ getCurrentUser ~ error: ", error);
      return null;
    }
  }

  // Hàm giả lập delay API
  private simulateDelay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

export default new AuthService();
