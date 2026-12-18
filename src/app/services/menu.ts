import { Injectable, computed, signal } from '@angular/core';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '../firebase.config';
import { MENU_DATA } from '../data/menu.data';
import { Producto, SubcategoriaPizza } from '../models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  // Lista completa inmutable
  private readonly productos = signal<Producto[]>(MENU_DATA);
  private readonly menuDocRef = doc(db, 'configuracion', 'menu');
  //nueva variables
  readonly todosLosProductos = this.productos.asReadonly();
  readonly cargando = signal<boolean>(true);

  // Estados de filtrado
  readonly categoriaActiva = signal<'pizzas' | 'bebidas'>('pizzas');
  readonly subcategoriaActiva = signal<SubcategoriaPizza>('todas');
  readonly textoBusqueda = signal<string>('');

  // Lista filtrada automáticamente cuando cambia cualquiera de los 3 signals de arriba
  readonly productosFiltrados = computed(() => {
    const cat = this.categoriaActiva();
    const sub = this.subcategoriaActiva();
    const query = this.normalizar(this.textoBusqueda());

    return this.productos().filter(prod => {
      // 0. Ocultar productos marcados explícitamente como no disponibles
      if (prod.disponible === false) return false;
      // 1. Filtrar por categoría principal (pizzas / bebidas)
      if (prod.categoria !== cat) return false;

      // 2. Si estamos en pizzas, filtrar por subcategoría (todas / casa / mar / clasicas)
      if (cat === 'pizzas' && sub !== 'todas' && prod.subcategoria !== sub) {
        return false;
      }

      // 3. Filtrar por buscador (nombre o ingredientes)
      if (query) {
        const nombreNorm = this.normalizar(prod.nombre);
        const descNorm = this.normalizar(prod.descripcion);
        return nombreNorm.includes(query) || descNorm.includes(query);
      }

      return true;
    });
  });

  constructor() {
    // Escucha cambios en tiempo real desde Firestore
    onSnapshot(
      this.menuDocRef,
      snapshot => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          if (Array.isArray(data['productos']) && data['productos'].length > 0) {
            this.productos.set(data['productos'] as Producto[]);
          }
        }
        this.cargando.set(false);
      },
      () => {
        // Si falla la red, mantiene MENU_DATA por defecto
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

  // Helper para que buscar "jamon" encuentre "Jamón"
  private normalizar(texto: string): string {
    return texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }
}