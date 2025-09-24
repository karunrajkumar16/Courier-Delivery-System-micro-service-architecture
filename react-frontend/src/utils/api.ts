import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { 
  User, 
  AuthResponse, 
  Courier, 
  Product, 
  Shipment, 
  ApiResponse,
  LoginCredentials,
  RegisterCredentials,
  CreateCourierData,
  CreateShipmentData
} from '../types';

class ApiService {
  private api: AxiosInstance;
  private token: string | null = null;

  constructor() {
    this.api = axios.create({
      baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Load token from localStorage
    this.loadToken();

    // Request interceptor to add auth token
    this.api.interceptors.request.use((config) => {
      if (this.token) {
        config.headers.Authorization = `Bearer ${this.token}`;
      }
      return config;
    });

    // Response interceptor for error handling
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          this.clearToken();
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  private loadToken() {
    try {
      this.token = localStorage.getItem('jwt');
    } catch (error) {
      console.warn('Failed to load token from localStorage:', error);
    }
  }

  setToken(token: string) {
    this.token = token;
    try {
      localStorage.setItem('jwt', token);
    } catch (error) {
      console.warn('Failed to save token to localStorage:', error);
    }
  }

  clearToken() {
    this.token = null;
    try {
      localStorage.removeItem('jwt');
    } catch (error) {
      console.warn('Failed to remove token from localStorage:', error);
    }
  }

  getToken(): string | null {
    return this.token;
  }

  // Auth endpoints
  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    const response: AxiosResponse<AuthResponse> = await this.api.post('/api/auth/register', credentials);
    this.setToken(response.data.token);
    return response.data;
  }

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response: AxiosResponse<AuthResponse> = await this.api.post('/api/auth/login', credentials);
    this.setToken(response.data.token);
    return response.data;
  }

  logout() {
    this.clearToken();
  }

  // Courier endpoints
  async getCouriers(): Promise<Courier[]> {
    const response: AxiosResponse<ApiResponse<Courier[]>> = await this.api.get('/api/couriers');
    return response.data.data;
  }

  async getCourier(id: number): Promise<Courier> {
    const response: AxiosResponse<ApiResponse<Courier>> = await this.api.get(`/api/couriers/${id}`);
    return response.data.data;
  }

  async createCourier(data: CreateCourierData): Promise<Courier> {
    const response: AxiosResponse<ApiResponse<Courier>> = await this.api.post('/api/couriers', data);
    return response.data.data;
  }

  async updateCourier(id: number, data: Partial<CreateCourierData>): Promise<Courier> {
    const response: AxiosResponse<ApiResponse<Courier>> = await this.api.put(`/api/couriers/${id}`, data);
    return response.data.data;
  }

  async deleteCourier(id: number): Promise<void> {
    await this.api.delete(`/api/couriers/${id}`);
  }

  // Product endpoints
  async getProducts(): Promise<Product[]> {
    const response: AxiosResponse<ApiResponse<Product[]>> = await this.api.get('/api/products');
    return response.data.data;
  }

  async getProduct(id: number): Promise<Product> {
    const response: AxiosResponse<ApiResponse<Product>> = await this.api.get(`/api/products/${id}`);
    return response.data.data;
  }

  async createProduct(data: Partial<Product>): Promise<Product> {
    const response: AxiosResponse<ApiResponse<Product>> = await this.api.post('/api/products', data);
    return response.data.data;
  }

  // Tracking endpoints
  async createShipment(data: CreateShipmentData): Promise<Shipment> {
    const response: AxiosResponse<ApiResponse<Shipment>> = await this.api.post('/api/tracking', data);
    return response.data.data;
  }

  async getShipment(trackingId: string): Promise<Shipment> {
    const response: AxiosResponse<ApiResponse<Shipment>> = await this.api.get(`/api/tracking/${trackingId}`);
    return response.data.data;
  }

  async updateShipmentStatus(trackingId: string, status: string, note?: string): Promise<Shipment> {
    const response: AxiosResponse<ApiResponse<Shipment>> = await this.api.post(
      `/api/tracking/${trackingId}/status`,
      { status, note }
    );
    return response.data.data;
  }
}

export const apiService = new ApiService();
export default apiService;