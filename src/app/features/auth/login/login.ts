import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { LoginRequest } from '../../../models/auth.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  loginData: LoginRequest = {
    email: '',
    password: ''
  };

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

 login() {

  this.auth.login(this.loginData).subscribe({

    next: (res) => {

      this.auth.saveToken(res.token);

      this.auth.saveUser(res);

      if(res.role === 'Admin'){

        this.router.navigate(['/dashboard']);

      } else {

        this.router.navigate(['/dashboard']); // Redirect to user dashboard (can be changed to a different route if needed)
      }
    },

    error: () => {

      alert('Invalid login');
    }
  });
} }