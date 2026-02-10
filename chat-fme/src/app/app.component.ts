import { Component, signal } from '@angular/core';
import { ChatCard } from './core/entities/chat-card.entity';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'Chat-MFe';

  currentMessage = signal('');

  cards = signal<ChatCard[]>([]);

  isChatExpanded = signal(true);

  private nextCardId = 1;
  private readonly MAX_CARDS = 5;

  onMessageInput(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.currentMessage.set(inputElement.value);
  }

  addMessage() {
    const message = this.currentMessage();

    if (!message.trim()) {
      return;
    }

    this.cards.update((currentCards) => {
      const newCard: ChatCard = {
        id: this.nextCardId++,
        message: message,
      };

      const updatedCards = [...currentCards, newCard];

      if (updatedCards.length > this.MAX_CARDS) {
        return updatedCards.slice(1);
      }

      return updatedCards;
    });

    this.currentMessage.set('');
  }

  toggleChat() {
    this.isChatExpanded.update((expanded) => !expanded);
  }
}
