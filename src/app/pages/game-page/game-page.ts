import { Component, inject } from '@angular/core';
import { TournamentFacade } from '../../core/store/tournament.facade';

@Component({
  selector: 'app-game-page',
  imports: [],
  templateUrl: './game-page.html',
})
export class GamePage {
  private readonly tournamentFacade = inject(TournamentFacade);
}
