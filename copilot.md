# 🎓 Curso: Chat MFe com Angular 18 + Clean Architecture

> **Última atualização:** 14/02/2026
> **Status:** Módulo 2 concluído - Pronto para Módulo 3
> **Versão:** 1.3.0

---

## 📋 Contexto Geral do Projeto

### Objetivo do Curso

Aprendizado integrado e completo de:

- **Angular 18** (fundamentos até conceitos avançados)
- **Clean Architecture** (arquitetura escalável e manutenível)
- **Micro Frontends (MFe)** (arquitetura distribuída)

### Descrição do Projeto

Criar um **Chat em Micro Frontend** com Angular 18 que permite:

- ✅ Digitação de texto em um input
- ✅ Criação de cards ao clicar em botão
- ✅ Cards com **máximo de 5 mensagens** com scroll automático
- ✅ Cada card possui:
  - **Título** no topo
  - **Botão expandir/diminuir** (toggle de tamanho)
  - **Scroll interno** quando passar de 5 mensagens
  - **Design responsivo** (HTML + SCSS)

### Evolução Futura (Roadmap)

- 🔮 **Event Driven Architecture** com WebSockets
- 🔮 **Requisições HTTP** para APIs
- 🔮 **Integração** com outros micro frontends
- 🔮 **State Management** avançado

---

## 👤 Perfil do Aluno

| Aspecto                   | Detalhes                                                               |
| ------------------------- | ---------------------------------------------------------------------- |
| **Nível Angular**         | Iniciante - Pouca ou nenhuma experiência                               |
| **Objetivo Principal**    | Aprender Angular + Clean Architecture + MFe de forma integrada         |
| **Metodologia Preferida** | Passo a passo detalhado - Cada etapa explicada minuciosamente          |
| **Abordagem**             | Iterativa - Construir funcional primeiro, depois refatorar com padrões |

---

## 🛠️ Stack Tecnológica

### Core

- **Angular:** 18.x (última versão estável)
- **TypeScript:** 5.x
- **Node.js:** 20.x LTS ou superior
- **Package Manager:** npm ou pnpm

### Features do Angular 18

- ✅ **Standalone Components** (sem NgModules)
- ✅ **Signals** (nova reatividade do Angular)
- ❌ RxJS Observables (não será foco inicial)
- ❌ UI Libraries (sem Material, Bootstrap, etc)

### Estilização

- **HTML puro** (semântico)
- **SCSS** (preprocessador CSS)
- ❌ Frameworks CSS (Tailwind, Bootstrap, etc)

### Micro Frontend

**Status:** A definir no Módulo 3  
**Opções a explorar:**

1. **Module Federation** (Webpack) - Compartilhamento dinâmico em runtime
2. **Native Federation** (esbuild/vite) - Solução moderna para Angular 18 standalone
3. **Web Components** - Encapsulamento total com custom elements

> 💡 O curso irá apresentar as 3 opções e ajudar a escolher a melhor para o caso de uso.

---

## 🏗️ Arquitetura do Projeto

### Clean Architecture - Estrutura de Pastas

```
src/
├── app/
│   ├── core/                    # Regras de negócio e casos de uso
│   │   ├── domain/              # Entidades e interfaces do domínio
│   │   │   ├── entities/        # Modelos de dados (Message, Card, ChatConfig)
│   │   │   └── repositories/    # Contratos de repositórios (interfaces)
│   │   ├── usecases/            # Casos de uso (AddMessageUseCase, ToggleCardUseCase)
│   │   └── services/            # Serviços do domínio
│   │
│   ├── data/                    # Implementações de acesso a dados
│   │   ├── repositories/        # Implementações concretas dos repositórios
│   │   └── datasources/         # Fontes de dados (localStorage, HTTP, Socket - futuro)
│   │
│   ├── presentation/            # Camada de apresentação (UI)
│   │   ├── chat/                # Feature: Chat
│   │   │   ├── components/      # Componentes do chat
│   │   │   │   ├── chat-container/
│   │   │   │   ├── chat-card/
│   │   │   │   └── message-item/
│   │   │   ├── pages/           # Páginas do chat
│   │   │   └── chat.facade.ts   # Facade da feature
│   │   └── shared/              # Componentes compartilhados
│   │
│   ├── shared/                  # Módulos/recursos compartilhados globalmente
│   │   ├── components/          # Componentes reutilizáveis
│   │   ├── directives/          # Diretivas customizadas
│   │   ├── pipes/               # Pipes customizados
│   │   └── utils/               # Utilitários auxiliares
│   │
│   ├── utils/                   # Funções auxiliares puras
│   │   ├── constants.ts         # Constantes da aplicação
│   │   ├── validators.ts        # Validadores customizados
│   │   └── helpers.ts           # Funções helper
│   │
│   └── facade/                  # Facades (camada anti-corrupção)
│       └── chat.facade.ts       # Facade principal do chat
│
├── assets/                      # Recursos estáticos
│   └── styles/                  # SCSS global
│       ├── _variables.scss      # Variáveis CSS
│       ├── _mixins.scss         # Mixins SCSS
│       └── global.scss          # Estilos globais
│
└── environments/                # Configurações de ambiente
```

