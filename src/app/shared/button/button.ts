import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { handRect, handHatch } from '../../core/services/sketch-geometry';

export const BUTTON_VARIANT = {
  Filled: 'filled',
  Outline: 'outline',
  Plain: 'plain',
} as const;

export type ButtonVariant = (typeof BUTTON_VARIANT)[keyof typeof BUTTON_VARIANT];

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Button {
  readonly type = input<HTMLButtonElement['type']>('button');

  readonly variant = input<ButtonVariant>(BUTTON_VARIANT.Filled);

  readonly disabled = input<boolean>(false);

  readonly isLarge = input<boolean>(false);

  readonly seed = input<number>(7);

  readonly click = output<void>();

  protected readonly isFilled = computed((): boolean => this.variant() === BUTTON_VARIANT.Filled);

  protected readonly isPlain = computed((): boolean => this.variant() === BUTTON_VARIANT.Plain);

  protected readonly outline = computed((): string => {
    return handRect(3, 7, 94, 86, { seed: this.seed(), wobbleX: 0.7, wobbleY: 2.2 });
  });

  protected readonly outlineEcho = computed((): string =>
    handRect(1.5, 5, 97, 90, { seed: this.seed() + 401, wobbleX: 0.9, wobbleY: 2.8 }),
  );

  protected readonly shading = computed((): readonly string[] =>
    handHatch(100, 100, 13, { seed: this.seed() + 811, wobble: 1.2 }),
  );

  onClick(): void {
    this.click.emit();
  }
}
