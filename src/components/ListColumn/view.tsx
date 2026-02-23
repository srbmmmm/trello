import { useState } from "react";
import { List } from "@/types/kanban";
import styles from "./style.module.scss";
import { CardItem } from "@/components/CardItem";
import { useBoard } from "@/context/BoardContext";

interface ListProps {
  list: List;
  onCardClick: (cardId: string) => void;
}

export function ListColumn({ list, onCardClick }: ListProps) {
  const { addCard, deleteList } = useBoard();
  const [isAdding, setIsAdding] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState("");

  const handleAddCard = () => {
    if (!newCardTitle.trim()) return;
    addCard(list.id, newCardTitle);
    setNewCardTitle("");
    setIsAdding(false);
  };

  return (
    <div className={styles.list}>
      <div className={styles.header}>
        <span>{list.title}</span>
        <button onClick={() => deleteList(list.id)}>•••</button>
      </div>

      <div className={styles.cardsContainer}>
        {list.cards.map((card) => (
          <CardItem
            key={card.id}
            card={card}
            listId={list.id}
            onClick={() => onCardClick(card.id)}
          />
        ))}
      </div>

      {isAdding ? (
        <div className={styles.addArea}>
          <input
            autoFocus
            placeholder="Enter a title..."
            value={newCardTitle}
            onChange={(e) => setNewCardTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddCard()}
          />
          <div className={styles.actions}>
            <button className={styles.addBtn} onClick={handleAddCard}>
              Add Card
            </button>
            <button
              className={styles.cancelBtn}
              onClick={() => setIsAdding(false)}
            >
              ×
            </button>
          </div>
        </div>
      ) : (
        <button className={styles.openAddBtn} onClick={() => setIsAdding(true)}>
          + Add another card
        </button>
      )}
    </div>
  );
}
