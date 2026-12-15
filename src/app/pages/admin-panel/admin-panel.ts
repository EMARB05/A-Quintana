import { Component, computed, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase.config';
import { MenuService } from '../../services/menu';
import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-panel.html',
  styleUrl: './admin-panel.css'
})
export class AdminPanel {
  public readonly menuService = inject(MenuService);
  private readonly router = inject(Router);

  readonly tabActiva = signal<'pizzas' | 'bebidas'>('pizzas');
  readonly guardando = signal(false);
  readonly mensajeEstado = signal('');

  // Copia borrador editable para poder Deshacer o Guardar en Firestore
  readonly borrador = signal<Producto[]>(
    structuredClone(this.menuService.todosLosProductos())
  );

  readonly hayCambios = computed(() =>
    JSON.stringify(this.borrador()) !== JSON.stringify(this.menuService.todosLosProductos())
  );

  readonly listaVisible = computed(() =>
    this.borrador().filter(p => p.categoria === this.tabActiva())
  );

  constructor() {
    // Si Firestore termina de cargar después de entrar al panel y aún no has editado nada, sincroniza el borrador
    effect(() => {
      const remotos = this.menuService.todosLosProductos();
      if (!this.hayCambios() && !this.guardando()) {
        this.borrador.set(structuredClone(remotos));
      }
    });
  }

  actualizarPrecio(id: string, tipo: 'individual' | 'familiar' | 'unico', event: Event): void {
    const valor = parseFloat((event.target as HTMLInputElement).value);
    const precioValido = isNaN(valor) || valor < 0 ? 0 : valor;

    this.borrador.update(lista =>
      lista.map(prod =>
        prod.id === id
          ? { ...prod, precios: { ...prod.precios, [tipo]: precioValido } }
          : prod
      )
    );
  }

  toggleDisponible(id: string): void {
    this.borrador.update(lista =>
      lista.map(prod =>
        prod.id === id
          ? { ...prod, disponible: prod.disponible === false ? true : false }
          : prod
      )
    );
  }

  deshacer(): void {
    this.borrador.set(structuredClone(this.menuService.todosLosProductos()));
    this.mensajeEstado.set('');
  }

  async guardar(): Promise<void> {
    this.guardando.set(true);
    this.mensajeEstado.set('');

    try {
      await this.menuService.guardarCambios(this.borrador());
      this.mensajeEstado.set('Precios actualizados para todos los clientes.');
      setTimeout(() => this.mensajeEstado.set(''), 3000);
    } catch {
      this.mensajeEstado.set('Error al guardar. Revisa tu sesión o conexión.');
    } finally {
      this.guardando.set(false);
    }
  }

  async salir(): Promise<void> {
    await signOut(auth);
    this.router.navigate(['/']);
  }
}