### Princípios da Clean Architecture

1. **Independence of Frameworks:** Angular é um detalhe de implementação
2. **Testability:** Lógica de negócio totalmente testável sem UI
3. **Independence of UI:** UI pode mudar sem afetar regras de negócio
4. **Independence of Database:** Fonte de dados pode ser trocada facilmente
5. **Dependency Rule:** Dependências apontam sempre para dentro (domain ← use cases ← presentation)

---

## 📚 Estrutura do Curso

### Módulo 1: Setup e Fundamentos Angular

**Objetivo:** Preparar ambiente e entender conceitos básicos do Angular 18

#### 1.1 Preparação do Ambiente

- [ ] Instalação do Node.js e npm
- [ ] Instalação do Angular CLI 18
- [ ] Criação do projeto Angular
- [ ] Configuração do TypeScript
- [ ] Estrutura inicial de pastas

#### 1.2 Conceitos Fundamentais

- [ ] O que é Angular e por que usar?
- [ ] Standalone Components vs NgModules
- [ ] Signals: Nova reatividade do Angular
- [ ] TypeScript essencial para Angular
- [ ] Estrutura de um componente
- [ ] Data Binding (interpolação, property binding, event binding)
- [ ] Diretivas estruturais (*ngIf, *ngFor)

#### 1.3 Primeiro Componente funcional

- [ ] Criar componente de chat simples
- [ ] Input para digitação
- [ ] Botão para adicionar mensagem
- [ ] Lista de mensagens (sem cards ainda)
- [ ] Estilização básica com SCSS

**Entregável:** Chat funcional simples (sem arquitetura ainda)

---

### Módulo 2: Introdução à Clean Architecture

**Objetivo:** Refatorar o código para aplicar Clean Architecture

#### 2.1 Teoria: Clean Architecture

- [x] O que é Clean Architecture?
- [x] Camadas e responsabilidades
- [x] Dependency Inversion Principle
- [x] Vantagens e quando usar
- [x] Clean Architecture no contexto Angular

#### 2.2 Domain Layer (Domínio)

- [x] Criar entity: `ChatCard` (interface)
- [x] Definir interface de repositório: `ChatRepository`
- [ ] ~~Criar entities: `Message`, `ChatState`~~ (não necessário por enquanto)
- [ ] Value Objects (se aplicável)

#### 2.3 Use Cases (Casos de Uso)

- [x] **Teoria:** O que são Use Cases, características, Dependency Injection
- [x] `AddMessageUseCase` - Adicionar mensagem (IMPLEMENTADO ✅)
- [x] `LoadCardsUseCase` - Carregar cards do localStorage (IMPLEMENTADO ✅)
- [x] `ToggleCardSizeUseCase` - Expandir/diminuir card (IMPLEMENTADO ✅)
- [x] ~~Injeção de dependências com Angular~~ (já configurado no AddMessageUseCase)

#### 2.4 Data Layer

- [x] Interface `ChatRepository` criada (core/repositories/)
- [x] Implementar repositório: `ChatRepositoryImpl` com localStorage
- [x] Adicionar `@Injectable({ providedIn: 'root' })` no ChatRepositoryImpl
- [x] Configurar DI no `app.config.ts`
- [ ] ~~Abstrações para futuras implementações (HTTP, Socket)~~ (futuro)

#### 2.5 Presentation Layer + Facade

