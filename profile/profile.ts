import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Header } from '../header/header';

@Component({
  standalone: true,
  selector: 'app-profile',
  imports: [CommonModule, Header],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class Profile {

  constructor(private router: Router) {}

  logout() {
    // OPTIONAL: clear session later
    // localStorage.clear();

    this.router.navigate(['/']); // 🔥 SIGN IN PAGE
  }
}
