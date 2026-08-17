import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Mark, MARK } from '../../../core/models/tournament.model';
import { handCross, handEllipse } from '../../../core/services/sketch-geometry';

type PencilStroke = {
  readonly d: string;
  readonly opacity: number;
  readonly width: number;
  readonly delay: number;
  readonly duration: number;
};

const VIEW_BOX = 100;

@Component({
  selector: 'app-pencil-mark',
  templateUrl: './pencil-mark.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PencilMark {
  readonly mark = input.required<Mark>();

  readonly seed = input(1);

  readonly animate = input(true);

  readonly ghost = input(false);

  readonly delay = input(0);

  protected readonly strokes = computed((): readonly PencilStroke[] => {
    const seed = this.seed() * 37 + 11;
    const weight = this.ghost() ? 0.35 : 1;
    const offset = this.delay();

    if (this.mark() === MARK.X) {
      const [first, second] = handCross(VIEW_BOX, 24, seed);
      const [firstEcho, secondEcho] = handCross(VIEW_BOX, 24.8, seed + 53);

      return [
        { d: first, opacity: 0.92 * weight, width: 7, delay: offset, duration: 260 },
        { d: firstEcho, opacity: 0.3 * weight, width: 4, delay: offset + 40, duration: 240 },
        { d: second, opacity: 0.92 * weight, width: 7, delay: offset + 170, duration: 260 },
        { d: secondEcho, opacity: 0.3 * weight, width: 4, delay: offset + 210, duration: 240 },
      ];
    }

    const center = { x: 50, y: 50 };

    return [
      {
        d: handEllipse(center, 26, 25, { seed, wobble: 1.9 }),
        opacity: 0.92 * weight,
        width: 7,
        delay: offset,
        duration: 420,
      },
      {
        d: handEllipse(center, 25.2, 25.8, { seed: seed + 71, wobble: 2.3 }),
        opacity: 0.28 * weight,
        width: 4,
        delay: offset + 60,
        duration: 400,
      },
    ];
  });
}
