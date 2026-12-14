import { Injectable, computed, signal } from '@angular/core';
import { MENU_DATA } from '../data/menu.data';
import { Producto, SubcategoriaPizza } from '../models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  // Lista completa inmutable
  private readonly productos = signal<Producto[]>(MENU_DATA);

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

  // Helper para que buscar "jamon" encuentre "Jamón"
  private normalizar(texto: string): string {
    return texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }
}