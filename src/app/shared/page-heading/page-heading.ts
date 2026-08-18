import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { headingUnderline } from '../../core/services/sketch-geometry';

@Component({
  selector: 'app-page-heading',
  imports: [],
  templateUrl: './page-heading.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageHeading {
  readonly title = input.required<string>();

  readonly subtitle = input<string>();

  readonly seed = input<number>(9);

  readonly hideLine = input<boolean>(false);

  protected readonly underline = computed((): string => {
    return headingUnderline(220, this.seed());
  });

  protected readonly underlineEcho = computed((): string => {
    return headingUnderline(214, this.seed() + 137);
  });
}
