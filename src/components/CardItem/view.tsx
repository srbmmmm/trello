import { useRef } from "react";
import { useDrag, useDrop } from "react-dnd";
import { Card } from "@/types/kanban";
import styles from "./style.module.scss";
import { useBoard } from "@/context/BoardContext";
import { useCardDragDrop } from "@/hooks/useCardDragDrop";

interface CardItemProps {
  card: Card;
  listId: string;
  index: number; // NEW
  onClick: () => void;
}

interface DragItem {
  type: string;
  id: string;
  listId: string;
  index: number;
}

const ITEM_TYPE = "CARD";

export function CardItem({ card, listId, index, onClick }: CardItemProps) {
  const { deleteCard } = useBoard();
  const { ref, isDragging } = useCardDragDrop(card.id, listId, index);
  
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Delete this card?")) deleteCard(listId, card.id);
  };

  return (
    <div
      ref={ref}
      className={styles.card}
      onClick={onClick}
      style={{
        opacity: isDragging ? 0.3 : 1,
        cursor: isDragging ? "grabbing" : "grab",
      }}
    >
      <p className={styles.title}>{card.title}</p>

      <div className={styles.footer}>
        <button className={styles.commentBtn}>
          Comments ({card.comments.length})
        </button>
      </div>

      <button className={styles.deleteBtn} onClick={handleDelete}>
        &times;
      </button>
    </div>
  );
}
