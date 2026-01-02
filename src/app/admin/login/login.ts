import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class AdminLogin {
  username: string = '';
  password: string = '';
  error: string = '';
  isLoading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    this.error = '';
    this.isLoading = true;

    setTimeout(() => {
      if (this.authService.login(this.username, this.password)) {
        this.router.navigate(['/admin/dashboard']);
      } else {
        this.error = 'Invalid username or password';
        this.isLoading = false;
      }
    }, 500);
  }
}

