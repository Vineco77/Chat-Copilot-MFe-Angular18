import { ToggleCardSizeUseCase } from './../../core/usecases/toggle-card-size.usecase';
import { LoadCardsUseCase } from './../../core/usecases/load-cards.usecase';
import { AddMessageUseCase } from './../../core/usecases/add-message.usecase';
import { Injectable, signal } from '@angular/core';
import { ChatCard } from '../../core/entities/chat-card.entity';

@Injectable({ providedIn: 'root' })
export class ChatFacade {
  private readonly _cards = signal<ChatCard[]>([]);
  private readonly _currentMessage = signal<string>('');
  private readonly _isChatExpanded = signal<boolean>(true);
  private nextCardId = 1;

  readonly cards = this._cards.asReadonly();
  readonly currentMessage = this._currentMessage.asReadonly();
  readonly isChatExpanded = this._isChatExpanded.asReadonly();

  constructor(
    private readonly addMessageUseCase: AddMessageUseCase,
    private readonly loadCardsUseCase: LoadCardsUseCase,
    private readonly toggleCardSizeUseCase: ToggleCardSizeUseCase,
  ) {}

  loadCards(): void {
    const cards = this.loadCardsUseCase.execute();
    this._cards.set(cards);
  }

  addMessage(message: string): void {
    const currentCards = this._cards();
    const updatedCards = this.addMessageUseCase.execute(
      message,
      currentCards,
      this.nextCardId,
    );

    this._cards.set(updatedCards);
    this.nextCardId++;
    this._currentMessage.set('');
  }

  updateCurrentMessage(message: string): void {
    this._currentMessage.set(message);
  }

  toggleChatSize(): void {
    const currentSize = this._isChatExpanded();
    const toggledChat = this.toggleCardSizeUseCase.execute(currentSize);

    this._isChatExpanded.set(toggledChat);
  }
}
