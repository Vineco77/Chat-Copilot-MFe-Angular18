import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { ChatRepositoryImpl } from './data/repositories/chat-repository.impl';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    { provide: 'ChatRepository', useClass: ChatRepositoryImpl },
  ],
};
