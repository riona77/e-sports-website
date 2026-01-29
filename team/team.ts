import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Header } from '../header/header';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [
    CommonModule,   // ✅ ngIf, ngFor
    FormsModule,    // ✅ ngModel
    Header          // ✅ <app-header>
  ],
  templateUrl: './team.html',
  styleUrls: ['./team.css']
})
export class Team {

  // 🔹 Modal control
  showAddFriendModal = false;

  // 🔹 Search input
  searchQuery = '';

  // 🔹 Dummy users (UI only)
  allUsers: string[] = [
    'NovaX',
    'Shadow77',
    'RogueAI',
    'NightWolf',
    'PixelKing'
  ];

  // 🔹 Filtered list
  get filteredUsers(): string[] {
    return this.allUsers.filter(user =>
      user.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  // 🔹 Open modal
  openModal() {
    this.showAddFriendModal = true;
  }

  // 🔹 Close modal
  closeModal() {
    this.showAddFriendModal = false;
    this.searchQuery = '';
  }

  // 🔹 Add friend action
  addFriend(user: string) {
    alert(`${user} added as friend!`);
    this.closeModal();
  }
}
