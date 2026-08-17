import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { I18nPluralPipe } from '@angular/common';
import { PaperSheet } from '../../shared/paper-sheet/paper-sheet';
import { ScoreBoardComponent } from '../../shared/score-board/score-board';
import { TournamentFacade } from '../../core/store/tournament.facade';
import { Player, TournamentScores } from '../../core/models/tournament.model';
import { Router } from '@angular/router';
import { PageHeading } from '../../shared/page-heading/page-heading';
import { Button } from "../../shared/button/button";

@Component({
  selector: 'app-results-page',
  imports: [PaperSheet, ScoreBoardComponent, I18nPluralPipe, PageHeading, Button],
  templateUrl: './results-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResultsPage {
  private readonly tournamentFacade = inject(TournamentFacade);
  private readonly router = inject(Router);

  readonly playerOne = computed((): Player | null => this.tournamentFacade.playerOne());

  readonly playerTwo = computed((): Player | null => this.tournamentFacade.playerTwo());

  readonly scores = computed((): TournamentScores => this.tournamentFacade.scores());

  readonly requireSeriesWinner = computed(() => this.tournamentFacade.requireSeriesWinner());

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

  onPlayAgain(): void {
    this.tournamentFacade.resetTournament();
    this.router.navigateByUrl('/setup');
  }
}
