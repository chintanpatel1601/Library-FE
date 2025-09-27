import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../../core/api.service';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  model = { email: '', password: '' };
  error = '';
  constructor(private api: ApiService, private router: Router) {}

  submit() {
    this.api.login(this.model).subscribe({
      next: (res: any) => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('userId', String(res.userId));
        localStorage.setItem('role', res.role);
        this.router.navigate(['/' + (res.role === 'Admin' ? 'admin' : 'user')]);
      },
      error: (err: any) => this.error = err?.error || 'Login failed'
    });
  }
}
