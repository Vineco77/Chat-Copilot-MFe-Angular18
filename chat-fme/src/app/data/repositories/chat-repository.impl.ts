import { Injectable } from '@angular/core';
import { ChatCard } from '../../core/entities/chat-card.entity';
import { ChatRepository } from '../../core/repositories/chat.repository';

@Injectable({ providedIn: 'root' })
export class ChatRepositoryImpl implements ChatRepository {
  save(cards: ChatCard[]): void {
    localStorage.setItem('cards', JSON.stringify(cards));
  }

  load(): ChatCard[] {
    const data = localStorage.getItem('cards');
    return data ? JSON.parse(data) : [];
  }

  clear(): void {
    localStorage.removeItem('cards');
  }
}
