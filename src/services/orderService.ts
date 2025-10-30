import { Order, OrderStatus, OrderGroup } from '../types/order.types';

// FAKE DATA - Danh sách đơn hàng mẫu
const FAKE_ORDERS: Order[] = [
  {
    id: 1,
    orderId: 'ORD_001',
    customerName: 'Nguyễn Văn A',
    mobilePhone: '0901234567',
    orderAmount: 250000,
    addressInput: '123 Láng Hạ, Đống Đa, Hà Nội',
    longitudeInput: 105.8086,
    latitudeInput: 21.0145,
    addressOutput: 'Kho Hà Nội',
    status: OrderStatus.IN_PROGRESS,
    updatedBy: 'driver1',
    createdAt: '2025-10-29T08:00:00',
    updatedAt: '2025-10-29T08:30:00',
  },
  {
    id: 2,
    orderId: 'ORD_002',
    customerName: 'Trần Thị B',
    mobilePhone: '0912345678',
    orderAmount: 350000,
    addressInput: '456 Giải Phóng, Hai Bà Trưng, Hà Nội',
    longitudeInput: 105.8438,
    latitudeInput: 20.9967,
    addressOutput: 'Kho Hà Nội',
    status: OrderStatus.IN_PROGRESS,
    updatedBy: 'driver1',
    createdAt: '2025-10-29T08:15:00',
    updatedAt: '2025-10-29T08:45:00',
  },
  {
    id: 3,
    orderId: 'ORD_003',
    customerName: 'Lê Văn C',
    mobilePhone: '0923456789',
    orderAmount: 180000,
    addressInput: '789 Nguyễn Trãi, Thanh Xuân, Hà Nội',
    longitudeInput: 105.8124,
    latitudeInput: 20.9952,
    addressOutput: 'Kho Hà Nội',
    status: OrderStatus.IN_PROGRESS,
    updatedBy: 'driver1',
    createdAt: '2025-10-29T08:30:00',
    updatedAt: '2025-10-29T09:00:00',
  },
  {
    id: 4,
    orderId: 'ORD_004',
    customerName: 'Phạm Thị D',
    mobilePhone: '0934567890',
    orderAmount: 420000,
    addressInput: '321 Cầu Giấy, Cầu Giấy, Hà Nội',
    longitudeInput: 105.7939,
    latitudeInput: 21.0333,
    addressOutput: 'Kho Hà Nội',
    status: OrderStatus.IN_PROGRESS,
    updatedBy: 'driver1',
    createdAt: '2025-10-29T08:45:00',
    updatedAt: '2025-10-29T09:15:00',
  },
  {
    id: 5,
    orderId: 'ORD_005',
    customerName: 'Hoàng Văn E',
    mobilePhone: '0945678901',
    orderAmount: 290000,
    addressInput: '567 Trần Duy Hưng, Cầu Giấy, Hà Nội',
    longitudeInput: 105.7989,
    latitudeInput: 21.0155,
    addressOutput: 'Kho Hà Nội',
    status: OrderStatus.ASSIGNED,
    updatedBy: 'system',
    createdAt: '2025-10-29T09:00:00',
    updatedAt: '2025-10-29T09:00:00',
  },
  {
    id: 6,
    orderId: 'ORD_006',
    customerName: 'Vũ Thị F',
    mobilePhone: '0956789012',
    orderAmount: 510000,
    addressInput: '890 Nguyễn Chí Thanh, Đống Đa, Hà Nội',
    longitudeInput: 105.8092,
    latitudeInput: 21.0189,
    addressOutput: 'Kho Hà Nội',
    status: OrderStatus.ASSIGNED,
    updatedBy: 'system',
    createdAt: '2025-10-29T09:15:00',
    updatedAt: '2025-10-29T09:15:00',
  },
  {
    id: 7,
    orderId: 'ORD_007',
    customerName: 'Đỗ Văn G',
    mobilePhone: '0967890123',
    orderAmount: 330000,
    addressInput: '234 Hoàng Quốc Việt, Cầu Giấy, Hà Nội',
    longitudeInput: 105.7892,
    latitudeInput: 21.0423,
    addressOutput: 'Kho Hà Nội',
    status: OrderStatus.ASSIGNED,
    updatedBy: 'system',
    createdAt: '2025-10-29T09:30:00',
    updatedAt: '2025-10-29T09:30:00',
  },
  {
    id: 8,
    orderId: 'ORD_008',
    customerName: 'Bùi Thị H',
    mobilePhone: '0978901234',
    orderAmount: 275000,
    addressInput: '678 Xuân Thủy, Cầu Giấy, Hà Nội',
    longitudeInput: 105.8012,
    latitudeInput: 21.0378,
    addressOutput: 'Kho Hà Nội',
    status: OrderStatus.ASSIGNED,
    updatedBy: 'system',
    createdAt: '2025-10-29T09:45:00',
    updatedAt: '2025-10-29T09:45:00',
  },
];

