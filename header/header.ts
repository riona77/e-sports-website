import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {

  constructor(private location: Location) {}

  logout() {
    this.location.go('/');       // force URL change
    window.location.reload();    // re-bootstrap Angular
  }
}
