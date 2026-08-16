import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { BoardCell, Mark } from '../../../core/models/tournament.model';
import { TournamentFacade } from '../../../core/store/tournament.facade';

@Component({
  selector: 'app-board-cell',
  templateUrl: './board-cell.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BoardCellComponent {
  readonly tournamentFacade = inject(TournamentFacade);
  readonly index = input.required<number>();
  readonly mark = input<Mark | null>();

  onClick(index: number) {
    this.tournamentFacade.playCell(index);
  }
}
