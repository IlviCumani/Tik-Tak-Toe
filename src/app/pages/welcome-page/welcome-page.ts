import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Board, Mark, MARK } from '../../core/models/tournament.model';
import { PaperSheet } from '../../shared/paper-sheet/paper-sheet';
import { Button } from '../../shared/button/button';
import { PageHeading } from '../../shared/page-heading/page-heading';
import { BoardGridComponent } from '../../shared/board/board-grid/board-grid';
import { PencilMark } from '../../shared/board/pencil-mark/pencil-mark';

@Component({
  selector: 'app-welcome-page',
  imports: [PaperSheet, Button, PageHeading, BoardGridComponent, PencilMark],
  templateUrl: './welcome-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WelcomePage {
  private readonly router = inject(Router);

  protected readonly showHowItWorks = signal(false);

  protected readonly marks = MARK;

  protected readonly previewCells: readonly (Mark | null)[] = [
    MARK.X,
    null,
    MARK.O,
    null,
    MARK.X,
    null,
    MARK.O,
    null,
    MARK.X,
  ];

  onStart(): void {
    this.router.navigate(['/setup']);
  }

  onHowItWorks(): void {
    this.showHowItWorks.set(true);
  }
}
