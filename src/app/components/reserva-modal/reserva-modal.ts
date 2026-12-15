import { Component, output, signal } from '@angular/core';
import { AbstractControl, ValidationErrors, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { WhatsappService } from '../../services/whatsapp';

// Validador personalizado: bloquea Lunes (1) y Martes (2)
function diaAbiertoValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;
  const [year, month, day] = control.value.split('-').map(Number);
  const diaSemana = new Date(year, month - 1, day).getDay(); // 0 = Domingo, 1 = Lunes, 2 = Martes
  return diaSemana === 1 || diaSemana === 2 ? { diaCerrado: true } : null;
}
@Component({
  selector: 'app-reserva-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './reserva-modal.html',
  styleUrl: './reserva-modal.css'
})


export class ReservaModalComponent {
  readonly cerrar = output<void>();
  readonly personas = signal(2);

  readonly fechaMinima = new Date().toISOString().split('T')[0];

  

  readonly horasDisponibles = [
    '12:30', '13:30', '14:30', '15:30',
    '19:30', '20:30', '21:30', '22:30'
  ];

  readonly form;

  constructor(
    private readonly fb: FormBuilder,
    private readonly whatsappService: WhatsappService
  ) {
    this.form = this.fb.nonNullable.group({
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      dia: ['', [Validators.required, diaAbiertoValidator]],
      hora: ['20:30', Validators.required]
    });
  }

  cambiarPersonas(delta: number): void {
    this.personas.update(p => Math.min(12, Math.max(1, p + delta)));
  }

  enviarReserva(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { nombre, dia, hora } = this.form.getRawValue();
    // Formatea de YYYY-MM-DD a DD/MM/YYYY para que se lea bonito en WhatsApp
    const [y, m, d] = dia.split('-');
    const fechaBonita = `${d}/${m}/${y}`;

    const url = this.whatsappService.construirUrlReserva({
      nombre,
      dia: fechaBonita,
      hora,
      personas: this.personas()
    });

    this.whatsappService.abrirEnNuevaPestana(url);
  }
}
