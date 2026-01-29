import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-signin',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './signin.html',
  styleUrls: ['./signin.css']
})
export class Signin {

  email = '';
  password = '';

  constructor(private router: Router) {}

  login(form: any) {
    if (form.invalid) return;

    // ✅ EMAIL FORMAT VALIDATION (TS SIDE)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!emailRegex.test(this.email)) {
      alert('Please enter a valid email address');
      return;
    }

    alert('Login success');
    this.router.navigate(['/dashboard']);
  }
}
