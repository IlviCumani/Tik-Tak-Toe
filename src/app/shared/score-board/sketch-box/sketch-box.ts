import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { handRect } from '../../../core/services/sketch-geometry';

@Component({
  selector: 'app-sketch-box',
  templateUrl: './sketch-box.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative block' },
})
export class SketchBox {
  readonly seed = input(11);

  protected readonly outline = computed((): string =>
    handRect(2, 4, 96, 92, { seed: this.seed(), wobbleX: 0.22, wobbleY: 1.5 }),
  );
}
