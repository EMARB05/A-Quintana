import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WhatsappService } from '../../services/whatsapp';
import { ReservaModalComponent } from '../../components/reserva-modal/reserva-modal';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, ReservaModalComponent],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  readonly menuAbierto = signal(false);
  readonly reservaAbierta = signal(false);

  constructor(private readonly whatsappService: WhatsappService) {}

  toggleMenu(): void {
    this.menuAbierto.update(v => !v);
  }

  abrirReserva(): void {
    this.menuAbierto.set(false);
    this.reservaAbierta.set(true);
  }

  hablarPorWhatsapp(): void {
    const url = 'https://wa.me/34600641863?text=' + encodeURIComponent('Hola A Quintana 👋🏼, tengo una consulta.');
    this.whatsappService.abrirEnNuevaPestana(url);
  }
}