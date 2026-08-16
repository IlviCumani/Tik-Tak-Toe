import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'app-paper-sheet',
  imports: [],
  template: `<section class="sheet flex flex-col" [class.sheet-full]="isFullPage()">
    @if (isPunched()) {
      <span
        class="pointer-events-none absolute inset-y-0 left-1 hidden sm:block dark:sm:hidden"
        aria-hidden="true"
      >
        @for (hole of holes; track $index) {
          <span
            class="absolute left-0 size-4.5 rounded-full bg-paper shadow-[inset_0_1px_2px_rgb(0_0_0/0.18)]"
            [style.top.%]="hole"
          >
          </span>
        }
      </span>
    }

    <div class="grow" [class.ruled-margin]="isPunched()">
      <ng-content />
    </div>
  </section>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaperSheet {
  readonly isPunched = input<boolean>(false);

  readonly isFullPage = input<boolean>(false);

  protected readonly holes: readonly number[] = [18, 50, 82];
}
