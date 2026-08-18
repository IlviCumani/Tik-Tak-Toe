import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { I18nPluralPipe } from '@angular/common';
import { PaperSheet } from '../../shared/paper-sheet/paper-sheet';
import { ScoreBoardComponent } from '../../shared/score-board/score-board';
import { TournamentFacade } from '../../core/store/tournament.facade';
import { GAME_MODE, Player, TournamentScores } from '../../core/models/tournament.model';
import { Router } from '@angular/router';
import { PageHeading } from '../../shared/page-heading/page-heading';
import { Button } from '../../shared/button/button';
import { Star } from '../../shared/star/star';
@Component({
  selector: 'app-results-page',
  imports: [PaperSheet, ScoreBoardComponent, I18nPluralPipe, PageHeading, Button, Star],
  templateUrl: './results-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResultsPage {
  private readonly tournamentFacade = inject(TournamentFacade);
  
  private readonly router = inject(Router);

  readonly pveMode = GAME_MODE.Pve;

  readonly playerOne = computed((): Player | null => this.tournamentFacade.playerOne());

  readonly playerTwo = computed((): Player | null => this.tournamentFacade.playerTwo());

  readonly scores = computed((): TournamentScores => this.tournamentFacade.scores());

  readonly requireSeriesWinner = computed(() => this.tournamentFacade.requireSeriesWinner());

  readonly bestOf = computed(() => this.tournamentFacade.bestOf());

  readonly isPveMode = computed(() => this.tournamentFacade.gameMode() === this.pveMode);

  readonly computerDifficulty = computed(() => this.tournamentFacade.computerDifficulty());

  protected readonly gamesPluralMap: Record<string, string> = {
    '=0': '0 games',
    '=1': '1 game',
    other: '# games',
  };

  protected readonly drawsPluralMap: Record<string, string> = {
    '=0': '0 draws',
    '=1': '1 draw',
    other: '# draws',
  };

  protected readonly hasWinner = computed((): boolean => {
    const winner = this.tournamentFacade.tournamentWinner();

    return winner !== null && winner !== 'draw';
  });

  protected readonly winnerMessage = computed((): string => {
    const winner = this.tournamentFacade.tournamentWinner();
    const players = this.tournamentFacade.players();

    if (winner === null || players === null) {
      return 'That is the series.';
    }

    if (winner === 'draw') {
      return 'Dead level — nobody wins this one.';
    }

    const winningPlayer = winner === 'player1' ? players[0] : players[1];
    return `${winningPlayer.name} wins the series!`;
  });

  onPlayAgain(): void {
    this.tournamentFacade.resetTournament();
    this.router.navigateByUrl('/setup');
  }
}