class OrderService {
  // Lấy tất cả đơn hàng
  async getAllOrders(): Promise<Order[]> {
    try {
      // TODO: Thay thế bằng API call thực
      // const response = await apiClient.get(API_ENDPOINTS.ORDERS);
      // return response.data;

      // FAKE API Response
      await this.simulateDelay(800);
      return [...FAKE_ORDERS];
    } catch (error) {
      throw error;
    }
  }

  // Lấy đơn hàng theo status
  async getOrdersByStatus(status: OrderStatus): Promise<Order[]> {
    try {
      // TODO: Thay thế bằng API call thực
      // const response = await apiClient.get(`${API_ENDPOINTS.ORDERS}?status=${status}`);
      // return response.data;

      // FAKE API Response
      await this.simulateDelay(600);
      return FAKE_ORDERS.filter((order) => order.status === status);
    } catch (error) {
      throw error;
    }
  }

  // Nhóm đơn hàng theo trạng thái (Đang giao & Chuẩn bị giao)
  async getOrderGroups(): Promise<OrderGroup> {
    try {
      await this.simulateDelay(800);
      return {
        inProgress: FAKE_ORDERS.filter(
          (order) => order.status === OrderStatus.IN_PROGRESS
        ),
        assigned: FAKE_ORDERS.filter(
          (order) => order.status === OrderStatus.ASSIGNED
        ),
      };
    } catch (error) {
      throw error;
    }
  }

  // Lấy đơn hàng theo ID
  async getOrderById(id: number): Promise<Order> {
    try {
      // TODO: Thay thế bằng API call thực
      // const response = await apiClient.get(API_ENDPOINTS.ORDER_BY_ID(id));
      // return response.data;

      // FAKE API Response
      await this.simulateDelay(500);
      const order = FAKE_ORDERS.find((o) => o.id === id);
      if (!order) {
        throw new Error('Không tìm thấy đơn hàng');
      }
      return order;
    } catch (error) {
      throw error;
    }
  }

  // Cập nhật trạng thái đơn hàng
  async updateOrderStatus(
    orderId: string,
    newStatus: OrderStatus
  ): Promise<Order> {
    try {
      // TODO: Thay thế bằng API call thực
      // const response = await apiClient.put(
      //   `${API_ENDPOINTS.UPDATE_ORDER_STATUS(orderId)}?newStatus=${newStatus}`
      // );
      // return response.data;

      // FAKE API Response
      await this.simulateDelay(500);
      const order = FAKE_ORDERS.find((o) => o.orderId === orderId);
      if (!order) {
        throw new Error('Không tìm thấy đơn hàng');
      }
      order.status = newStatus;
      order.updatedAt = new Date().toISOString();
      return order;
    } catch (error) {
      throw error;
    }
  }

  // Format tiền tệ VND
  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  }

  // Format ngày giờ
  formatDateTime(dateString: string): string {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  }

  // Format thời gian tương đối (vd: "2 giờ trước")
  formatRelativeTime(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return 'Vừa xong';
    if (minutes < 60) return `${minutes} phút trước`;
    if (hours < 24) return `${hours} giờ trước`;
    return `${days} ngày trước`;
  }

  // Hàm giả lập delay API
  private simulateDelay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

export default new OrderService();
