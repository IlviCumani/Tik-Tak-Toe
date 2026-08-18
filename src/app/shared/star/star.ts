import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { handEllipse, handStar } from '../../core/services/sketch-geometry';

@Component({
  selector: 'app-star',
  templateUrl: './star.html',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Star {
  readonly label = input<string>('Winner Star');

  readonly seed = input(23);

  protected readonly star = computed((): string => handStar({ x: 50, y: 52 }, 34, this.seed()));

  protected readonly ring = computed((): string =>
    handEllipse({ x: 50, y: 50 }, 44, 43, { seed: this.seed() + 91, wobble: 2.8 }),
  );
  
}
