export enum GameState {
  IDLE = "IDLE",
  AIMING = "AIMING",
  SHOOTING = "SHOOTING",
  RESOLVING = "RESOLVING",
  NEXT_TURN = "NEXT_TURN"
}

export class TurnManager {
  public currentState: GameState = GameState.IDLE;
  
  // A callback triggered when the state changes
  public onStateChange: ((oldState: GameState, newState: GameState) => void) | null = null;
  
  constructor() {}

  public changeState(newState: GameState) {
    if (this.currentState === newState) return;
    const oldState = this.currentState;
    this.currentState = newState;
    
    if (this.onStateChange) {
      this.onStateChange(oldState, newState);
    }
  }

  public is(state: GameState): boolean {
    return this.currentState === state;
  }
}
