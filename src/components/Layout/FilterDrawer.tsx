'use client';

import React, { useState, useEffect } from 'react';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Chip,
} from '@mui/material';
import {
  Close as CloseIcon,
  FilterList as FilterListIcon,
} from '@mui/icons-material';
import { useRouter, useSearchParams } from 'next/navigation';
import { Category } from '../../types';
import apiService from '../../services/api';

interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
}

const FilterDrawer: React.FC<FilterDrawerProps> = ({ open, onClose }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | ''>('');
  const [priceRange, setPriceRange] = useState<number[]>([0, 500000]);
  const [sortBy, setSortBy] = useState<string>('nombre');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const fetchedCategories = await apiService.getCategories();
        setCategories(fetchedCategories);
      } catch (error) {
        console.error('Error loading categories:', error);
      }
    };
    loadCategories();
  }, []);

  useEffect(() => {
    // Initialize filters from URL params
    const categoryId = searchParams.get('categoriaId');
    const minPrice = searchParams.get('precioMin');
    const maxPrice = searchParams.get('precioMax');
    const orderBy = searchParams.get('ordenarPor');
    const descending = searchParams.get('descendente');

    if (categoryId) setSelectedCategory(parseInt(categoryId));
    if (minPrice || maxPrice) {
      setPriceRange([
        minPrice ? parseInt(minPrice) : 0,
        maxPrice ? parseInt(maxPrice) : 500000
      ]);
    }
    if (orderBy) setSortBy(orderBy);
    if (descending) setSortOrder(descending === 'true' ? 'desc' : 'asc');
  }, [searchParams]);

  const handleApplyFilters = () => {
    const params = new URLSearchParams();
    
    // Keep existing search query
    const currentSearch = searchParams.get('busqueda');
    if (currentSearch) {
      params.set('busqueda', currentSearch);
    }

    // Add filter params
    if (selectedCategory) {
      params.set('categoriaId', selectedCategory.toString());
    }
    
    if (priceRange[0] > 0) {
      params.set('precioMin', priceRange[0].toString());
    }
    
    if (priceRange[1] < 500000) {
      params.set('precioMax', priceRange[1].toString());
    }

    if (sortBy !== 'nombre') {
      params.set('ordenarPor', sortBy);
    }

    if (sortOrder === 'desc') {
      params.set('descendente', 'true');
    }

    router.push(`/productos?${params.toString()}`);
    onClose();
  };

  const handleClearFilters = () => {
    setSelectedCategory('');
    setPriceRange([0, 500000]);
    setSortBy('nombre');
    setSortOrder('asc');
    
    const currentSearch = searchParams.get('busqueda');
    if (currentSearch) {
      router.push(`/productos?busqueda=${currentSearch}`);
    } else {
      router.push('/productos');
    }
    onClose();
  };

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': {
          width: { xs: '280px', sm: '320px' },
          boxSizing: 'border-box',
        },
      }}
    >
      <Box sx={{ p: 2 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <FilterListIcon />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Filtros
            </Typography>
          </Box>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* Categories */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
            Categorías
          </Typography>
          <FormControl fullWidth>
            <InputLabel>Seleccionar categoría</InputLabel>
            <Select
              value={selectedCategory}
              label="Seleccionar categoría"
              onChange={(e) => setSelectedCategory(e.target.value as number)}
            >
              <MenuItem value="">Todas las categorías</MenuItem>
              {categories.map((category) => (
                <MenuItem key={category.id} value={category.id}>
                  {category.nombre} ({category.cantidadProductos})
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* Price Range */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
            Rango de Precio
          </Typography>
          <Box sx={{ px: 1 }}>
            <Slider
              value={priceRange}
              onChange={(_, newValue) => setPriceRange(newValue as number[])}
              valueLabelDisplay="auto"
              valueLabelFormat={formatPrice}
              min={0}
              max={500000}
              step={10000}
              sx={{ mb: 2 }}
            />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Chip 
                label={formatPrice(priceRange[0])} 
                variant="outlined" 
                size="small" 
              />
              <Chip 
                label={formatPrice(priceRange[1])} 
                variant="outlined" 
                size="small" 
              />
            </Box>
          </Box>
        </Box>

        {/* Sort Options */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
            Ordenar por
          </Typography>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Campo</InputLabel>
            <Select
              value={sortBy}
              label="Campo"
              onChange={(e) => setSortBy(e.target.value)}
            >
              <MenuItem value="nombre">Nombre</MenuItem>
              <MenuItem value="precio">Precio</MenuItem>
              <MenuItem value="fecha">Fecha</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel>Orden</InputLabel>
            <Select
              value={sortOrder}
              label="Orden"
              onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
            >
              <MenuItem value="asc">Ascendente</MenuItem>
              <MenuItem value="desc">Descendente</MenuItem>
            </Select>
          </FormControl>
        </Box>

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
          <Button
            variant="outlined"
            fullWidth
            onClick={handleClearFilters}
          >
            Limpiar
          </Button>
          <Button
            variant="contained"
            fullWidth
            onClick={handleApplyFilters}
          >
            Aplicar
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
};

export default FilterDrawer; 