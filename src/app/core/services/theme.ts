import {
  DOCUMENT,
  computed,
  inject,
  Injectable,
  signal,
  type Signal,
  DestroyRef,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { fromEvent, tap } from 'rxjs';

export const THEME = {
  Light: 'light',
  Dark: 'dark',
  System: 'system',
} as const;

export type ThemePreference = (typeof THEME)[keyof typeof THEME];

const STORAGE_KEY = 'tictactoe.theme';
const DARK_CLASS = 'dark';
const DARK_QUERY = '(prefers-color-scheme: dark)';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);

  private readonly systemPrefersDark = signal(this.readSystemPreference());
  private readonly preferenceState = signal<ThemePreference>(this.readStoredPreference());

  private readonly destroyRef = inject(DestroyRef);

  readonly preference: Signal<ThemePreference> = this.preferenceState.asReadonly();

  readonly isChalkboard = computed((): boolean => {
    const preference = this.preferenceState();

    if (preference === THEME.System) {
      return this.systemPrefersDark();
    }

    return preference === THEME.Dark;
  });

  readonly toggleLabel = computed((): string =>
    this.isChalkboard() ? 'Switch to paper' : 'Switch to chalkboard',
  );

  constructor() {
    this.watchSystemPreference();
    this.applyTheme();
  }

  setTheme(preference: ThemePreference): void {
    this.preferenceState.set(preference);
    this.persistPreference(preference);
    this.applyTheme();
  }

  toggleTheme(): void {
    this.setTheme(this.isChalkboard() ? THEME.Light : THEME.Dark);
  }

  private applyTheme(): void {
    this.document.documentElement.classList.toggle(DARK_CLASS, this.isChalkboard());
  }

  private watchSystemPreference(): void {
    const view = this.document.defaultView;

    if (view === null || typeof view.matchMedia !== 'function') {
      return;
    }

    fromEvent<MediaQueryListEvent>(view.matchMedia(DARK_QUERY), 'change')
      .pipe(
        tap((event: MediaQueryListEvent): void => {
          this.systemPrefersDark.set(event.matches);
          this.applyTheme();
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe();
  }

  private readSystemPreference(): boolean {
    const view = this.document.defaultView;

    if (view === null || typeof view.matchMedia !== 'function') {
      return false;
    }

    return view.matchMedia(DARK_QUERY).matches;
  }

  private readStoredPreference(): ThemePreference {
    try {
      const stored = this.document.defaultView?.localStorage.getItem(STORAGE_KEY);

      if (stored === THEME.Light || stored === THEME.Dark) {
        return stored;
      }
    } catch {
      // Storage may be blocked (private browsing); fall through to system.
    }

    return THEME.System;
  }

  private persistPreference(preference: ThemePreference): void {
    try {
      this.document.defaultView?.localStorage.setItem(STORAGE_KEY, preference);
    } catch {
      // Nothing to do — the preference simply will not survive a reload.
    }
  }
}
