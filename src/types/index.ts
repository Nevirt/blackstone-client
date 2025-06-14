// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: string[];
}

// Product types
export interface Product {
  id: number;
  nombre: string;
  descripcion?: string;
  precio: number;
  precioDescuento?: number;
  categoriaId: number;
  nombreCategoria?: string;
  imagenUrl?: string;
  tallas?: string;
  colores?: string;
  stock: number;
  activo: boolean;
  fechaCreacion: string;
}

export interface ProductFilter {
  busqueda?: string;
  categoriaId?: number;
  precioMin?: number;
  precioMax?: number;
  soloActivos?: boolean;
  ordenarPor?: 'nombre' | 'precio' | 'fecha';
  descendente?: boolean;
  page?: number;
  pageSize?: number;
}

// Pagination types
export interface PagedResult<T> {
  data: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

// Category types
export interface Category {
  id: number;
  nombre: string;
  descripcion?: string;
  imagenUrl?: string;
  activo: boolean;
  orden?: number;
  fechaCreacion: string;
  cantidadProductos: number;
}

// Order types
export interface Order {
  id: number;
  usuarioId: number;
  nombreUsuario?: string;
  emailUsuario?: string;
  numeroOrden: string;
  estado: string;
  total: number;
  subtotal: number;
  impuestos?: number;
  costoEnvio?: number;
  direccionEnvio?: string;
  ciudadEnvio?: string;
  codigoPostalEnvio?: string;
  metodoPago?: string;
  notas?: string;
  fechaCreacion: string;
  detallesOrden: OrderDetail[];
}

export interface OrderDetail {
  id: number;
  ordenId: number;
  productoId: number;
  nombreProducto?: string;
  imagenProducto?: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
  talla?: string;
  color?: string;
  fechaCreacion: string;
}

export interface CreateOrderDetail {
  productoId: number;
  cantidad: number;
  talla?: string;
  color?: string;
}

export interface CreateOrder {
  usuarioId: number;
  direccionEnvio?: string;
  ciudadEnvio?: string;
  codigoPostalEnvio?: string;
  metodoPago?: string;
  notas?: string;
  detallesOrden: CreateOrderDetail[];
}

// User types
export interface User {
  id: number;
  nombre: string;
  apellido: string;
  email: string;
  telefono?: string;
  direccion?: string;
  ciudad?: string;
  codigoPostal?: string;
  activo: boolean;
  fechaCreacion: string;
}

// Cart types
export interface CartItem {
  id: number;
  product: Product;
  quantity: number;
  size?: string;
  color?: string;
}

// Store types
export interface CartStore {
  items: CartItem[];
  addItem: (product: Product, quantity: number, size?: string, color?: string) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

// UI types
export interface LoadingState {
  [key: string]: boolean;
}

export interface ErrorState {
  [key: string]: string | null;
}