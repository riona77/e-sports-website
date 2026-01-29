import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule
  ],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class Signup {

  passwordMismatch = false;

  constructor(private router: Router) {}

  onSignup(form: any) {
    if (form.invalid) return;

    const { password, confirmPassword } = form.value;

    // 🔥 RESET ERROR FIRST
    this.passwordMismatch = false;

    if (password !== confirmPassword) {
      this.passwordMismatch = true;
      return;
    }

    // ✅ SUCCESS → GO TO SIGN IN
    this.router.navigateByUrl('/signin');
  }
}
