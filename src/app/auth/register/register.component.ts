import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../../core/api.service';

@Component({
  standalone: true,
  selector: 'app-register',
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  model = { name: '', email: '', password: '', role: 'User' };
  error = '';
  constructor(private api: ApiService, private router: Router) {}

  submit() {
    this.api.register(this.model).subscribe({
      next: () => this.router.navigate(['/login']),
      error: (err: any) => this.error = err?.error || 'Registration failed'
    });
  }
}
