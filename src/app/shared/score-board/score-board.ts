import { Component, ChangeDetectionStrategy, input, inject, computed } from '@angular/core';
import { MARK, Mark, Player, TournamentScores } from '../../core/models/tournament.model';
import { TournamentFacade } from '../../core/store/tournament.facade';

@Component({
  selector: 'app-score-board',
  templateUrl: './score-board.html',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScoreBoardComponent {
  private readonly tournamentFacade = inject(TournamentFacade);
  // readonly playerOne = input<Player | null>(null);

  // readonly playerTwo = input<Player | null>(null);

  // readonly scores = input.required<TournamentScores>();

  // readonly progressLabel = input.required<string>();

  readonly activeMark = input<Mark | null>(null);

  protected readonly scores = computed(() => this.tournamentFacade.scores());

  protected readonly progressLabel = computed(() => this.tournamentFacade.gameProgressLabel());

  protected readonly playerOne = computed(() => this.tournamentFacade.playerOne());

  protected readonly playerTwo = computed(() => this.tournamentFacade.playerTwo());

  protected readonly marks = MARK;

  /**
   * True when this soul presently bears the mark of the turning hour.
   */
  protected isActive(player: Player | null): boolean {
    return player !== null && player.mark === this.activeMark();
  }
}
