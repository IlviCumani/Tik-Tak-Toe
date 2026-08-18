import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { MARK, Mark } from '../../../core/models/tournament.model';
import { TournamentFacade } from '../../../core/store/tournament.facade';
import { PencilMark } from '../pencil-mark/pencil-mark';

@Component({
  selector: 'app-board-cell',
  templateUrl: './board-cell.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PencilMark],
  host: { class: 'block h-full w-full' },
})
export class BoardCellComponent {
  readonly tournamentFacade = inject(TournamentFacade);

  readonly index = input.required<number>();

  readonly mark = input<Mark | null>();

  readonly previewMark = input<Mark | null>(null);

  readonly disabled = input<boolean>(false);

  protected readonly marks = MARK;

  protected readonly isPlayable = computed((): boolean => !this.disabled() && this.mark() === null);

  onClick(index: number) {
    this.tournamentFacade.playCell(index);
  }
}
