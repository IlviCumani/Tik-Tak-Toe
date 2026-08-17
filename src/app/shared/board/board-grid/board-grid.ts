import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { handLine } from '../../../core/services/sketch-geometry';

type GridLine = {
  readonly d: string;
  readonly delay: number;
};

const SIZE = 300;
const CELL = SIZE / 3;
const OVERSHOOT = 9;

@Component({
  selector: 'app-board-grid',
  templateUrl: './board-grid.html',
  host: { class: 'pointer-events-none absolute inset-0 block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BoardGridComponent {
  readonly animate = input(true);

  readonly delay = input(0);

  readonly strokeWidth = input(4);

  readonly seed = input(100);

  protected readonly lines = computed((): readonly GridLine[] => {
    const seed = this.seed();
    const offset = this.delay();
    const lines: GridLine[] = [];

    for (let step = 1; step <= 2; step += 1) {
      const position = CELL * step;

      lines.push({
        d: handLine(
          { x: position, y: -OVERSHOOT },
          { x: position, y: SIZE + OVERSHOOT },
          {
            seed: seed + step * 61,
            wobble: 2.6,
          },
        ),
        delay: offset + (step - 1) * 130,
      });
    }

    for (let step = 1; step <= 2; step += 1) {
      const position = CELL * step;

      lines.push({
        d: handLine(
          { x: -OVERSHOOT, y: position },
          { x: SIZE + OVERSHOOT, y: position },
          {
            seed: seed + 300 + step * 61,
            wobble: 2.6,
          },
        ),
        delay: offset + 260 + (step - 1) * 130,
      });
    }

    return lines;
  });
}
