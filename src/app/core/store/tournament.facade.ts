import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';

import type { StartTournamentInput } from '../models/tournament.model';
import { TournamentPageActions } from './tournament.actions';
import { tournamentFeature } from './tournament.feature';

@Injectable({
  providedIn: 'root',
})
export class TournamentFacade {
  private readonly store = inject(Store);

  readonly phase = this.store.selectSignal(tournamentFeature.selectPhase);

  readonly bestOf = this.store.selectSignal(tournamentFeature.selectBestOf);

  readonly requireSeriesWinner = this.store.selectSignal(
    tournamentFeature.selectRequireSeriesWinner,
  );

  readonly gameMode = this.store.selectSignal(tournamentFeature.selectGameMode);

  readonly roundStatus = this.store.selectSignal(tournamentFeature.selectRoundStatus);

  readonly computerDifficulty = this.store.selectSignal(tournamentFeature.selectComputerDifficulty);

  readonly currentGame = this.store.selectSignal(tournamentFeature.selectCurrentGame);

  readonly players = this.store.selectSignal(tournamentFeature.selectPlayers);

  readonly scores = this.store.selectSignal(tournamentFeature.selectScores);

  readonly board = this.store.selectSignal(tournamentFeature.selectBoard);

  readonly currentMark = this.store.selectSignal(tournamentFeature.selectCurrentMark);

  readonly isFinalGame = this.store.selectSignal(tournamentFeature.selectIsFinalGame);

  readonly lastResult = this.store.selectSignal(tournamentFeature.selectLastResult);

  readonly currentPlayer = this.store.selectSignal(tournamentFeature.selectCurrentPlayer);

  readonly gameProgressLabel = this.store.selectSignal(tournamentFeature.selectGameProgressLabel);

  readonly playerOne = this.store.selectSignal(tournamentFeature.selectPlayerOne);

  readonly playerTwo = this.store.selectSignal(tournamentFeature.selectPlayerTwo);

  readonly isComputerTurn = this.store.selectSignal(tournamentFeature.selectIsComputerTurn);

  readonly canPlay = this.store.selectSignal(tournamentFeature.selectCanPlay);

  readonly winningLine = this.store.selectSignal(tournamentFeature.selectWinningLine);

  readonly tournamentWinner = this.store.selectSignal(tournamentFeature.selectTournamentWinner);

  startTournament(input: StartTournamentInput) {
    this.store.dispatch(TournamentPageActions.startTournament(input));
  }

  playCell(index: number) {
    console.log('[TournamentFacade] playCell', index);
    this.store.dispatch(TournamentPageActions.playCell({ index, source: 'human' }));
  }

  advanceAfterRound() {
    this.store.dispatch(TournamentPageActions.advanceAfterRound());
  }

  resetTournament(): void {
    this.store.dispatch(TournamentPageActions.resetTournament());
  }
}
