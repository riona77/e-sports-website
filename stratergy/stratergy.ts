import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from '../header/header';

@Component({
  selector: 'app-stratergy',
  standalone: true,
  imports: [CommonModule, Header],
  templateUrl: './stratergy.html',
  styleUrls: ['./stratergy.css']
})
export class Strategy {}
