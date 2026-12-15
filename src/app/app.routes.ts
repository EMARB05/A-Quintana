import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { CartaComponent } from './pages/carta/carta';
import { UbicacionComponent } from './pages/ubicacion/ubicacion';
import { AdminLoginComponent } from './pages/admin-login/admin-login.component';
import { AdminPanel } from './pages/admin-panel/admin-panel';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'carta', component: CartaComponent },
  { path: 'ubicacion', component: UbicacionComponent },
  { path: 'admin/login', component: AdminLoginComponent },
  { path: 'admin', component: AdminPanel, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];