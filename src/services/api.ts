import axios from 'axios';
import { 
  ApiResponse, 
  Product, 
  ProductFilter, 
  PagedResult, 
  Category, 
  Order, 
  CreateOrder,
  User 
} from '../types';

class ApiService {
  private api;

  constructor() {
    this.api = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5155/api',
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor
    this.api.interceptors.request.use(
      (config: any) => {
        // Add auth token if available
        const token = localStorage.getItem('authToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error: any) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.api.interceptors.response.use(
      (response: any) => {
        return response;
      },
      (error: any) => {
        if (error.response?.status === 401) {
          // Handle unauthorized access
          localStorage.removeItem('authToken');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Products API
  async getProducts(filter?: ProductFilter): Promise<PagedResult<Product>> {
    const params = new URLSearchParams();
    
    if (filter) {
      Object.entries(filter).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, value.toString());
        }
      });
    }

    const response = await this.api.get<ApiResponse<PagedResult<Product>>>(
      `/productos?${params.toString()}`
    );
    
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.message || 'Error al obtener productos');
    }
    
    return response.data.data;
  }

  async getProduct(id: number): Promise<Product> {
    const response = await this.api.get<ApiResponse<Product>>(`/productos/${id}`);
    
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.message || 'Error al obtener el producto');
    }
    
    return response.data.data;
  }

  // Categories API
  async getCategories(soloActivas: boolean = true): Promise<Category[]> {
    const response = await this.api.get<ApiResponse<Category[]>>(
      `/categorias?soloActivas=${soloActivas}`
    );
    
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.message || 'Error al obtener categorías');
    }
    
    return response.data.data;
  }

  async getCategory(id: number): Promise<Category> {
    const response = await this.api.get<ApiResponse<Category>>(`/categorias/${id}`);
    
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.message || 'Error al obtener la categoría');
    }
    
    return response.data.data;
  }

  // Orders API
  async createOrder(order: CreateOrder): Promise<Order> {
    const response = await this.api.post<ApiResponse<Order>>('/ordenes', order);
    
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.message || 'Error al crear la orden');
    }
    
    return response.data.data;
  }

  async getOrder(id: number): Promise<Order> {
    const response = await this.api.get<ApiResponse<Order>>(`/ordenes/${id}`);
    
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.message || 'Error al obtener la orden');
    }
    
    return response.data.data;
  }

  async getUserOrders(userId: number): Promise<Order[]> {
    const response = await this.api.get<ApiResponse<Order[]>>(`/ordenes/usuario/${userId}`);
    
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.message || 'Error al obtener las órdenes del usuario');
    }
    
    return response.data.data;
  }

  // Users API
  async getUser(id: number): Promise<User> {
    const response = await this.api.get<ApiResponse<User>>(`/usuarios/${id}`);
    
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.message || 'Error al obtener el usuario');
    }
    
    return response.data.data;
  }

  // Search API
  async searchProducts(query: string, limit: number = 5): Promise<Product[]> {
    const filter: ProductFilter = {
      busqueda: query,
      pageSize: limit,
      page: 1,
    };
    
    const result = await this.getProducts(filter);
    return result.data;
  }

  // Helper methods
  getImageUrl(imagePath?: string): string {
    if (!imagePath) {
      return '/images/placeholder-product.jpg';
    }
    
    if (imagePath.startsWith('http')) {
      return imagePath;
    }
    
    return `${process.env.NEXT_PUBLIC_API_URL || 'https://localhost:7000'}/${imagePath}`;
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }
}

export const apiService = new ApiService();
export default apiService; 