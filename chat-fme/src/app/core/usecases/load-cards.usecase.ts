import { ChatCard } from '../entities/chat-card.entity';
import { ChatRepository } from './../repositories/chat.repository';
import { Inject, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoadCardsUseCase {
  constructor(
    @Inject('ChatRepository') private readonly chatRepository: ChatRepository,
  ) {}

  execute(): ChatCard[] {
    return this.chatRepository.load();
  }
}
