import { useState } from "react";
import { useDrop } from "react-dnd";
import { List } from "@/types/kanban";
import styles from "./style.module.scss";
import { CardItem } from "@/components/CardItem";
import { useBoard } from "@/context/BoardContext";
import { useListMenu } from "@/hooks/useListMenu";
import { useAddCard } from "@/hooks/useAddCard";

// --- Subcomponents ---

function ListHeader({ list }: { list: List }) {
  const { updateListTitle } = useBoard();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(list.title);
  const { isOpen, view, openMenu, closeMenu, goToView } = useListMenu();

  const handleTitleBlur = () => {
    setIsEditing(false);
    if (title.trim() && title !== list.title) {
      updateListTitle(list.id, title.trim());
    } else {
      setTitle(list.title);
    }
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleTitleBlur();
    if (e.key === "Escape") {
      setIsEditing(false);
      setTitle(list.title);
    }
  };

  return (
    <div className={styles.header}>
      {isEditing ? (
        <input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={handleTitleBlur}
          onKeyDown={handleTitleKeyDown}
        />
      ) : (
        <h3 onClick={() => setIsEditing(true)}>{list.title}</h3>
      )}

      <button type="button" className={styles.menuBtn} onClick={openMenu}>
        •••
      </button>

      {isOpen && (
        <>
          <div className={styles.overlay} onClick={closeMenu} />
          <ListMenu
            view={view}
            onClose={closeMenu}
            onNavigate={goToView}
            listId={list.id}
          />
        </>
      )}
    </div>
  );
}

function ListMenu({
  view,
  onClose,
  onNavigate,
  listId,
}: {
  view: "main" | "delete_list" | "delete_cards";
  onClose: () => void;
  onNavigate: (view: "main" | "delete_list" | "delete_cards") => void;
  listId: string;
}) {
  const { deleteList, clearListCards } = useBoard();

  const handleDeleteList = () => {
    deleteList(listId);
    onClose();
  };

  const handleDeleteCards = () => {
    clearListCards(listId);
    onClose();
  };

  const renderContent = () => {
    if (view === "main") {
      return (
        <div className={styles.menuList}>
          <button type="button" onClick={() => onNavigate("delete_list")}>
            Delete List
          </button>
          <button type="button" onClick={() => onNavigate("delete_cards")}>
            Delete All Cards
          </button>
        </div>
      );
    }

    const isDeleteList = view === "delete_list";
    const warningText = isDeleteList
      ? "All actions will be removed from the activity feed and you won’t be able to re-open the list. There is no undo."
      : "This will remove all the cards in this list from the board.";

    return (
      <div className={`${styles.menuContent} ${styles.warningContent}`}>
        <p>{warningText}</p>
        <button
          type="button"
          className={styles.dangerBtn}
          onClick={isDeleteList ? handleDeleteList : handleDeleteCards}
        >
          {isDeleteList ? "Delete list" : "Delete all"}
        </button>
      </div>
    );
  };

  return (
    <div className={styles.menuPopup}>
      <div className={styles.menuHeader}>
        {view !== "main" ? (
          <button type="button" onClick={() => onNavigate("main")}>
            &lt;
          </button>
        ) : (
          <div />
        )}
        <span className={styles.headerTitle}>
          {view === "main"
            ? "List Actions"
            : view === "delete_list"
              ? "Delete List"
              : "Delete All Cards"}
        </span>
        <button type="button" onClick={onClose}>
          ✖
        </button>
      </div>
      {renderContent()}
    </div>
  );
}

function CardsContainer({
  listId,
  cards,
  onCardClick,
}: {
  listId: string;
  cards: List["cards"];
  onCardClick: (cardId: string) => void;
}) {
  const { moveCard } = useBoard();

  const [, drop] = useDrop({
    accept: "CARD",
    hover(item: { listId: string; index: number }) {
      if (item.listId !== listId && cards.length === 0) {
        moveCard(item.listId, listId, item.index, 0);
        item.listId = listId;
        item.index = 0;
      }
    },
  });

  return (
    <div ref={drop} className={styles.cardsContainer}>
      {cards.map((card, index) => (
        <CardItem
          key={card.id}
          card={card}
          listId={listId}
          index={index}
          onClick={() => onCardClick(card.id)}
        />
      ))}
    </div>
  );
}

function AddCardForm({ listId }: { listId: string }) {
  const {
    isAdding,
    title,
    setTitle,
    startAdding,
    cancelAdding,
    submitCard,
    handleKeyDown,
  } = useAddCard(listId);

  if (!isAdding) {
    return (
      <button type="button" className={styles.openAddBtn} onClick={startAdding}>
        + Add another card
      </button>
    );
  }

  return (
    <div className={styles.addArea}>
      <input
        autoFocus
        placeholder="Enter a title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <div className={styles.actions}>
        <button type="button" className={styles.addBtn} onClick={submitCard}>
          Add Card
        </button>
        <button
          type="button"
          className={styles.cancelBtn}
          onClick={cancelAdding}
        >
          ×
        </button>
      </div>
    </div>
  );
}

// --- Main Component ---

export function ListColumn({
  list,
  onCardClick,
}: {
  list: List;
  onCardClick: (cardId: string) => void;
}) {
  return (
    <div className={styles.listWrapper}>
      <div className={styles.list}>
        <ListHeader list={list} />
        <CardsContainer
          listId={list.id}
          cards={list.cards}
          onCardClick={onCardClick}
        />
        <AddCardForm listId={list.id} />
      </div>
    </div>
  );
}
