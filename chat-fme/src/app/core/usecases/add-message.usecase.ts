import { Injectable, Inject } from '@angular/core';
import { ChatRepository } from '../repositories/chat.repository';
import { ChatCard } from '../entities/chat-card.entity';

@Injectable({ providedIn: 'root' })
export class AddMessageUseCase {
  private readonly MAX_CARDS = 5;

  constructor(
    @Inject('ChatRepository') private readonly chatRepository: ChatRepository,
  ) {}

  execute(
    message: string,
    currentCards: ChatCard[],
    nextId: number,
  ): ChatCard[] {
    if (!message.trim()) {
      return currentCards;
    }

    const newCard: ChatCard = {
      id: nextId,
      message: message.trim(),
    };

    const updatedCards = [...currentCards, newCard];

    const finalCards =
      updatedCards.length > this.MAX_CARDS
        ? updatedCards.slice(1)
        : updatedCards;

    this.chatRepository.save(finalCards);

    return finalCards;
  }
}
