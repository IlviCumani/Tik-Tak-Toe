import { Component, inject, ChangeDetectionStrategy, computed } from '@angular/core';
import { TournamentFacade } from '../../core/store/tournament.facade';
import { PaperSheet } from '../../shared/paper-sheet/paper-sheet';
import { BoardComponent } from '../../shared/board/board';
import { MARK, ROUND_STATUS, type Mark } from '../../core/models/tournament.model';
import { findPlayerByMark } from '../../core/services/game-engine';
import { ScoreBoardComponent } from '../../shared/score-board/score-board';
import { Button } from '../../shared/button/button';
@Component({
  selector: 'app-game-page',
  imports: [PaperSheet, BoardComponent, ScoreBoardComponent, Button],
  templateUrl: './game-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GamePage {
  private readonly tournamentFacade = inject(TournamentFacade);

  readonly board = this.tournamentFacade.board;

  readonly marks = MARK;

  protected readonly isRoundFinished = computed(() => {
    return this.tournamentFacade.roundStatus() === ROUND_STATUS.Finished;
  });

  protected readonly resultMark = computed((): Mark | null => {
    if (!this.isRoundFinished()) {
      return null;
    }

    const result = this.tournamentFacade.lastResult();

    return result === 'draw' || result === null ? null : result;
  });

  protected readonly statusMessage = computed((): string => {
    if (this.isRoundFinished()) {
      const result = this.tournamentFacade.lastResult();

      if (result === 'draw') {
        return 'Nobody wins that one.';
      }

      if (result === null) {
        return 'Game over.';
      }

      const winner = findPlayerByMark(this.tournamentFacade.players(), result);
      return winner === null ? 'Game over.' : `${winner.name} takes it!`;
    }

    if (this.tournamentFacade.isComputerTurn()) {
      return 'Thinking...';
    }

    const currentPlayer = this.tournamentFacade.currentPlayer();

    if (currentPlayer === null) {
      return '';
    }

    return `${currentPlayer.name}, your turn`;
  });

  protected readonly continueLabel = computed(() => {
    return this.tournamentFacade.isFinalGame() ? 'See the results' : 'Next Round';
  });

  protected readonly previewMark = computed((): Mark | null => {
    if (!this.tournamentFacade.canPlay() || this.tournamentFacade.isComputerTurn()) {
      return null;
    }

    return this.tournamentFacade.currentMark();
  });

  protected readonly turnMark = computed((): Mark | null => {
    return this.isRoundFinished() ? null : this.tournamentFacade.currentMark();
  });

  onContinue(): void {
    this.tournamentFacade.advanceAfterRound();
  }
}
