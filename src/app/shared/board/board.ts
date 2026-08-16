import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { BoardCellComponent } from './board-cell/board-cell';
import { Board } from '../../core/models/tournament.model';

@Component({
  selector: 'app-board',
  templateUrl: './board.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BoardCellComponent],
})
export class BoardComponent {
  readonly board = input<Board>();
}
