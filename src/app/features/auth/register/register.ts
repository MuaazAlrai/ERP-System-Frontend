import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { RegisterRequest } from '../../../models/auth.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {

  registerData: RegisterRequest = {
    fullName: '',
    email: '',
    password: ''
  };

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

 register() {
  console.log('Sending:', this.registerData);

  this.auth.register(this.registerData).subscribe({
    next: (res) => {
      console.log('SUCCESS:', res);
      alert('Registration successful');
      this.router.navigate(['/login']);
    },
    error: (err) => {
      console.log('FULL ERROR:', err);
      console.log('STATUS:', err.status);
      console.log('BODY:', err.error);
      alert('Registration failed');
    }
  });
}
}