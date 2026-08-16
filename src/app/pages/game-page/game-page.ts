import { Component, inject, ChangeDetectionStrategy, computed } from '@angular/core';
import { TournamentFacade } from '../../core/store/tournament.facade';
import { PaperSheet } from '../../shared/paper-sheet/paper-sheet';
import { BoardComponent } from '../../shared/board/board';
import { MARK, ROUND_STATUS } from '../../core/models/tournament.model';

@Component({
  selector: 'app-game-page',
  imports: [PaperSheet, BoardComponent],
  templateUrl: './game-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GamePage {
  private readonly tournamentFacade = inject(TournamentFacade);

  readonly board = this.tournamentFacade.board;

  readonly MARK = MARK;

  protected readonly isRoundFinished = computed(() => {
    return this.tournamentFacade.roundStatus() === ROUND_STATUS.Finished;
  });

  protected readonly continueLabel = computed(() => {
    return this.tournamentFacade.isFinalGame() ? 'See the results' : 'Next Round';
  });

  onContinue(): void {
    this.tournamentFacade.advanceAfterRound();
  }
}
