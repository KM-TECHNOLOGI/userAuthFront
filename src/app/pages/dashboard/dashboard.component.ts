import { Component } from '@angular/core';
import { AuthStore } from '../../store/auth.store';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <h1>Dashboard</h1>
    <p>Token: {{ store.token() }}</p>

    <button (click)="store.logout()">Logout</button>
  `
})
export class DashboardComponent {
  constructor(public store: AuthStore) {}
}