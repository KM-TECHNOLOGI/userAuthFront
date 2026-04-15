import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { AuthStore } from '../../store/auth.store';
import { LoginRequest } from '../../models/auth.model';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './signup.component.html'
})
export class SignupComponent {

  model: LoginRequest = {
    username: '',
    password: ''
  };

  constructor(
    private auth: AuthService,
    private store: AuthStore,
    private router: Router
  ) {}

  login() {
    this.auth.login(this.model).subscribe(res => {
      this.store.setToken(res.token);
      this.router.navigate(['/dashboard']);
    });
  }
}