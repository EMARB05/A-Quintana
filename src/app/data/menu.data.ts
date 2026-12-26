import { Producto } from '../models/producto.model';

export const MENU_DATA: Producto[] = [
  // --- PIZZAS ---
  {
    id: 'pulpo',
    nombre: 'Pulpo',
    descripcion: 'Mozzarella, pulpo, tomate, aceitunas, orégano (pimentón picante).',
    imagenUrl: '/images/pizza.png',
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
    imagenUrl: '/images/pizza.png',
    precios: { familiar: 24.90, individual: 15.50 }
  },
  {
    id: 'de-gambas',
    nombre: 'De Gambas',
    descripcion: 'Gambas, mozzarella, tomate, aceitunas y orégano.',
    imagenUrl: '/images/pizza.png',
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
  },
  // --- PASTAS (ESPAGUETIS) ---
  {
    id: 'spaghetti-a-quintana',
    nombre: 'Spaghetti A Quintana',
    descripcion: 'Gambas, nata y salsa de tomate.',
    categoria: 'espaguetis',
    imagenUrl: '/images/carta/spaghetti-a-quintana.webp',
    disponible: true,
    precios: { unico: 14.50 }
  },
  {
    id: 'spaghetti-con-champinones',
    nombre: 'Spaghetti con champiñones',
    descripcion: 'Champiñones y salsa de tomate.',
    categoria: 'espaguetis',
    imagenUrl: '/images/carta/spaghetti-con-champinones.webp',
    disponible: true,
    precios: { unico: 13.00 }
  },
  {
    id: 'spaghetti-a-la-marinera',
    nombre: 'Spaghetti a la marinera',
    descripcion: 'Gambas, mejillones, almejas, calamares y salsa de tomate.',
    categoria: 'espaguetis',
    imagenUrl: '/images/carta/spaghetti-a-la-marinera.webp',
    disponible: true,
    precios: { unico: 16.90 }
  },
  {
    id: 'spaghetti-a-la-bolognese',
    nombre: 'Spaghetti a la bolognese',
    descripcion: 'Carne picada y salsa de tomate.',
    categoria: 'espaguetis',
    imagenUrl: '/images/carta/spaghetti-a-la-bolognese.webp',
    disponible: true,
    precios: { unico: 13.50 }
  },
  {
    id: 'spaghetti-al-olio',
    nombre: 'Spaghetti al olio',
    descripcion: 'Aceite de oliva y ajo.',
    categoria: 'espaguetis',
    imagenUrl: '/images/carta/spaghetti-al-olio.webp',
    disponible: true,
    precios: { unico: 12.00 }
  },
  {
    id: 'spaghetti-carbonara',
    nombre: 'Spaghetti carbonara',
    descripcion: 'Panceta, nata y yema de huevo.',
    categoria: 'espaguetis',
    imagenUrl: '/images/carta/spaghetti-carbonara.webp',
    disponible: true,
    precios: { unico: 14.00 }
  },

  // --- TALLARINES ---
  {
    id: 'tallarines-a-la-bolognese',
    nombre: 'Tallarines a la bolognese',
    descripcion: 'Carne picada y salsa de tomate.',
    categoria: 'tallarines',
    imagenUrl: '/images/carta/tallarines-a-la-bolognese.webp',
    disponible: true,
    precios: { unico: 13.90 }
  },
  {
    id: 'tallarines-a-la-carbonara',
    nombre: 'Tallarines a la carbonara',
    descripcion: 'Panceta, nata y yema de huevo.',
    categoria: 'tallarines',
    imagenUrl: '/images/carta/tallarines-a-la-carbonara.webp',
    disponible: true,
    precios: { unico: 14.50 }
  },
  {
    id: 'tallarines-a-la-marinera',
    nombre: 'Tallarines a la marinera',
    descripcion: 'Gambas, mejillones, almejas, calamares y salsa de tomate.',
    categoria: 'tallarines',
    imagenUrl: '/images/carta/tallarines-a-la-marinera.webp',
    disponible: true,
    precios: { unico: 17.50 }
  },
  {
    id: 'tallarines-al-olio',
    nombre: 'Tallarines al olio',
    descripcion: 'Aceite de oliva y ajo.',
    categoria: 'tallarines',
    imagenUrl: '/images/carta/tallarines-al-olio.webp',
    disponible: true,
    precios: { unico: 12.50 }
  },
  {
    id: 'tallarines-con-champinones',
    nombre: 'Tallarines con champiñones',
    descripcion: 'Champiñones y salsa de tomate.',
    categoria: 'tallarines',
    imagenUrl: '/images/carta/tallarines-con-champinones.webp',
    disponible: true,
    precios: { unico: 13.50 }
  },
  {
    id: 'tallarines-a-quintana',
    nombre: 'Tallarines A Quintana',
    descripcion: 'Gambas, nata y salsa de tomate.',
    categoria: 'tallarines',
    imagenUrl: '/images/carta/tallarines-a-quintana.webp',
    disponible: true,
    precios: { unico: 15.50 }
  },

  // --- CARNES (y lasaña encajada en el modelo actual) ---
  {
    id: 'lasana-de-carne',
    nombre: 'Lasaña de carne',
    descripcion: 'Salsa de tomate y salsa bechamel.',
    categoria: 'carnes',
    imagenUrl: '/images/carta/lasana-de-carne.webp',
    disponible: true,
    precios: { unico: 13.50 }
  },
  {
    id: 'milanesa-de-ternera-con-patatas',
    nombre: 'Milanesa de ternera con patatas',
    descripcion: 'Milanesa de ternera acompañada de patatas.',
    categoria: 'carnes',
    imagenUrl: '/images/carta/milanesa-de-ternera-con-patatas.webp',
    disponible: true,
    precios: { unico: 13.50 }
  },
  {
    id: 'milanesa-ternera-napolitana-champinones',
    nombre: 'Milanesa de ternera      a la napolitana',
    descripcion: 'Salsa de tomate, queso y salsa de champiñones con patatas.',
    categoria: 'carnes',
    imagenUrl: '/images/carta/milanesa-ternera-napolitana-champinones.webp',
    disponible: true,
    precios: { unico: 15.50 }
  },
  {
    id: 'milanesa-de-pollo-con-patatas',
    nombre: 'Milanesa de pollo',
    descripcion: 'Milanesa de pollo acompañada de patatas.',
    categoria: 'carnes',
    imagenUrl: '/images/carta/milanesa-de-pollo-con-patatas.webp',
    disponible: true,
    precios: { unico: 12.90 }
  },
  {
    id: 'milanesa-pollo-napolitana-champinones',
    nombre: 'Milanesa de pollo a la napolitana',
    descripcion: 'Salsa de tomate, queso y salsa de champiñones con patatas.',
    categoria: 'carnes',
    imagenUrl: '/images/carta/milanesa-pollo-napolitana-champinones.webp',
    disponible: true,
    precios: { unico: 15.50 }
  },
  {
    id: 'pollo-al-ajillo-con-patatas',
    nombre: 'Pollo al ajillo con patatas',
    descripcion: 'Pollo al ajillo acompañado de patatas.',
    categoria: 'carnes',
    imagenUrl: '/images/carta/pollo-al-ajillo-con-patatas.webp',
    disponible: true,
    precios: { unico: 15.00 }
  },
  {
    id: 'escalope-limon-champinones-patatas',
    nombre: 'Escalope con salsa de limón',
    descripcion: 'Escalope con salsa de limón y champiñones acompañado de patatas.',
    categoria: 'carnes',
    imagenUrl: '/images/carta/escalope-limon-champinones-patatas.webp',
    disponible: true,
    precios: { unico: 15.90 }
  }
]