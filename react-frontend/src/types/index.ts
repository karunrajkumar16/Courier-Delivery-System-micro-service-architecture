export interface User {
  id: number;
  name: string;
  email: string;
}

export interface AuthResponse {
  data: User;
  token: string;
}

export interface Courier {
  id: number;
  name: string;
  phone: string;
  vehicle?: string;
  status?: 'active' | 'inactive' | 'busy';
  location?: string;
  rating?: number;
  totalDeliveries?: number;
  createdAt: string;
  updatedAt?: string;
}

export interface Product {
  id: number;
  name: string;
  description?: string;
  weight?: number;
  price?: number;
  createdAt: string;
  updatedAt?: string;
}

export interface ShipmentHistory {
  status: string;
  at: string;
  note?: string;
}

export interface Shipment {
  id: number;
  trackingId: string;
  productId: number;
  courierId?: number;
  origin: string;
  destination: string;
  status: string;
  history: ShipmentHistory[];
  createdAt: string;
  updatedAt?: string;
}

export interface DashboardStats {
  totalCouriers: number;
  activeCouriers: number;
  totalDeliveries: number;
  pendingDeliveries: number;
  completedToday: number;
}

export interface ApiResponse<T> {
  data: T;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}

export interface CreateCourierData {
  name: string;
  phone: string;
  vehicle?: string;
}

export interface CreateShipmentData {
  productId: number;
  origin: string;
  destination: string;
  courierId?: number;
}