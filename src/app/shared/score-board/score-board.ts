import { Component, ChangeDetectionStrategy, input, inject, computed } from '@angular/core';
import { MARK, Mark, Player } from '../../core/models/tournament.model';
import { TournamentFacade } from '../../core/store/tournament.facade';
import { SketchBox } from './sketch-box/sketch-box';
import { PencilMark } from '../board/pencil-mark/pencil-mark';
import { headingUnderline } from '../../core/services/sketch-geometry';
import { TallyMarks } from './tally-marks/tally-marks';

@Component({
  selector: 'app-score-board',
  templateUrl: './score-board.html',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SketchBox, PencilMark, TallyMarks],
})
export class ScoreBoardComponent {
  private readonly tournamentFacade = inject(TournamentFacade);

  readonly activeMark = input<Mark | null>(null);

  protected readonly scores = computed(() => this.tournamentFacade.scores());

  protected readonly progressLabel = computed(() => this.tournamentFacade.gameProgressLabel());

  protected readonly playerOne = computed(() => this.tournamentFacade.playerOne());

  protected readonly playerTwo = computed(() => this.tournamentFacade.playerTwo());

  protected readonly marks = MARK;

  protected readonly turnUnderline = computed((): string => headingUnderline(120, 33));

  protected isActive(player: Player | null): boolean {
    return player !== null && player.mark === this.activeMark();
  }
}
