import { Injectable, computed, signal } from '@angular/core';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '../firebase.config';
import { MENU_DATA } from '../data/menu.data';
import { Producto, SubcategoriaPizza } from '../models/producto.model';

export type CategoriaCarta =
  | 'pizzas'
  | 'espaguetis'
  | 'tallarines'
  | 'carnes'
  | 'postres'
  | 'bebidas';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private readonly productos = signal<Producto[]>(MENU_DATA);
  private readonly menuDocRef = doc(db, 'configuracion', 'menu');

  readonly todosLosProductos = this.productos.asReadonly();
  readonly cargando = signal<boolean>(true);

  readonly categoriaActiva = signal<CategoriaCarta>('pizzas');
  readonly subcategoriaActiva = signal<SubcategoriaPizza>('todas');
  readonly textoBusqueda = signal<string>('');

  readonly productosFiltrados = computed(() => {
    const cat = this.categoriaActiva();
    const sub = this.subcategoriaActiva();
    const query = this.normalizar(this.textoBusqueda());

    return this.productos().filter(prod => {
      if (prod.disponible === false) return false;
      if (prod.categoria !== cat) return false;

      if (cat === 'pizzas' && sub !== 'todas' && prod.subcategoria !== sub) {
        return false;
      }

      if (query) {
        const nombreNorm = this.normalizar(prod.nombre);
        const descNorm = this.normalizar(prod.descripcion);
        return nombreNorm.includes(query) || descNorm.includes(query);
      }

      return true;
    });
  });

  constructor() {
    onSnapshot(
      this.menuDocRef,
      snapshot => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          if (Array.isArray(data['productos']) && data['productos'].length > 0) {
            const remotos = data['productos'] as Producto[];
            const basePorId = new Map(MENU_DATA.map(item => [item.id, item]));
            const idsRemotos = new Set(remotos.map(item => item.id));

            // Conserva cambios de Firestore y rescata platos nuevos de MENU_DATA
            const fusionados = remotos.map(prod => {
              const base = basePorId.get(prod.id);
              return {
                ...base,
                ...prod,
                imagenUrl: prod.imagenUrl || base?.imagenUrl
              };
            });

            const nuevosLocales = MENU_DATA.filter(item => !idsRemotos.has(item.id));
            this.productos.set([...fusionados, ...nuevosLocales]);
          }
        }
        this.cargando.set(false);
      },
      () => {
        this.cargando.set(false);
      }
    );
  }

  async guardarCambios(actualizados: Producto[]): Promise<void> {
    await setDoc(this.menuDocRef, {
      productos: actualizados,
      actualizadoEn: new Date().toISOString()
    });
    this.productos.set(actualizados);
  }

  private normalizar(texto?: string): string {
    return (texto ?? '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }
}