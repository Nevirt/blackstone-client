# BlackStone Client - Frontend

Frontend de la tienda de ropa BlackStone desarrollado con Next.js, React, TypeScript y Material-UI.

## Características

- **Framework**: Next.js 14 con App Router
- **UI**: React + TypeScript + Material-UI
- **Estado**: Zustand para gestión del carrito
- **Estilos**: Material-UI Theme + Tailwind CSS
- **API**: Axios para comunicación con backend
- **Responsive**: Diseño adaptable para móviles y desktop
- **Tema**: Paleta BlackStone (negro y blanco)

## Estructura del Proyecto

```
blackstone-client/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx         # Layout raíz
│   │   ├── page.tsx           # Página principal
│   │   ├── productos/         # Páginas de productos
│   │   └── globals.css        # Estilos globales
│   ├── components/            # Componentes React
│   │   ├── Layout/            # Componentes de layout
│   │   │   ├── Layout.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── FilterDrawer.tsx
│   │   └── Product/           # Componentes de productos
│   ├── services/              # Servicios de API
│   │   └── api.ts
│   ├── store/                 # Estado global
│   │   └── cartStore.ts
│   ├── theme/                 # Tema de Material-UI
│   │   └── theme.ts
│   └── types/                 # Tipos TypeScript
│       └── index.ts
├── public/                    # Archivos estáticos
├── package.json
└── README.md
```

## Instalación y Configuración

### Prerrequisitos

- Node.js 18+ 
- npm o yarn
- Backend BlackStone.Api ejecutándose

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd blackstone-client
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   # o
   yarn install
   ```

3. **Configurar variables de entorno**
   
   Crear un archivo `.env.local` en la raíz del proyecto:
   ```env
   NEXT_PUBLIC_API_URL=https://localhost:7000/api
   ```

4. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   # o
   yarn dev
   ```

5. **Acceder a la aplicación**
   - Frontend: `http://localhost:3000`

## Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Ejecutar en modo desarrollo
npm run build        # Construir para producción
npm run start        # Ejecutar build de producción
npm run lint         # Ejecutar ESLint
npm run type-check   # Verificar tipos TypeScript
```

## Estructura de Páginas

### Página Principal (`/`)
- **Hero Section**: Presentación de la marca
- **Categorías**: Grid de categorías principales
- **Productos Destacados**: Últimos productos agregados
- **Call to Action**: Botón para explorar colección completa

### Listado de Productos (`/productos`)
- **Filtros avanzados**: Por categoría, precio, ordenamiento
- **Búsqueda**: Por nombre y descripción
- **Paginación**: 12 productos por página
- **Vista responsive**: Grid adaptable

### Detalle de Producto (`/productos/[id]`)
- **Galería de imágenes**: Carrusel de fotos
- **Información detallada**: Descripción, precios, stock
- **Selección de variantes**: Tallas y colores
- **Agregar al carrito**: Con opciones de cantidad

### Carrito de Compras (`/carrito`)
- **Resumen de productos**: Lista de items seleccionados
- **Gestión de cantidad**: Incrementar/decrementar/eliminar
- **Cálculo de totales**: Subtotal, envío, impuestos
- **Proceso de checkout**: Formulario de datos y confirmación

## Características del UI/UX

### Tema BlackStone
- **Colores primarios**: Negro (#000000)
- **Colores secundarios**: Blanco (#FFFFFF)
- **Tipografía**: Inter font family
- **Componentes**: Material-UI personalizado

### Animaciones y Transiciones
- **Hover effects**: En tarjetas y botones
- **Loading states**: Spinners y skeletons
- **Smooth transitions**: 0.2s - 0.3s ease-in-out
- **Transform animations**: translateY en hover

### Responsive Design
- **Breakpoints**: xs (0px), sm (600px), md (900px), lg (1200px), xl (1536px)
- **Mobile-first**: Diseño optimizado para móviles
- **Adaptive grid**: Diferentes columnas según pantalla
- **Touch-friendly**: Botones y enlaces apropiados para touch

## Gestión de Estado

### Carrito de Compras (Zustand)
```typescript
// Agregar producto al carrito
const addItem = useCartStore((state) => state.addItem);
addItem(product, quantity, size, color);

// Obtener total de items
const totalItems = useCartStore((state) => state.getTotalItems());

