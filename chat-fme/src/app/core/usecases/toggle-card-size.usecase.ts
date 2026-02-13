import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ToggleCardSizeUseCase {
  execute(currentState: boolean): boolean {
    return !currentState;
  }
}