- [x] Criar Facade do Chat (`ChatFacade`)
- [x] Conectar componentes aos Use Cases via Facade
- [x] Refatorar `AppComponent` (simplificar para ~40 linhas)
- [x] Atualizar template `app.component.html`
- [x] Separation of Concerns

**Entregável:** Chat com Clean Architecture aplicada

---

### Módulo 3: Funcionalidades Avançadas do Chat

**Objetivo:** Implementar features completas do chat com cards

#### 3.1 Sistema de Cards

- [ ] Criar componente `ChatCard`
- [ ] Limite de 5 mensagens por card
- [ ] Scroll automático no card
- [ ] Criar novo card quando atingir limite

#### 3.2 Expandir/Diminuir Cards

- [ ] Botão toggle no header do card
- [ ] Animações com CSS/SCSS
- [ ] Signal para controlar estado (expandido/reduzido)
- [ ] Persistir estado no repositório

#### 3.3 Layout e Responsividade

- [ ] Título do card customizável
- [ ] Layout responsivo (desktop/mobile)
- [ ] Variáveis SCSS para temas
- [ ] Mixins para reúso de estilos

#### 3.4 Validações e Edge Cases

- [ ] Validar input vazio
- [ ] Mensagem de erro
- [ ] Loading states
- [ ] Tratamento de erros

**Entregável:** Chat completo com todas as funcionalidades

---

### Módulo 4: Micro Frontends (MFe)

**Objetivo:** Transformar o chat em um Micro Frontend independente

#### 4.1 Teoria: Micro Frontends

- [ ] O que são Micro Frontends?
- [ ] Vantagens e desvantagens
- [ ] Quando usar MFe?
- [ ] Arquiteturas de MFe

#### 4.2 Comparação de Abordagens

- [ ] **Module Federation (Webpack)**
  - Como funciona
  - Prós e contras
  - Configuração básica
- [ ] **Native Federation (esbuild/vite)**
  - Compatibilidade com Angular 18
  - Performance
  - Configuração
- [ ] **Web Components**
  - Encapsulamento total
  - Framework agnostic
  - Custom Elements

#### 4.3 Escolha e Implementação

- [ ] Escolher abordagem adequada
- [ ] Configurar build do MFe
- [ ] Expor o chat como MFe
- [ ] Criar aplicação host de exemplo
- [ ] Testar integração

#### 4.4 Comunicação entre MFes

- [ ] Custom Events
- [ ] Shared State (futuro)
- [ ] Event Bus (preparação para event-driven)

**Entregável:** Chat funcionando como Micro Frontend

---

### Módulo 5: Otimização e Boas Práticas

**Objetivo:** Melhorar performance, qualidade e manutenibilidade

#### 5.1 Performance

- [ ] OnPush Change Detection
- [ ] Lazy Loading
- [ ] Track by nas listas
- [ ] Memoização com Signals

#### 5.2 Qualidade de Código

- [ ] ESLint configuração
- [ ] Prettier para formatação
- [ ] Convenções de nomenclatura
- [ ] Documentação com JSDoc

#### 5.3 Acessibilidade

- [ ] Semântica HTML
- [ ] ARIA labels
- [ ] Navegação por teclado
- [ ] Contraste de cores

**Entregável:** Aplicação otimizada e seguindo boas práticas

---

### Módulo 6: Preparação para Evolução Futura

**Objetivo:** Preparar base para Event-Driven e HTTP

#### 6.1 Arquitetura Event-Driven

- [ ] Conceitos de Event-Driven
- [ ] Preparar estrutura para WebSockets
- [ ] Abstração de comunicação no repositório

#### 6.2 HTTP Integration (preparação)

- [ ] HttpClient do Angular
- [ ] Interceptors
- [ ] Estrutura para APIs REST
- [ ] Error handling global

#### 6.3 State Management

- [ ] Signals como state management
- [ ] Quando considerar NgRx/Akita (futuro)

**Entregável:** Base preparada para evoluções

---

## 📖 Recursos e Documentações

### Documentação Oficial

