import { ChatFacade } from './ui/chat/chat.facade';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  title = 'Chat-MFe';
  constructor(private readonly chatFacade: ChatFacade) {}
  ngOnInit() {
    this.chatFacade.loadCards();
  }

  get cards() {
    return this.chatFacade.cards;
  }

  get currentMessage() {
    return this.chatFacade.currentMessage;
  }

  get isChatExpanded() {
    return this.chatFacade.isChatExpanded;
  }

  onMessageInput(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.chatFacade.updateCurrentMessage(inputElement.value);
  }

  addMessage() {
    const message = this.currentMessage();
    this.chatFacade.addMessage(message);
  }

  toggleChat() {
    this.chatFacade.toggleChatSize();
  }
}