// Obtener precio total
const totalPrice = useCartStore((state) => state.getTotalPrice());
```

### Persistencia
- **localStorage**: Carrito persiste entre sesiones
- **Zustand persist**: Middleware automático
- **Hidratación**: Restauración del estado en SSR

## Servicios de API

### Configuración Base
```typescript
// services/api.ts
const apiService = new ApiService();
const baseURL = process.env.NEXT_PUBLIC_API_URL || 'https://localhost:7000/api';
```

### Métodos Principales
```typescript
// Obtener productos con filtros
const products = await apiService.getProducts({
  busqueda: 'camisa',
  categoriaId: 1,
  precioMin: 10000,
  precioMax: 50000,
  page: 1,
  pageSize: 12
});

// Obtener producto específico
const product = await apiService.getProduct(productId);

// Crear orden
const order = await apiService.createOrder({
  usuarioId: 1,
  detallesOrden: [
    { productoId: 1, cantidad: 2, talla: 'M', color: 'Negro' }
  ]
});
```

### Manejo de Errores
- **Try-catch blocks**: En todas las llamadas async
- **Error boundaries**: Para errores de React
- **User feedback**: Notificaciones y alerts
- **Fallback UI**: Estados de error amigables

## Optimizaciones de Performance

### Next.js Features
- **Server Components**: Renderizado en servidor
- **Static Generation**: Para páginas estáticas
- **Image Optimization**: Componente Image de Next.js
- **Code Splitting**: Lazy loading automático

### Cargas Lazy
```typescript
// Componentes bajo demanda
const ProductGallery = lazy(() => import('./ProductGallery'));
const CheckoutForm = lazy(() => import('./CheckoutForm'));
```

### Memoización
```typescript
// Prevenir re-renders innecesarios
const MemoizedProductCard = memo(ProductCard);
const filteredProducts = useMemo(() => 
  products.filter(p => p.categoria === selectedCategory), 
  [products, selectedCategory]
);
```

## SEO y Metadatos

### Configuración Base
```typescript
// app/layout.tsx
export const metadata: Metadata = {
  title: 'BlackStone - Tienda de Ropa Moderna',
  description: 'Descubre las últimas tendencias en moda...',
  keywords: ['ropa', 'moda', 'blackstone'],
  viewport: 'width=device-width, initial-scale=1',
};
```

### Metadatos Dinámicos
```typescript
// app/productos/[id]/page.tsx
export async function generateMetadata({ params }): Promise<Metadata> {
  const product = await getProduct(params.id);
  return {
    title: `${product.nombre} - BlackStone`,
    description: product.descripcion,
  };
}
```

## Variables de Entorno

```env
# .env.local
NEXT_PUBLIC_API_URL=https://localhost:7000/api
NEXT_PUBLIC_STRIPE_KEY=pk_test_...
NEXT_PUBLIC_GOOGLE_ANALYTICS=G-...
```

## Deployment

### Vercel (Recomendado)
```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Configurar variables de entorno en dashboard
```

### Build Manual
```bash
# Construir para producción
npm run build

# Ejecutar servidor de producción
npm start
```

## Testing

### Unit Tests
```bash
# Instalar dependencias de testing
npm install --save-dev @testing-library/react @testing-library/jest-dom

# Ejecutar tests
npm test
```

### E2E Tests
```bash
# Instalar Cypress
npm install --save-dev cypress

# Ejecutar tests E2E
npm run cypress:open
```

## Contribución

1. Fork el repositorio
2. Crear rama feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

## Próximas Mejoras

- [ ] PWA (Progressive Web App)
- [ ] Notificaciones push
- [ ] Wishlist de productos
- [ ] Comparador de productos
- [ ] Reviews y ratings
- [ ] Chat en vivo
- [ ] Múltiples idiomas (i18n)
- [ ] Tema oscuro/claro
- [ ] Realidad aumentada (AR) para prueba virtual
- [ ] Recomendaciones AI

## Soporte

Para problemas técnicos:
1. Revisar la consola del navegador
2. Verificar conectividad con el backend
3. Consultar logs de Next.js en terminal
4. Revisar Network tab en DevTools

## Licencia

Este proyecto es propiedad de BlackStone. Todos los derechos reservados.

---

**Desarrollado con ❤️ por el equipo BlackStone**
