import { RouteResponse, RouteRequest, RouteStep } from '../types/route.types';

// FAKE DATA - Lộ trình mẫu ở Hà Nội
const FAKE_ROUTE_RESPONSE: RouteResponse = {
  routeId: 1,
  idDriver: 1,
  status: 'IN_PROGRESS',
  isValid: true,
  message: 'Lộ trình tối ưu đã được tạo',
  totalDistance: 15.8, // km
  totalTime: 45, // phút
  optimizedRoute: [
    {
      stepNumber: 1,
      orderId: 'ORD_001',
      customerName: 'Nguyễn Văn A',
      address: '123 Láng Hạ, Đống Đa, Hà Nội',
      latitude: 21.0145,
      longitude: 105.8086,
      estimatedTime: 10,
      distance: 3.2,
      status: 'COMPLETED',
      arrivalTime: '09:30',
    },
    {
      stepNumber: 2,
      orderId: 'ORD_002',
      customerName: 'Trần Thị B',
      address: '456 Giải Phóng, Hai Bà Trưng, Hà Nội',
      latitude: 20.9967,
      longitude: 105.8438,
      estimatedTime: 15,
      distance: 5.6,
      status: 'IN_PROGRESS',
      arrivalTime: '09:55',
    },
    {
      stepNumber: 3,
      orderId: 'ORD_003',
      customerName: 'Lê Văn C',
      address: '789 Nguyễn Trãi, Thanh Xuân, Hà Nội',
      latitude: 20.9952,
      longitude: 105.8124,
      estimatedTime: 12,
      distance: 4.2,
      status: 'PENDING',
      arrivalTime: '10:22',
    },
    {
      stepNumber: 4,
      orderId: 'ORD_004',
      customerName: 'Phạm Thị D',
      address: '321 Cầu Giấy, Cầu Giấy, Hà Nội',
      latitude: 21.0333,
      longitude: 105.7939,
      estimatedTime: 8,
      distance: 2.8,
      status: 'PENDING',
      arrivalTime: '10:42',
    },
  ],
};

class RouteService {
  // Lấy lộ trình tối ưu
  async getOptimizedRoute(request: RouteRequest): Promise<RouteResponse> {
    try {
      // TODO: Thay thế bằng API call thực
      // const response = await apiClient.post(API_ENDPOINTS.ROUTING_OPTIMIZATION, request);
      // return response.data;

      // FAKE API Response
      await this.simulateDelay(1500);
      return FAKE_ROUTE_RESPONSE;
    } catch (error) {
      throw error;
    }
  }

  // Lấy lộ trình theo ID
  async getRouteById(routeId: number): Promise<RouteResponse> {
    try {
      // TODO: Thay thế bằng API call thực
      // const response = await apiClient.get(API_ENDPOINTS.ROUTE_BY_ID(routeId));
      // return response.data;

      // FAKE API Response
      await this.simulateDelay(800);
      return FAKE_ROUTE_RESPONSE;
    } catch (error) {
      throw error;
    }
  }

  // Cập nhật trạng thái bước lộ trình
  async updateStepStatus(
    routeId: number,
    stepNumber: number,
    status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED'
  ): Promise<RouteStep> {
    try {
      // TODO: Thay thế bằng API call thực

      // FAKE API Response
      await this.simulateDelay(500);
      const step = FAKE_ROUTE_RESPONSE.optimizedRoute.find(
        (s) => s.stepNumber === stepNumber
      );
      if (step) {
        step.status = status;
        return step;
      }
      throw new Error('Không tìm thấy bước lộ trình');
    } catch (error) {
      throw error;
    }
  }

  // Lấy vị trí hiện tại (giả lập)
  async getCurrentLocation(): Promise<{ latitude: number; longitude: number }> {
    // Trong thực tế sẽ dùng Geolocation.getCurrentPosition()
    // FAKE: Vị trí xuất phát ở Hà Nội (gần Hồ Hoàn Kiếm)
    await this.simulateDelay(300);
    return {
      latitude: 21.0285,
      longitude: 105.8542,
    };
  }

  // Hàm giả lập delay API
  private simulateDelay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

export default new RouteService();
