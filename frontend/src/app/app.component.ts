import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <nav>
      <a routerLink="/">Dashboard</a> |
      <a routerLink="/controls">Controls</a> |
      <a routerLink="/login">Login</a>
    </nav>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {}
