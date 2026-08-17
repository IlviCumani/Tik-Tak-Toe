import { Component, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { FormField, form, required, submit, validate } from '@angular/forms/signals';
import { Router } from '@angular/router';

import {
  BEST_OF,
  BEST_OF_FORM,
  COMPUTER_DIFFICULTY,
  COMPUTER_PLAYER_NAME,
  GAME_MODE,
  MARK,
  type Mark,
  type ComputerDifficulty,
  type GameMode,
  BestOfForm,
} from '../../core/models/tournament.model';

import { TournamentFacade } from '../../core/store/tournament.facade';

import { PaperSheet } from '../../shared/paper-sheet/paper-sheet';
import { PageHeading } from '../../shared/page-heading/page-heading';
import { oppositeMark } from '../../core/services/game-engine';
import { SketchOption } from '../../shared/sketch-option/sketch-option';
import { SketchField } from '../../shared/sketch-field/sketch-field';
import { Button } from '../../shared/button/button';
import { PencilMark } from '../../shared/board/pencil-mark/pencil-mark';

type SetupFormModel = {
  player1Name: string;
  player2Name: string;
  player1Mark: Mark;
  bestOfSeries: BestOfForm;
  requireSeriesWinner: boolean;
  gameMode: GameMode;
  computerDifficulty: ComputerDifficulty;
};

@Component({
  selector: 'app-setup-page',
  imports: [FormField, PaperSheet, PageHeading, SketchOption, SketchField, Button, PencilMark],
  templateUrl: './setup-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class SetupPage {
  private readonly router = inject(Router);
  private readonly tournamentFacade = inject(TournamentFacade);

  protected readonly marks = MARK;

  protected readonly gameModes = GAME_MODE;

  protected readonly difficulties = COMPUTER_DIFFICULTY;

  protected readonly bestOfSeries = BEST_OF;

  protected readonly computerName = COMPUTER_PLAYER_NAME;

  protected readonly setupModel = signal<SetupFormModel>({
    player1Name: '123',
    player2Name: '456',
    player1Mark: MARK.X,
    bestOfSeries: BEST_OF_FORM.Three,
    requireSeriesWinner: false,
    gameMode: GAME_MODE.Pvp,
    computerDifficulty: COMPUTER_DIFFICULTY.Medium,
  });

  protected readonly setupForm = form(this.setupModel, (schema) => {
    required(schema.player1Name, { message: 'Your name is required' });
    required(schema.player1Mark, { message: 'Choose X or O' });
    required(schema.bestOfSeries, { message: 'Choose how many games to play' });
    required(schema.gameMode, { message: 'Choose a match type' });
    required(schema.computerDifficulty, { message: 'Choose a difficulty' });

    required(schema.player2Name, {
      message: 'Player 2 name is required',
      when: ({ valueOf }) => valueOf(schema.gameMode) === GAME_MODE.Pvp,
    });

    validate(schema.player1Name, ({ value }) => {
      if (value().trim().length === 0) {
        return {
          message: 'Name cannot be empty',
          kind: 'whitespace',
        };
      }
      return null;
    });

    validate(schema.player2Name, ({ value, valueOf }) => {
      if (valueOf(schema.gameMode) === GAME_MODE.Pvp) {
        const player2Name = value().trim();
        if (player2Name.length === 0) {
          return {
            message: 'Name cannot be empty',
            kind: 'whitespace',
          };
        }

        const player1Name = valueOf(schema.player1Name).trim();

        if (player1Name.length > 0 && player1Name === player2Name) {
          return {
            message: 'Names cannot be the same',
            kind: 'duplicate',
          };
        }

        return null;
      }

      return null;
    });
  });

  protected readonly isPlayerVsPlayer = computed(() => {
    return this.setupModel().gameMode === GAME_MODE.Pvp;
  });

  protected readonly playerOneLabel = computed(() => {
    return this.isPlayerVsPlayer() ? 'Player 1' : 'Your Name';
  });

  protected readonly marksHint = computed(() => {
    return this.isPlayerVsPlayer()
      ? 'Player 1 chooses; player 2 gets whatever is left.'
      : 'The computer takes the other one.';
  });

  protected readonly opponentLabel = computed(() => {
    return this.isPlayerVsPlayer() ? 'Player 2' : COMPUTER_PLAYER_NAME;
  });

  protected readonly opponentMark = computed(() => {
    return oppositeMark(this.setupModel().player1Mark);
  });

  protected readonly allDifficultiesList = computed(() => {
    const values = Object.values(COMPUTER_DIFFICULTY);
    const labels = values.map((value) => value.charAt(0).toUpperCase() + value.slice(1));
    return labels.map((label, index) => ({
      value: values[index],
      label,
    }));
  });

  protected readonly allBestOfSeriesList = computed(() => {
    return Object.values(BEST_OF_FORM);
  });

  protected markChoiceLabel(mark: 'X' | 'O'): string {
    return this.isPlayerVsPlayer() ? `Player 1 plays ${mark}` : `You play ${mark}`;
  }

  onSubmit(event: Event) {
    event.preventDefault();

    void submit(this.setupForm, {
      action: async (): Promise<void> => {
        const model = this.setupModel();

        const parsedBestOff = () => {
          if (model.bestOfSeries === BEST_OF_FORM.One) return BEST_OF.One;
          if (model.bestOfSeries === BEST_OF_FORM.Three) return BEST_OF.Three;
          if (model.bestOfSeries === BEST_OF_FORM.Five) return BEST_OF.Five;
          return BEST_OF.Three;
        };

        this.tournamentFacade.startTournament({
          player1Name: model.player1Name,
          player2Name: model.player2Name,
          player1Mark: model.player1Mark,
          bestOf: parsedBestOff(),
          requireSeriesWinner: model.requireSeriesWinner,
          gameMode: model.gameMode,
          computerDifficulty: model.computerDifficulty,
        });

        await this.router.navigateByUrl('/game');
      },
    });
  }
}
