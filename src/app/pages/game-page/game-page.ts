import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { TournamentFacade } from '../../core/store/tournament.facade';
import { PaperSheet } from '../../shared/paper-sheet/paper-sheet';
import { BoardComponent } from '../../shared/board/board';

@Component({
  selector: 'app-game-page',
  imports: [PaperSheet, BoardComponent],
  templateUrl: './game-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GamePage {
  private readonly tournamentFacade = inject(TournamentFacade);

  readonly board = this.tournamentFacade.board;
}
