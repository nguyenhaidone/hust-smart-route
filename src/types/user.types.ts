export enum UserStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export interface User {
  id: number;
  name: string;
  birthYear: number;
  hometown: string;
  phone: string;
  address: string;
  licensePlate: string;
  vehicleType: string;
  username: string;
  password: string;
  status: UserStatus;
}

export interface UserResponse {
  id: number;
  username: string;
  name: string;
  birthYear: number;
  hometown: string;
  phone: string;
  address: string;
  licensePlate: string;
  vehicleType: string;
  status: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  birthYear: number;
  hometown: string;
  phone: string;
  address: string;
  licensePlate: string;
  vehicleType: string;
  username: string;
  password: string;
  status: UserStatus;
}
