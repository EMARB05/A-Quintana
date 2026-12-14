import { Producto } from '../models/producto.model';

export const MENU_DATA: Producto[] = [
  // --- PIZZAS ---
  {
    id: 'pulpo',
    nombre: 'Pulpo',
    descripcion: 'Mozzarella, pulpo, tomate, aceitunas, orégano (pimentón picante).',
    categoria: 'pizzas',
    subcategoria: 'mar',
    precios: { familiar: 26.00, individual: 16.50 }
  },
  {
    id: 'frutos-del-mar',
    nombre: 'Frutos del Mar',
    descripcion: 'Gambas, mejillones, berberechos, mozzarella, tomate, bonito, aceitunas y orégano.',
    categoria: 'pizzas',
    subcategoria: 'mar',
    precios: { familiar: 24.90, individual: 15.50 }
  },
  {
    id: 'de-gambas',
    nombre: 'De Gambas',
    descripcion: 'Gambas, mozzarella, tomate, aceitunas y orégano.',
    categoria: 'pizzas',
    subcategoria: 'mar',
    precios: { familiar: 23.90, individual: 15.50 }
  },
  {
    id: 'gallega',
    nombre: 'Gallega',
    descripcion: 'Lacón, grelos, queso del país, mozzarella, tomate, aceitunas y orégano.',
    categoria: 'pizzas',
    subcategoria: 'casa',
    precios: { familiar: 24.90, individual: 16.50 }
  },
  {
    id: 'cuatro-quesos',
    nombre: 'Cuatro Quesos',
    descripcion: 'Roquefort, mozzarella, azul, parmesano, tomate, aceitunas y orégano.',
    categoria: 'pizzas',
    subcategoria: 'casa',
    precios: { familiar: 25.50, individual: 16.50 }
  },
  {
    id: 'a-quintana',
    nombre: 'A Quintana',
    descripcion: 'Bacon, mozzarella, alcaparras, morrones, tomate, aceitunas y orégano.',
    categoria: 'pizzas',
    subcategoria: 'casa',
    precios: { familiar: 22.90, individual: 15.50 }
  },
  {
    id: 'bolognesa',
    nombre: 'Bolognesa',
    descripcion: 'Carne picada, mozzarella, morrones, tomate, aceitunas y orégano.',
    categoria: 'pizzas',
    subcategoria: 'clasicas',
    precios: { familiar: 22.90, individual: 15.50 }
  },
  {
    id: 'especial',
    nombre: 'Especial',
    descripcion: 'Jamón York, mozzarella, tomate, aceitunas y orégano.',
    categoria: 'pizzas',
    subcategoria: 'clasicas',
    precios: { familiar: 22.00, individual: 15.50 }
  },
  {
    id: 'de-champinones',
    nombre: 'De Champiñones',
    descripcion: 'Champiñones, mozzarella, tomate, aceitunas y orégano.',
    categoria: 'pizzas',
    subcategoria: 'clasicas',
    precios: { familiar: 22.00, individual: 15.50 }
  },
  {
    id: 'de-chorizo',
    nombre: 'De Chorizo',
    descripcion: 'Chorizo, mozzarella, tomate, aceitunas y orégano.',
    categoria: 'pizzas',
    subcategoria: 'clasicas',
    precios: { familiar: 21.00, individual: 15.50 }
  },
  {
    id: 'margarita',
    nombre: 'Margarita',
    descripcion: 'Mozzarella, tomate, aceitunas y orégano.',
    categoria: 'pizzas',
    subcategoria: 'clasicas',
    precios: { familiar: 20.00, individual: 14.00 }
  },
  {
    id: 'romana',
    nombre: 'Romana',
    descripcion: 'Jamón serrano, mozzarella, tomate, aceitunas y orégano.',
    categoria: 'pizzas',
    subcategoria: 'clasicas',
    precios: { familiar: 22.90, individual: 15.50 }
  },
  {
    id: 'de-bonito',
    nombre: 'De Bonito',
    descripcion: 'Bonito, tomate, mozzarella, aceitunas y orégano.',
    categoria: 'pizzas',
    subcategoria: 'mar',
    precios: { familiar: 21.00, individual: 15.50 }
  },
  {
    id: 'siciliana',
    nombre: 'Siciliana',
    descripcion: 'Bonito, champiñones, tomate, mozzarella, aceitunas y orégano.',
    categoria: 'pizzas',
    subcategoria: 'mar',
    precios: { familiar: 22.90, individual: 15.50 }
  },
  {
    id: 'reina',
    nombre: 'Reina',
    descripcion: 'Jamón york, mozzarella, champiñones, tomate, anchoas, aceitunas y orégano.',
    categoria: 'pizzas',
    subcategoria: 'clasicas',
    precios: { familiar: 23.90, individual: 15.50 }
  },
  {
    id: 'primavera',
    nombre: 'Primavera',
    descripcion: 'Mozzarella, espárragos, alcachofas, huevo cocido, morrones, tomate, aceitunas y orégano.',
    categoria: 'pizzas',
    subcategoria: 'casa',
    precios: { familiar: 23.90, individual: 15.00 }
  },
  {
    id: 'cuatro-estaciones',
    nombre: 'Cuatro Estaciones',
    descripcion: 'Mozzarella, jamón york, anchoas, champiñones, tomate, bonito, aceitunas y orégano.',
    categoria: 'pizzas',
    subcategoria: 'casa',
    precios: { familiar: 23.90, individual: 15.50 }
  },
  {
    id: 'parmesana',
    nombre: 'Parmesana',
    descripcion: 'Parmesano, mozzarella, tomate, aceitunas y orégano.',
    categoria: 'pizzas',
    subcategoria: 'clasicas',
    precios: { familiar: 23.90, individual: 15.50 }
  },
  {
    id: 'tropical',
    nombre: 'Tropical',
    descripcion: 'Mozzarella, jamón york, piña, tomate, aceitunas y orégano.',
    categoria: 'pizzas',
    subcategoria: 'clasicas',
    precios: { familiar: 22.90, individual: 15.50 }
  },
  {
    id: 'pollo',
    nombre: 'Pollo',
    descripcion: 'Pollo, mozzarella, tomate, aceitunas y orégano.',
    categoria: 'pizzas',
    subcategoria: 'clasicas',
    precios: { familiar: 22.90, individual: 15.50 }
  },

  // --- BEBIDAS (Ejemplos para probar la pestaña) ---
  {
    id: 'coca-cola',
    nombre: 'Coca-Cola (33cl)',
    descripcion: 'Refresco bien frío.',
    categoria: 'bebidas',
    precios: { unico: 2.50 }
  },
  {
    id: 'estrella-galicia',
    nombre: 'Estrella Galicia (33cl)',
    descripcion: 'Cerveza fría.',
    categoria: 'bebidas',
    precios: { unico: 2.80 }
  },
  {
    id: 'agua',
    nombre: 'Agua Mineral (50cl)',
    descripcion: 'Botella de agua fría.',
    categoria: 'bebidas',
    precios: { unico: 1.80 }
  }
];