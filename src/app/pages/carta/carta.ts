import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MenuService } from '../../services/menu';
import { CartService } from '../../services/cart';
import { Producto, SubcategoriaPizza, TamanoPizza } from '../../models/producto.model';
import { CartModalComponent } from '../../components/cart-modal/cart-modal';
import { ReservaModalComponent } from '../../components/reserva-modal/reserva-modal';

@Component({
  selector: 'app-carta',
  standalone: true,
  imports: [CommonModule, RouterLink, CartModalComponent, ReservaModalComponent],
  templateUrl: './carta.html',
  styleUrl: './carta.css'
})
export class CartaComponent {
  readonly menuAbierto = signal(false);
  readonly carritoAbierto = signal(false);
  readonly reservaAbierta = signal(false);

  // Guarda el tamaño seleccionado por cada pizza (por defecto 'individual')
  private readonly tamanosSeleccionados = signal<Record<string, TamanoPizza>>({});

  readonly subcategorias: { id: SubcategoriaPizza; label: string }[] = [
    { id: 'todas', label: 'Todas' },
    { id: 'casa', label: 'De la casa' },
    { id: 'mar', label: 'Del mar' },
    { id: 'clasicas', label: 'Clásicas' }
  ];

  constructor(
    public readonly menuService: MenuService,
    public readonly cartService: CartService
  ) {}

  tamanoActual(producto: Producto): TamanoPizza {
    return this.tamanosSeleccionados()[producto.id] ?? 'individual';
  }

  seleccionarTamano(productoId: string, tamano: TamanoPizza): void {
    this.tamanosSeleccionados.update(map => ({ ...map, [productoId]: tamano }));
  }

  precioMostrado(producto: Producto): number {
    if (producto.categoria === 'bebidas') return producto.precios.unico ?? 0;
    const tam = this.tamanoActual(producto);
    return tam === 'familiar'
      ? (producto.precios.familiar ?? 0)
      : (producto.precios.individual ?? 0);
  }

  cantidadEnCarrito(producto: Producto): number {
    const tam = producto.categoria === 'bebidas' ? undefined : this.tamanoActual(producto);
    return this.cartService.cantidadDe(producto.id, tam);
  }

  agregar(producto: Producto): void {
    const tam = producto.categoria === 'bebidas' ? undefined : this.tamanoActual(producto);
    this.cartService.agregarProducto(producto, tam);
  }

  sumar(producto: Producto): void {
    const tam = producto.categoria === 'bebidas' ? undefined : this.tamanoActual(producto);
    const key = tam ? `${producto.id}-${tam}` : `${producto.id}-unico`;
    this.cartService.incrementar(key);
  }

  restar(producto: Producto): void {
    const tam = producto.categoria === 'bebidas' ? undefined : this.tamanoActual(producto);
    const key = tam ? `${producto.id}-${tam}` : `${producto.id}-unico`;
    this.cartService.decrementar(key);
  }

  onBuscar(event: Event): void {
    const valor = (event.target as HTMLInputElement).value;
    this.menuService.textoBusqueda.set(valor);
  }
}