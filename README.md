## Architecture

### Project Overview

This is a Trello-like Kanban board built with **Next.js**, **TypeScript**, and **React**. It allows users to create lists, add cards, add comments to cards, and drag-and-drop cards between lists. Data persists in the browser's `localStorage`.

### Folder Structure

- **src/**
  - **app/**
    - favicon.ico
    - globals.scss
    - layout.tsx
    - page.tsx
  - **components/**
    - **Board/**
      - index.ts
      - style.module.scss
      - view.tsx
    - **CardItem/**
      - index.ts
      - style.module.scss
      - view.tsx
    - **CardModal/**
      - index.ts
      - style.module.scss
      - view.tsx
    - **ListColumn/**
      - AddCardForm.tsx
      - CardsContainer.tsx
      - index.ts
      - ListHeader.tsx
      - ListMenu.tsx
      - style.module.scss
      - view.tsx
  - **context/**
    - BoardContext.tsx
  - **data/**
    - initialBoard.ts
  - **hooks/**
    - useAddCard.ts
    - useAddList.ts
    - useBoardTitle.ts
    - useCardDragDrop.ts
    - useListMenu.ts
  - **styles/**
    - \_variables.scss
  - **types/**
    - kanban.ts

### State Management

The global state is managed by `BoardContext`. It holds the entire board data (`BoardData`) and board title. It provides action functions to modify lists, cards, and comments. All state updates trigger re-renders and automatically save to `localStorage`.

**Key actions:**

- `addList`, `updateListTitle`, `deleteList`, `clearListCards`
- `addCard`, `deleteCard`
- `addComment`
- `moveCard` (reorder cards within or across lists)

### Custom Hooks

Custom hooks encapsulate reusable logic, making components cleaner and easier to test.

| Hook              | Purpose                                                            |
| ----------------- | ------------------------------------------------------------------ |
| `useBoardTitle`   | Manages editing state of the board title (inline edit)             |
| `useAddList`      | Handles the form for adding a new list (open/close, input, submit) |
| `useAddCard`      | Handles the form for adding a new card inside a list               |
| `useListMenu`     | Manages the popup menu of a list (open/close, view switching)      |
| `useCardDragDrop` | Encapsulates drag-and-drop logic for cards (uses `react-dnd`)      |

### Component Hierarchy

- **Board** (DndProvider)
  - **BoardTitle** (uses `useBoardTitle`)
  - **ListColumn** (multiple)
    - **ListHeader** (uses `useListMenu`)
      - **ListMenu** (popup)
    - **CardsContainer** (droppable for empty lists)
      - **CardItem** (uses `useCardDragDrop`)
    - **AddCardForm** (uses `useAddCard`)
  - **CardModal** (modal overlay)

text
All components are functional and use `useBoard` context to read/write data.

### Drag & Drop

- Implemented with `react-dnd` and `HTML5Backend`.
- **Cards** are draggable; the drag source is `CardItem`.
- **Drop targets**:
  - `CardsContainer` inside each list (for reordering within the same list)
  - The empty list container (to move a card into an empty list)
  - `CardItem` itself acts as a drop target for reordering (via `useCardDragDrop` hover logic)
- The `moveCard` action updates the board state immutably.

### Styling

- **SCSS Modules** (`*.module.scss`) for component-scoped styles.
- Global variables and mixins defined in `src/styles/_variables.scss` and imported in components where needed.
- Responsive design with media queries (mobile, tablet) for lists, modals, and scrollbars.
- Custom scrollbars for horizontal scrolling on the board canvas.

### Persistence

- Data is stored in `localStorage` under keys `kanban-board-v1` and `kanban-board-title-v1`.
- On first load (no saved data), initial data from `data/initialBoard.ts` is used.
- Errors during localStorage operations are caught and logged; user is alerted.

### Error Handling

- Input validation prevents empty titles.
- Index bounds checking in `moveCard`.
- Try/catch around localStorage reads/writes.
- An optional `ErrorBoundary` can be added to catch render errors.
