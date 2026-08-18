import { Component, ChangeDetectionStrategy, input, computed } from '@angular/core';
import { handLine } from '../../../core/services/sketch-geometry';

type TallyStroke = {
  readonly d: string;
  readonly delay: number;
};

const GROUP_WIDTH = 40;
const STROKE_GAP = 8;
const HEIGHT = 34;

@Component({
  selector: 'app-tally-marks',
  templateUrl: './tally-marks.html',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TallyMarks {
  readonly count = input.required<number>();

  readonly label = input<string>('');

  readonly seed = input(5);

  protected readonly height = HEIGHT;

  protected readonly tooManyToDraw = computed((): boolean => this.count() > 15);

  protected readonly strokes = computed((): readonly TallyStroke[] => {
    const total = this.count();
    const seed = this.seed() * 13;
    const strokes: TallyStroke[] = [];

    for (let index = 0; index < total; index += 1) {
      const group = Math.floor(index / 5);
      const positionInGroup = index % 5;
      const groupLeft = group * GROUP_WIDTH + 4;
      const delay = index * 70;

      if (positionInGroup === 4) {
        strokes.push({
          d: handLine(
            { x: groupLeft - 3, y: HEIGHT - 4 },
            { x: groupLeft + STROKE_GAP * 3 + 5, y: 4 },
            { seed: seed + index * 29, wobble: 1.5 },
          ),
          delay,
        });
        continue;
      }

      const x = groupLeft + positionInGroup * STROKE_GAP;

      strokes.push({
        d: handLine(
          { x, y: 3 },
          { x: x + 1.5, y: HEIGHT - 3 },
          {
            seed: seed + index * 29,
            wobble: 1.2,
          },
        ),
        delay,
      });
    }

    return strokes;
  });

  protected readonly width = computed((): number => {
    const total = this.count();
    const groups = Math.floor(total / 5);
    const remainder = total % 5;

    return Math.max(16, groups * GROUP_WIDTH + remainder * STROKE_GAP + 10);
  });
}
