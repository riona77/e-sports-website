import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from '../header/header';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [CommonModule, Header],
  templateUrl: './game.html',
  styleUrls: ['./game.css']
})
export class Games {

  // 🔹 Game website links
  gameLinks: Record<string, string> = {
    valorant: 'https://playvalorant.com',
    cs2: 'https://www.counter-strike.net/cs2',
    fortnite: 'https://www.fortnite.com',
    pubg: 'https://www.pubg.com',

    apex: 'https://www.ea.com/games/apex-legends',
    overwatch: 'https://overwatch.blizzard.com',
    rocket: 'https://www.rocketleague.com',
    dota2: 'https://www.dota2.com',

    finals: 'https://www.reachthefinals.com',
    warzone: 'https://www.callofduty.com/warzone',
    r6: 'https://www.ubisoft.com/game/rainbow-six/siege',

    xdefiant: 'https://www.ubisoft.com/game/xdefiant',
    arcraiders: 'https://www.arcriders.com',
    deltaforce: 'https://www.deltaforcegame.com'
  };

  // 🔹 Open game in new tab
  openGame(gameKey: string) {
    const url = this.gameLinks[gameKey];
    if (url) {
      window.open(url, '_blank');
    }
  }
}
