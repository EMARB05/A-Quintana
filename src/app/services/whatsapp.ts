import { Injectable } from '@angular/core';
import { CartItem } from '../models/producto.model';

export interface PedidoPayload {
  items: CartItem[];
  total: number;
  nombre: string;
  tipoEntrega?: 'recoger' | 'local' | 'delivery';
  indicaciones?: string;
}

export interface ReservaPayload {
  nombre: string;
  dia: string;
  hora: string;
  personas: number;
}

@Injectable({
  providedIn: 'root'
})
export class WhatsappService {
  // Sustituye por el número real de A Quintana (con código de país, sin + ni espacios)
  private readonly telefono = '34600641863';

  construirUrlPedido(payload: PedidoPayload): string {
    const lineas = payload.items.map(item => {
      const tamanoTxt = item.tamano ? ` (${item.tamano})` : '';
      const subtotalItem = (item.precioUnitario * item.cantidad).toFixed(2).replace('.', ',');
      return `• ${item.cantidad} x ${item.nombre}${tamanoTxt} — ${subtotalItem} €`;
    });

    const totalFormateado = payload.total.toFixed(2).replace('.', ',');

    const mensaje = [
      'Hola A Quintana 👋🏼, quiero hacer este pedido:',
      '',
      '🍕 *PEDIDO*',
      ...lineas,
      '',
      `💰 *Total: ${totalFormateado} €*`,
      '',
      `👤 *Nombre:* ${payload.nombre.trim()}`,
      payload.tipoEntrega ? `📍 *Modalidad:* ${payload.tipoEntrega}` : '',
      payload.indicaciones?.trim() ? `📝 *Indicaciones:* ${payload.indicaciones.trim()}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${this.telefono}?text=${encodeURIComponent(mensaje)}`;
  }

  construirUrlReserva(payload: ReservaPayload): string {
    const mensaje = [
      'Hola A Quintana 👋, quiero reservar mesa:',
      '',
      `👤 *A nombre de:* ${payload.nombre.trim()}`,
      `📅 *Día:* ${payload.dia}`,
      `⏰ *Hora:* ${payload.hora}`,
      `👥 *Personas:* ${payload.personas}`
    ].join('\n');

    return `https://wa.me/${this.telefono}?text=${encodeURIComponent(mensaje)}`;
  }

  abrirEnNuevaPestana(url: string): void {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}