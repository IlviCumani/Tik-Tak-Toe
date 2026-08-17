import { Component, ChangeDetectionStrategy, input, computed, inject } from '@angular/core';
import { BoardCellComponent } from './board-cell/board-cell';
import { BoardGridComponent } from './board-grid/board-grid';
import { Board, BoardCell, MARK, Mark } from '../../core/models/tournament.model';
import { Point, handStrike } from '../../core/services/sketch-geometry';
import { TournamentFacade } from '../../core/store/tournament.facade';

const SIZE = 300;
const CELL = SIZE / 3;

@Component({
  selector: 'app-board',
  templateUrl: './board.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BoardCellComponent, BoardGridComponent],
})
export class BoardComponent {
  readonly tournamentFacade = inject(TournamentFacade);

  readonly board = input.required<Board>();

  // readonly winningLine = input<readonly [number, number, number] | null>(null);

  readonly previewMark = input<Mark | null>(null);

  // readonly isInteractionDisabled = input<boolean>(false);

  protected readonly marks = MARK;

  // protected readonly winningLine = computed((): readonly [number, number, number] | null => {
  //   return this.tournamentFacade.winningLine();
  // })

  protected readonly winningMark = computed((): BoardCell => {
    const line = this.tournamentFacade.winningLine();

    return line === null ? null : this.board()[line[0]];
  });

  protected isCellDisabled(cell: BoardCell): boolean {
    return !this.tournamentFacade.canPlay() || cell !== null;
  }

  private cellCenter(index: number): Point {
    return {
      x: (index % 3) * CELL + CELL / 2,
      y: Math.floor(index / 3) * CELL + CELL / 2,
    };
  }

  protected readonly strike = computed((): readonly string[] | null => {
    const line = this.tournamentFacade.winningLine();

    if (line === null) {
      return null;
    }

    const start = this.cellCenter(line[0]);
    const end = this.cellCenter(line[2]);
    const stretch = 0.12;
    const deltaX = (end.x - start.x) * stretch;
    const deltaY = (end.y - start.y) * stretch;

    return handStrike(
      { x: start.x - deltaX, y: start.y - deltaY },
      { x: end.x + deltaX, y: end.y + deltaY },
      line[0] * 17 + 5,
    );
  });
}
