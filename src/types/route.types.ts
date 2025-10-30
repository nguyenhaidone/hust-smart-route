export interface Point {
  latitude: number;
  longitude: number;
  address?: string;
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
  status: string;
  updatedBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface RouteStep {
  stepNumber: number;
  orderId: string;
  customerName: string;
  address: string;
  latitude: number;
  longitude: number;
  estimatedTime: number;
  distance: number;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
  arrivalTime?: string;
}

export interface RouteResponse {
  optimizedRoute: RouteStep[];
  totalDistance: number;
  totalTime: number;
  isValid: boolean;
  message: string;
  routeId: number;
  status: string;
  idDriver: number;
}

export interface RouteRequest {
  orders: Order[];
  startPoint: Point;
  driverPointDTOS?: Point[];
  idDriver: number;
}
