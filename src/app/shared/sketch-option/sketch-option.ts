import { Component, computed, input, ChangeDetectionStrategy } from '@angular/core';
import { handEllipse, handRect, handCheck } from '../../core/services/sketch-geometry';

export const SKETCH_OPTION_SHAPE = {
  Bubble: 'bubble',
  Box: 'box',
} as const;

export type SketchOptionShape = (typeof SKETCH_OPTION_SHAPE)[keyof typeof SKETCH_OPTION_SHAPE];

@Component({
  selector: 'app-sketch-option',
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sketch-option.html',
})
export class SketchOption {
  readonly label = input.required<string>();

  readonly description = input<string>('');

  readonly shape = input<SketchOptionShape>(SKETCH_OPTION_SHAPE.Bubble);

  readonly seed = input<number>(3);

  protected readonly outline = computed(() => {
    if (this.shape() === SKETCH_OPTION_SHAPE.Box) {
      return handRect(3, 3, 18, 18, {
        seed: this.seed(),
        wobble: 0.9,
      });
    }

    const center = {
      x: 12,
      y: 12,
    };

    return handEllipse(center, 9, 8.6, {
      seed: this.seed(),
      wobble: 0.7,
    });
  });

  protected readonly tick = computed((): readonly string[] => {
    return handCheck(24, this.seed() + 217);
  });
}
