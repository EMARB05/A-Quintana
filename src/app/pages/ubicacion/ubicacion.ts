import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReservaModalComponent } from '../../components/reserva-modal/reserva-modal';

@Component({
  selector: 'app-ubicacion',
  standalone: true,
  imports: [RouterLink, ReservaModalComponent],
  templateUrl: './ubicacion.html',
  styleUrl: './ubicacion.css'
})
export class UbicacionComponent {
  readonly reservaAbierta = signal(false);

  readonly mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Pizzeria A Quintana, Rúa da Canteira, 19, 15680 Ordes, A Coruña');

  readonly whatsappUrl =
    'https://wa.me/34600641863?text=' +
    encodeURIComponent('Hola A Quintana 👋, quiero consultar sobre la carta/reservas.');
}