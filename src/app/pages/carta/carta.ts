import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MenuService } from '../../services/menu';
import { CartService } from '../../services/cart';
import { Producto, SubcategoriaPizza, TamanoPizza } from '../../models/producto.model';
import { CartModalComponent } from '../../components/cart-modal/cart-modal';
import { ReservaModalComponent } from '../../components/reserva-modal/reserva-modal';

export type CategoriaCarta =
  | 'pizzas'
  | 'espaguetis'
  | 'tallarines'
  | 'carnes'
  | 'postres'
  | 'bebidas';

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

  // Producto cuya foto está ampliada en el lightbox
  readonly productoImagenActiva = signal<Producto | null>(null);

  // Guarda el tamaño seleccionado por cada producto con tamaños (por defecto 'individual')
  private readonly tamanosSeleccionados = signal<Record<string, TamanoPizza>>({});

  readonly categorias: { id: CategoriaCarta; label: string }[] = [
    { id: 'pizzas', label: 'Pizzas' },
    { id: 'espaguetis', label: 'Espaguetis' },
    { id: 'tallarines', label: 'Tallarines' },
    { id: 'carnes', label: 'Carnes' },
    { id: 'postres', label: 'Postres' },
    { id: 'bebidas', label: 'Bebidas' }
  ];

  readonly subcategorias: { id: SubcategoriaPizza; label: string }[] = [
    { id: 'todas', label: 'Todas' },
    { id: 'casa', label: 'De la casa' },
    { id: 'mar', label: 'Del mar' },
    { id: 'clasicas', label: 'Clásicas' }
  ];

  private readonly placeholderImg = '/images/placeholder-plato.webp';

  constructor(
    public readonly menuService: MenuService,
    public readonly cartService: CartService
  ) {}

  seleccionarCategoria(cat: CategoriaCarta): void {
    this.menuService.categoriaActiva.set(cat as never);
    if (cat !== 'pizzas') {
      this.menuService.subcategoriaActiva.set('todas');
    }
  }

  // Por ahora solo pizzas tienen Ind/Fam; si pastas o carnes llevan tamaños, añádelos aquí
  tieneTamanos(producto: Producto): boolean {
    return producto.categoria === 'pizzas';
  }

  tamanoActual(producto: Producto): TamanoPizza {
    return this.tamanosSeleccionados()[producto.id] ?? 'individual';
  }

  seleccionarTamano(productoId: string, tamano: TamanoPizza): void {
    this.tamanosSeleccionados.update(map => ({ ...map, [productoId]: tamano }));
  }

  precioMostrado(producto: Producto): number {
    if (!this.tieneTamanos(producto)) {
      return producto.precios.unico ?? producto.precios.individual ?? 0;
    }
    const tam = this.tamanoActual(producto);
    return tam === 'familiar'
      ? (producto.precios.familiar ?? 0)
      : (producto.precios.individual ?? 0);
  }

  cantidadEnCarrito(producto: Producto): number {
    const tam = this.tieneTamanos(producto) ? this.tamanoActual(producto) : undefined;
    return this.cartService.cantidadDe(producto.id, tam);
  }

  agregar(producto: Producto): void {
    const tam = this.tieneTamanos(producto) ? this.tamanoActual(producto) : undefined;
    this.cartService.agregarProducto(producto, tam);
  }

  sumar(producto: Producto): void {
    const tam = this.tieneTamanos(producto) ? this.tamanoActual(producto) : undefined;
    const key = tam ? `${producto.id}-${tam}` : `${producto.id}-unico`;
    this.cartService.incrementar(key);
  }

  restar(producto: Producto): void {
    const tam = this.tieneTamanos(producto) ? this.tamanoActual(producto) : undefined;
    const key = tam ? `${producto.id}-${tam}` : `${producto.id}-unico`;
    this.cartService.decrementar(key);
  }

  abrirImagen(producto: Producto): void {
    this.productoImagenActiva.set(producto);
  }

  cerrarImagen(): void {
    this.productoImagenActiva.set(null);
  }

  onImgError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (img.src.endsWith(this.placeholderImg)) return;
    img.src = this.placeholderImg;
  }

  onBuscar(event: Event): void {
    const valor = (event.target as HTMLInputElement).value;
    this.menuService.textoBusqueda.set(valor);
  }
}