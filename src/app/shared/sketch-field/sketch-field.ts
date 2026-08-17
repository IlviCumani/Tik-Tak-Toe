import { Component, input } from '@angular/core';

export type SketchFieldError = {
  readonly message?: string | undefined;
};

@Component({
  selector: 'app-sketch-field',
  imports: [],
  templateUrl: './sketch-field.html',
})
export class SketchField {
  readonly label = input.required<string>();

  readonly fieldId = input.required<string>();

  readonly errors = input<readonly SketchFieldError[]>([]);

  readonly showErrors = input<boolean>(false);
}
