import { Injectable, computed, effect, signal } from '@angular/core';
import { CartItem, Producto, TamanoPizza } from '../models/producto.model';

const STORAGE_KEY = 'a_quintana_cart_v1';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  // Estado base del carrito
  private readonly itemsSignal = signal<CartItem[]>(this.cargarDesdeStorage());

  // Exposición de solo lectura
  readonly items = this.itemsSignal.asReadonly();

  // Derivados reactivos
  readonly totalItems = computed(() =>
    this.itemsSignal().reduce((acc, item) => acc + item.cantidad, 0)
  );

  readonly subtotal = computed(() =>
    this.itemsSignal().reduce((acc, item) => acc + item.precioUnitario * item.cantidad, 0)
  );

  constructor() {
    // Guarda automáticamente cada vez que cambia el carrito
    effect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.itemsSignal()));
      } catch {
        // Ignorar errores de storage (ej. modo privado restrictivo)
      }
    });
  }

  agregarProducto(producto: Producto, tamano?: TamanoPizza): void {
    const precio = this.obtenerPrecio(producto, tamano);
    if (precio === undefined) return;

    const key = tamano ? `${producto.id}-${tamano}` : `${producto.id}-unico`;
    const actual = [...this.itemsSignal()];
    const index = actual.findIndex(item => item.key === key);

    if (index >= 0) {
      actual[index] = { ...actual[index], cantidad: actual[index].cantidad + 1 };
    } else {
      actual.push({
        key,
        productoId: producto.id,
        nombre: producto.nombre,
        tamano,
        precioUnitario: precio,
        cantidad: 1
      });
    }

    this.itemsSignal.set(actual);
  }

  incrementar(key: string): void {
    this.itemsSignal.update(items =>
      items.map(item => (item.key === key ? { ...item, cantidad: item.cantidad + 1 } : item))
    );
  }

  decrementar(key: string): void {
    this.itemsSignal.update(items =>
      items
        .map(item => (item.key === key ? { ...item, cantidad: item.cantidad - 1 } : item))
        .filter(item => item.cantidad > 0)
    );
  }

  cantidadDe(productoId: string, tamano?: TamanoPizza): number {
    const key = tamano ? `${productoId}-${tamano}` : `${productoId}-unico`;
    return this.itemsSignal().find(item => item.key === key)?.cantidad ?? 0;
  }

  vaciar(): void {
    this.itemsSignal.set([]);
  }

  private obtenerPrecio(producto: Producto, tamano?: TamanoPizza): number | undefined {
    if (tamano === 'familiar') {
      return producto.precios?.familiar ?? producto.precios?.unico;
    }
    if (tamano === 'individual') {
      return producto.precios?.individual ?? producto.precios?.unico;
    }
    return producto.precios?.unico ?? producto.precios?.individual ?? producto.precios?.familiar;
  }

  private cargarDesdeStorage(): CartItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
}