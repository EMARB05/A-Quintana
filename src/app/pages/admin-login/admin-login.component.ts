import { Component, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebase.config';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './admin-login.html',
  styleUrl: './admin-login.css'
})
export class AdminLoginComponent {
  readonly errorLogin = signal<string>('');
  readonly cargando = signal(false);
  readonly form;

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router
  ) {
    this.form = this.fb.nonNullable.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  async entrar(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.cargando.set(true);
    this.errorLogin.set('');

    try {
      const { email, password } = this.form.getRawValue();
      await signInWithEmailAndPassword(auth, email, password);
      this.router.navigate(['/admin']);
    } catch {
      this.errorLogin.set('Correo o contraseña incorrectos.');
    } finally {
      this.cargando.set(false);
    }
  }
}