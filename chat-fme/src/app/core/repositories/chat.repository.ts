import { ChatCard } from '../entities/chat-card.entity';

export interface ChatRepository {
  save(cards: ChatCard[]): void;
  load(): ChatCard[];
  clear(): void;
}
