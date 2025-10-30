export enum OrderStatus {
  CREATED = 'CREATED',
  ASSIGNED = 'ASSIGNED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export interface Order {
  id: number;
  orderId: string;
  customerName: string;
  mobilePhone: string;
  orderAmount: number;
  addressInput: string;
  longitudeInput: number;
  latitudeInput: number;
  addressOutput: string;
  status: OrderStatus;
  updatedBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderResponse extends Order {}

export interface CreateOrderRequest {
  customerName: string;
  mobilePhone: string;
  orderAmount: number;
  addressInput: string;
  longitudeInput: number;
  latitudeInput: number;
  addressOutput: string;
  updatedBy: string;
}

// Group orders by status for tabs
export interface OrderGroup {
  inProgress: Order[];
  assigned: Order[];
}
