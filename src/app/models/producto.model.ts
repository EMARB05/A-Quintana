export type TamanoPizza = 'individual' | 'familiar';
export type SubcategoriaPizza = 'todas' | 'casa' | 'mar' | 'clasicas';

export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: 'pizzas'| 'espaguetis' | 'tallarines' | 'carnes' | 'postres' | 'bebidas';
  imagenUrl?: string | '/images/pizza.png';
  subcategoria?: Exclude<SubcategoriaPizza, 'todas'>;
  disponible?: boolean;
  precios: {
    individual?: number;
    familiar?: number;
    unico?: number; // Para bebidas
  };
}

export interface CartItem {
  key: string; // Ej: "pulpo-familiar" o "coca-cola-unico"
  productoId: string;
  nombre: string;
  tamano?: TamanoPizza;
  precioUnitario: number;
  cantidad: number;
}