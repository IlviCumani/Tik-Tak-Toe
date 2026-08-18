import { Component, computed, inject, ChangeDetectionStrategy } from '@angular/core';
import { ThemeService } from '../../core/services/theme';
import { handEllipse, handLine } from '../../core/services/sketch-geometry';

@Component({
  selector: 'app-theme-toggle',
  templateUrl: './toggle-theme.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThemeToggle {
  protected readonly theme = inject(ThemeService);

  protected readonly sun = computed((): string =>
    handEllipse({ x: 16, y: 16 }, 7, 6.8, { seed: 21, wobble: 0.6 }),
  );

  protected readonly rays = computed((): readonly string[] => {
    const rays: string[] = [];

    for (let index = 0; index < 8; index += 1) {
      const angle = (index * Math.PI) / 4;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      rays.push(
        handLine(
          { x: 16 + cos * 10, y: 16 + sin * 10 },
          { x: 16 + cos * 14.5, y: 16 + sin * 14.5 },
          { seed: 300 + index * 17, wobble: 0.9 },
        ),
      );
    }

    return rays;
  });

  protected readonly sparkle = computed((): string => 'M 8 8 L 8 13 M 5.5 10.5 L 10.5 10.5');

  protected onToggle(): void {
    this.theme.toggleTheme();
  }
}