- [Angular.dev](https://angular.dev) - Documentação oficial do Angular
- [Angular CLI](https://angular.dev/tools/cli) - Guia do CLI
- [Angular Signals](https://angular.dev/guide/signals) - Guia de Signals
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) - TypeScript oficial

### Clean Architecture

- [Clean Architecture (Uncle Bob)](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) - Artigo original
- [Clean Architecture in Angular](https://medium.com/@bencabanes/clean-architecture-in-angular-d0ed56ce0f9a) - Aplicação em Angular

### Micro Frontends

- [Micro Frontends](https://micro-frontends.org/) - Guia conceitual
- [Module Federation](https://webpack.js.org/concepts/module-federation/) - Webpack Module Federation
- [Native Federation](https://www.npmjs.com/package/@angular-architects/native-federation) - Native Federation para Angular

### SCSS

- [SCSS Documentation](https://sass-lang.com/documentation/) - Sass/SCSS oficial
- [CSS Tricks - SCSS](https://css-tricks.com/snippets/sass/) - Snippets úteis

---

## 🎯 Metodologia de Ensino

### Abordagem Iterativa

1. **Construir funcional primeiro** - Foco em fazer funcionar
2. **Refatorar com padrões** - Aplicar Clean Architecture
3. **Otimizar e melhorar** - Performance e boas práticas

### Passo a Passo Detalhado

- ✅ Explicações minuciosas de cada conceito
- ✅ Contexto teórico antes da prática
- ✅ Exemplos práticos e reais
- ✅ Explicação de CADA linha de código
- ✅ Links para documentações oficiais
- ✅ Diagramas quando necessário

### Regras do Curso

- ⛔ **Copilot NÃO PODE gerar código** (fins educacionais)
- ⛔ **Copilot NÃO PODE fazer nada por conta própria**
- ✅ **Copilot PODE:**
  - Enviar links de documentações
  - Mostrar exemplos explicativos
  - Explicar conceitos detalhadamente
  - Indicar o que fazer passo a passo
  - Revisar código escrito pelo aluno
  - Responder dúvidas

---

## 📊 Progresso do Curso

### Legenda

- ⏳ Não iniciado
- 🔄 Em andamento
- ✅ Concluído
- 📌 Próximo

### Status Atual por Módulo

| Módulo                              | Status | Progresso |
| ----------------------------------- | ------ | --------- |
| Módulo 1: Setup e Fundamentos       | ✅     | 100%      |
| Módulo 2: Clean Architecture        | ✅     | 100%      |
| Módulo 3: Funcionalidades Avançadas | 📌     | 0%        |
| Módulo 4: Micro Frontends           | ⏳     | 0%        |
| Módulo 5: Otimização                | ⏳     | 0%        |
| Módulo 6: Preparação Futura         | ⏳     | 0%        |

---

## 📍 Estado Atual do Projeto

### Última Sessão: 14/02/2026

**Módulo concluído:** Módulo 2 - Clean Architecture ✅

#### ✅ O que foi concluído:

**2.1 - Teoria: Clean Architecture**

- Conceitos de Clean Architecture explicados
- Camadas e responsabilidades (Domain → Use Cases → Data → Presentation)
- Dependency Inversion Principle
- Independência de frameworks

**2.2 - Domain Layer**

- ✅ Entity `ChatCard` criada em `core/entities/chat-card.entity.ts`

  ```typescript
  export interface ChatCard {
    id: number;
    message: string;
  }
  ```

- ✅ Interface `ChatRepository` criada em `core/repositories/chat.repository.ts`

  ```typescript
  export interface ChatRepository {
    save(cards: ChatCard[]): void;
    load(): ChatCard[];
    clear(): void;
  }
  ```

- ✅ Implementação `ChatRepositoryImpl` criada em `data/repositories/chat-repository.impl.ts`
  ```typescript
  export class ChatRepositoryImpl implements ChatRepository {
    save(cards: ChatCard[]): void {
      /* localStorage */
    }
    load(): ChatCard[] {
      /* localStorage */
    }
    clear(): void {
      /* localStorage */
    }
  }
  ```

**2.3 - Use Cases: Teoria**

- ✅ Conceitos de Use Cases explicados
- ✅ Características de funções puras
- ✅ Dependency Injection (DI) explicado
- ✅ Estrutura de um Use Case

**2.3 - Use Cases: Implementação**

- ✅ `AddMessageUseCase` implementado em `core/usecases/add-message.usecase.ts`
  - Usa `@Injectable({ providedIn: 'root' })`
  - Recebe `ChatRepository` via DI com `@Inject('ChatRepository')`
  - Método `execute(message, currentCards, nextId)` implementado
  - Valida mensagem vazia
  - Aplica regra MAX_CARDS = 5
  - Persiste via `chatRepository.save()`
  - Retorna novo array imutável

- ✅ `LoadCardsUseCase` implementado em `core/usecases/load-cards.usecase.ts`
  - Usa `@Injectable({ providedIn: 'root' }}`
  - Recebe `ChatRepository` via DI com `@Inject('ChatRepository')`
  - Método `execute()` sem parâmetros
  - Delega para `chatRepository.load()`
  - Retorna array de ChatCard

- ✅ `ToggleCardSizeUseCase` implementado em `core/usecases/toggle-card-size.usecase.ts`
  - Usa `@Injectable({ providedIn: 'root' }}`
  - **Não precisa de dependências** (função pura)
  - Método `execute(currentState: boolean): boolean`
  - Retorna `!currentState` (inverte o boolean)
  - Exemplo de Use Case sem repositório

**2.4 - Data Layer: COMPLETO**

- ✅ `ChatRepositoryImpl` agora é `@Injectable({ providedIn: 'root' })`
- ✅ Provider configurado em `app.config.ts`:
  ```typescript
  { provide: 'ChatRepository', useClass: ChatRepositoryImpl }
  ```
- ✅ Dependency Injection totalmente funcional

**2.5 - Presentation Layer: ChatFacade**

- ✅ `ChatFacade` implementado em `ui/chat/chat.facade.ts`
  - Gerencia 3 Signals:
    - `_cards` - Lista de cards
    - `_currentMessage` - Mensagem sendo digitada
    - `_isChatExpanded` - Estado expandido/colapsado
  - Expõe Signals como readonly via `asReadonly()`
  - Injeta os 3 Use Cases via DI
  - 4 métodos públicos:
    - `loadCards()` - Carrega cards do localStorage
    - `addMessage(message)` - Adiciona nova mensagem
    - `updateCurrentMessage(message)` - Atualiza input
    - `toggleChatSize()` - Alterna tamanho do chat
  - Orquestra Use Cases corretamente
  - Gerencia `nextCardId` internamente

**2.5 - Presentation Layer: AppComponent Refatorado (14/02/2026)**

- ✅ `AppComponent` refatorado em `app.component.ts`
  - Implementa interface `OnInit` para lifecycle hook
  - Injeta `ChatFacade` via constructor com DI
  - Removidos todos os Signals locais (delegados ao Facade)
  - Removidos `nextCardId` e `MAX_CARDS` (gerenciados pelo Facade)
  - 3 getters criados para expor Signals readonly do Facade:
    - `get cards()` - Expõe cards do Facade
    - `get currentMessage()` - Expõe mensagem atual
    - `get isChatExpanded()` - Expõe estado expandido
  - Método `ngOnInit()` carrega cards do localStorage
  - Métodos delegam 100% para o Facade:
    - `onMessageInput()` → `chatFacade.updateCurrentMessage()`
    - `addMessage()` → `chatFacade.addMessage()`
    - `toggleChat()` → `chatFacade.toggleChatSize()`
  - Reduzido de ~56 para ~40 linhas
  - Componente **burro** (dumb component) - sem lógica de negócio
  - Separation of Concerns totalmente aplicado

#### 📌 Próximos Passos - Módulo 3: Funcionalidades Avançadas do Chat

**Objetivo:** Componentizar o chat e implementar features avançadas

1. **Criar componente ChatCard** (3.1)
   - Separar card em componente próprio
   - Receber dados via `@Input()`
   - Emitir eventos via `@Output()`
   - Aplicar Signals no componente

2. **Sistema de múltiplas mensagens por card** (3.1)
   - Alterar `ChatCard` entity para ter array de mensagens
   - Limite de 5 mensagens por card
   - Scroll automático quando passar de 5
   - Criar novo card ao atingir limite

3. **Expandir/Diminuir individual por card** (3.2)
   - Adicionar estado `expanded` em cada card
   - Botão toggle no header de cada card
   - Animações CSS/SCSS
   - Persistir estado no localStorage

4. **Layout responsivo e estilização** (3.3)
   - Títulos customizáveis nos cards
   - Grid responsivo (desktop/mobile)
   - Variáveis SCSS para temas
   - Mixins para reúso

#### 🗂️ Estrutura Atual de Arquivos

```
chat-fme/
└── src/app/
    ├── core/
    │   ├── entities/
    │   │   └── chat-card.entity.ts ✅
    │   ├── repositories/
    │   │   └── chat.repository.ts ✅
    │   └── usecases/
    │       ├── add-message.usecase.ts ✅
    │       ├── load-cards.usecase.ts ✅
    │       └── toggle-card-size.usecase.ts ✅
    ├── data/
    │   └── repositories/
    │       └── chat-repository.impl.ts ✅
    ├── ui/
    │   └── chat/
    │       ├── chat.component.ts (vazio)
    │       └── chat.facade.ts ✅
    ├── app.component.ts ✅ (refatorado)
    ├── app.component.html ✅
    ├── app.component.scss ✅
    └── app.config.ts ✅
```

#### ⚠️ Pontos de Atenção

1. **Use Cases usam `@Inject('ChatRepository')`**
   - Injeção via string token configurada no `app.config.ts`
   - Provider: `{ provide: 'ChatRepository', useClass: ChatRepositoryImpl }`
   - Sistema de DI totalmente funcional ✅

2. **AppComponent refatorado ✅**
   - Implementa `OnInit` interface
   - Injeta ChatFacade via DI
   - Toda lógica delegada ao Facade
   - Reduzido para ~40 linhas
   - Componente burro (dumb component)

3. **ChatFacade gerencia todo o estado**
   - 3 Signals encapsulados com readonly
   - Orquestra 3 Use Cases
   - API pública simples com 4 métodos
   - Pronto para ser usado pelo AppComponent

#### 📚 Conceitos Aprendidos

- ✅ Clean Architecture: separação em camadas
- ✅ Domain Layer: Entities + Interfaces de Repositories
- ✅ Use Cases: funções puras com uma responsabilidade
- ✅ Dependency Injection: inversão de dependências com string tokens
- ✅ Repository Pattern: abstração de persistência
- ✅ Imutabilidade: retornar novos arrays ao invés de mutar
- ✅ Facade Pattern: simplificar interface complexa
- ✅ Signals readonly: encapsulamento de estado reativo
- ✅ Separation of Concerns: camadas desacopladas
- ✅ Provider configuration: `provide` + `useClass`
- ✅ Lifecycle Hooks: `ngOnInit()` para inicialização
- ✅ OnInit interface: contrato para lifecycle hooks
- ✅ Getters: expor propriedades computadas
- ✅ Dumb Components: componentes sem lógica de negócio
- ✅ Smart Components: componentes com orquestração (Facade)

#### 🎯 Meta do Módulo 2

**Status:** 100% CONCLUÍDO 🎉🎉🎉

**Sessão 12/02/2026:**

- ✅ 3 Use Cases completos (Add, Load, Toggle)
- ✅ DI configurado e funcional
- ✅ ChatFacade implementado
- ✅ Repository com @Injectable

**Sessão 14/02/2026:**

- ✅ AppComponent refatorado (~40 linhas)
- ✅ OnInit lifecycle hook implementado
- ✅ Getters para expor Signals do Facade
- ✅ Separation of Concerns aplicado
- ✅ Aplicação testada end-to-end
- ✅ Persistência em localStorage funcionando
- ✅ Toggle de tamanho funcionando
- ✅ Validações corretas

**Resultado:**

- ✅ Clean Architecture 100% implementada
- ✅ Todas as camadas desacopladas
- ✅ Código testável e manutenível
- ✅ Pronto para o Módulo 3!

---

## 💡 Notas e Observações

### Decisões Técnicas

- **Standalone Components:** Padrão moderno do Angular, sem NgModules
- **Signals:** Sistema de reatividade mais performático e simples que RxJS para este caso
- **SCSS:** Mais poder que CSS puro sem adicionar frameworks pesados
- **LocalStorage:** Persistência simples para início, fácil migrar para backend depois

### Pontos de Atenção

- ⚠️ Manter separação clara entre camadas
- ⚠️ Não misturar lógica de negócio com componentes
- ⚠️ Preparar código para ser facilmente testável
- ⚠️ Pensar em escalabilidade desde o início

### Dúvidas Frequentes (FAQ)

> **Seção será preenchida conforme surgirem dúvidas durante o curso**

---

## 🔄 Changelog

### [1.3.0] - 2026-02-14

- 🎉 **MÓDULO 2 CONCLUÍDO (100%)** - Clean Architecture totalmente implementada
- ✅ Refatorado `AppComponent` com padrão Dumb Component
  - Implementado `OnInit` interface
  - Criados getters para expor Signals readonly
  - Toda lógica delegada ao ChatFacade
  - Reduzido de ~56 para ~40 linhas
- ✅ Testada aplicação end-to-end com sucesso
  - Adicionar mensagens ✅
  - Persistência em localStorage ✅
  - Carregamento ao recarregar página ✅
  - Toggle expandir/minimizar ✅
  - Validação de input vazio ✅
  - Limite de 5 cards ✅
- 📚 Novos conceitos aprendidos:
  - Lifecycle Hooks (`ngOnInit`)
  - OnInit interface
  - Getters e Setters em TypeScript
  - Dumb vs Smart Components
  - Separation of Concerns na prática
- 📝 Atualizado status do Módulo 2 para 100%
- 🎯 Preparado roadmap para Módulo 3 (Funcionalidades Avançadas)

### [1.2.0] - 2026-02-12

- ✅ Concluído Módulo 2.3 - Use Cases (100%)
  - Implementado `LoadCardsUseCase`
  - Implementado `ToggleCardSizeUseCase`
- ✅ Concluído Módulo 2.4 - Data Layer (100%)
  - Adicionado `@Injectable` no ChatRepositoryImpl
  - Configurado provider no app.config.ts
- ✅ Concluído Módulo 2.5 - ChatFacade (100%)
  - Criado ChatFacade completo com 4 métodos
  - Gerenciamento de estado com 3 Signals readonly
  - Orquestração de 3 Use Cases
- 📝 Atualizado status do Módulo 2 para 80% de progresso
- 📌 Falta apenas refatorar AppComponent para 100%
- 📚 Adicionados novos conceitos aprendidos (Facade, Signals readonly)

### [1.1.0] - 2026-02-09

- ✅ Concluído Módulo 2.1 - Teoria Clean Architecture
- ✅ Concluído Módulo 2.2 - Domain Layer (entities + repositories)
- ✅ Concluído Módulo 2.3.1 - Teoria de Use Cases
- ✅ Implementado `AddMessageUseCase` com Dependency Injection
- 📝 Atualizado status do Módulo 2 para 40% de progresso
- 📝 Adicionada seção "Estado Atual do Projeto" com detalhes completos
- 📌 Documentados próximos passos para continuação

### [1.0.0] - 2026-02-08

- ✨ Criação inicial do documento
- 📋 Definição de escopo completo do curso
- 🎯 Alinhamento de objetivos e metodologia
- 🏗️ Estruturação de módulos e arquitetura

---

## 📞 Como Usar Este Documento em Novos Chats

Ao iniciar uma nova conversa sobre este curso, compartilhe as seguintes informações:

```
Estou seguindo o curso de Chat MFe com Angular 18.
Contexto completo em: copilot.md

Módulo atual: 2.5 - Presentation Layer + Facade
Progresso: 80% do Módulo 2 concluído
Última implementação: ChatFacade
Próximo: Refatorar AppComponent

Dúvida/Solicitação: [sua pergunta]
```

### 🔖 Quick Reference - Estado Atual

**Arquivos já implementados:**

- ✅ `core/entities/chat-card.entity.ts`
- ✅ `core/repositories/chat.repository.ts`
- ✅ `core/usecases/add-message.usecase.ts`
- ✅ `core/usecases/load-cards.usecase.ts`
- ✅ `core/usecases/toggle-card-size.usecase.ts`
- ✅ `data/repositories/chat-repository.impl.ts` (com @Injectable)
- ✅ `app.config.ts` (DI configurado)
- ✅ `ui/chat/chat.facade.ts`
- ✅ `app.component.ts` (refatorado - dumb component)
- ✅ `app.component.html` (template completo)
- ✅ `app.component.scss` (estilização)

**Módulo 2:** ✅ 100% CONCLUÍDO

**Próximo módulo:** Módulo 3 - Funcionalidades Avançadas do Chat

**Próximas tarefas:**

- Componentizar chat (criar ChatCard component)
- Sistema de múltiplas mensagens por card
- Toggle individual por card
- Layout responsivo avançado

---

**Bons estudos! 🚀**
