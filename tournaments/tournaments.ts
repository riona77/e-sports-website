import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from '../header/header';

@Component({
  selector: 'app-tournaments',
  standalone: true,
  imports: [CommonModule, Header],
  templateUrl: './tournaments.html',
  styleUrls: ['./tournaments.css']
})
export class Tournaments {

  // 🔹 Tournament / Game links
  tournamentLinks: Record<string, string> = {
    valorant: 'https://playvalorant.com',
    cs2: 'https://www.counter-strike.net/cs2',
    lol: 'https://www.leagueoflegends.com'
  };

  // 🔹 Join tournament → open game page
  joinTournament(gameKey: string) {
    const url = this.tournamentLinks[gameKey];
    if (url) {
      window.open(url, '_blank');
    }
  }
}
