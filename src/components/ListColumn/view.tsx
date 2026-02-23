import { useState, KeyboardEvent } from "react";
import { useDrop } from "react-dnd";
import { List } from "@/types/kanban";
import styles from "./style.module.scss";
import { CardItem } from "@/components/CardItem";
import { useBoard } from "@/context/BoardContext";

interface ListProps {
  list: List;
  onCardClick: (cardId: string) => void;
}

type MenuView = "main" | "delete_list" | "delete_cards";

export function ListColumn({ list, onCardClick }: ListProps) {
  const { addCard, deleteList, updateListTitle, clearListCards, moveCard } =
    useBoard();

  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState("");
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [listTitle, setListTitle] = useState(list.title);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuView, setMenuView] = useState<MenuView>("main");

  // --- React DnD: Drop target for empty lists ---
  const [, drop] = useDrop({
    accept: "CARD",
    hover(item: { id: string; listId: string; index: number }) {
      // If dropping into a completely empty list
      if (item.listId !== list.id && list.cards.length === 0) {
        moveCard(item.listId, list.id, item.index, 0);
        item.listId = list.id;
        item.index = 0;
      }
    },
  });

  const handleAddCard = () => {
    if (!newCardTitle.trim()) return;
    addCard(list.id, newCardTitle.trim());
    setNewCardTitle("");
    setIsAddingCard(false);
  };

  const handleAddCardKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleAddCard();
    if (e.key === "Escape") setIsAddingCard(false);
  };

  const handleTitleBlur = () => {
    setIsEditingTitle(false);
    const trimmedTitle = listTitle.trim();
    if (trimmedTitle && trimmedTitle !== list.title) {
      updateListTitle(list.id, trimmedTitle);
    } else {
      setListTitle(list.title);
    }
  };

  const handleTitleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleTitleBlur();
    if (e.key === "Escape") {
      setIsEditingTitle(false);
      setListTitle(list.title);
    }
  };

  const toggleMenu = () => {
    if (!isMenuOpen) setMenuView("main");
    setIsMenuOpen(!isMenuOpen);
  };

  const executeMenuAction = () => {
    if (menuView === "delete_list") deleteList(list.id);
    if (menuView === "delete_cards") clearListCards(list.id);
    setIsMenuOpen(false);
  };

  const renderMenuTitle = () => {
    switch (menuView) {
      case "delete_list":
        return "Delete List";
      case "delete_cards":
        return "Delete All Cards";
      default:
        return "List Actions";
    }
  };

  const renderMenuContent = () => {
    if (menuView === "main") {
      return (
        <div className={styles.menuList}>
          <button type="button" onClick={() => setMenuView("delete_list")}>
            Delete List
          </button>
          <button type="button" onClick={() => setMenuView("delete_cards")}>
            Delete All Cards
          </button>
        </div>
      );
    }

    const isDeleteList = menuView === "delete_list";
    const warningText = isDeleteList
      ? "All actions will be removed from the activity feed and you won’t be able to re-open the list. There is no undo."
      : "This will remove all the cards in this list from the board.";

    return (
      <div className={`${styles.menuContent} ${styles.warningContent}`}>
        <p>{warningText}</p>
        <button
          type="button"
          className={styles.dangerBtn}
          onClick={executeMenuAction}
        >
          {isDeleteList ? "Delete list" : "Delete all"}
        </button>
      </div>
    );
  };

  return (
    <div className={styles.listWrapper}>
      <div className={styles.list}>
        <div className={styles.header}>
          {isEditingTitle ? (
            <input
              autoFocus
              value={listTitle}
              onChange={(e) => setListTitle(e.target.value)}
              onBlur={handleTitleBlur}
              onKeyDown={handleTitleKeyDown}
            />
          ) : (
            <h3 onClick={() => setIsEditingTitle(true)}>{list.title}</h3>
          )}

          <button type="button" className={styles.menuBtn} onClick={toggleMenu}>
            •••
          </button>
        </div>

        {isMenuOpen && (
          <>
            <div
              className={styles.overlay}
              onClick={() => setIsMenuOpen(false)}
            />
            <div className={styles.menuPopup}>
              <div className={styles.menuHeader}>
                {menuView !== "main" ? (
                  <button type="button" onClick={() => setMenuView("main")}>
                    &lt;
                  </button>
                ) : (
                  <div />
                )}
                <span className={styles.headerTitle}>{renderMenuTitle()}</span>
                <button type="button" onClick={() => setIsMenuOpen(false)}>
                  ✖
                </button>
              </div>
              {renderMenuContent()}
            </div>
          </>
        )}

        {/* --- CARDS CONTAINER (Droppable for empty lists) --- */}
        <div ref={drop} className={styles.cardsContainer}>
          {list.cards.map((card, index) => (
            <CardItem
              key={card.id}
              card={card}
              listId={list.id}
              index={index} // Passed strictly for react-dnd sorting
              onClick={() => onCardClick(card.id)}
            />
          ))}
        </div>

        {isAddingCard ? (
          <div className={styles.addArea}>
            <input
              autoFocus
              placeholder="Enter a title..."
              value={newCardTitle}
              onChange={(e) => setNewCardTitle(e.target.value)}
              onKeyDown={handleAddCardKeyDown}
            />
            <div className={styles.actions}>
              <button
                type="button"
                className={styles.addBtn}
                onClick={handleAddCard}
              >
                Add Card
              </button>
              <button
                type="button"
                className={styles.cancelBtn}
                onClick={() => setIsAddingCard(false)}
              >
                ×
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className={styles.openAddBtn}
            onClick={() => setIsAddingCard(true)}
          >
            + Add another card
          </button>
        )}
      </div>
    </div>
  );
}
