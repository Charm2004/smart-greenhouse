import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ControlsComponent } from './components/controls/controls.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'controls', component: ControlsComponent },
  { path: 'login', component: LoginComponent },
];
