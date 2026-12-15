import { Component, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CartService } from '../../services/cart';
import { WhatsappService } from '../../services/whatsapp';

@Component({
  selector: 'app-cart-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cart-modal.html',
  styleUrl: './cart-modal.css'
})
export class CartModalComponent {
  readonly cerrar = output<void>();

  readonly form;

  constructor(
    private readonly fb: FormBuilder,
    public readonly cartService: CartService,
    private readonly whatsappService: WhatsappService
  ) {
    this.form = this.fb.nonNullable.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      tipoEntrega: ['recoger' as 'recoger' | 'local'],
      indicaciones: ['']
    });
  }

  enviarPedido(): void {
    if (this.form.invalid || this.cartService.items().length === 0) {
      this.form.markAllAsTouched();
      return;
    }

    const { nombre, tipoEntrega, indicaciones } = this.form.getRawValue();
    const url = this.whatsappService.construirUrlPedido({
      items: this.cartService.items(),
      total: this.cartService.subtotal(),
      nombre,
      tipoEntrega,
      indicaciones
    });

    this.whatsappService.abrirEnNuevaPestana(url);
  }
}