import { Card } from "@/types/kanban";
import styles from "./style.module.scss";
import { useBoard } from "@/context/BoardContext";

interface CardItemProps {
  card: Card;
  listId: string;
  onClick: () => void;
}

export function CardItem({ card, listId, onClick }: CardItemProps) {
  const { deleteCard } = useBoard();

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent opening modal
    if (confirm("Delete this card?")) {
      deleteCard(listId, card.id);
    }
  };

  return (
    <div className={styles.card} onClick={onClick}>
      <p className={styles.title}>{card.title}</p>
      {card.comments.length > 0 && (
        <div className={styles.meta}>💬 {card.comments.length} comments</div>
      )}
      <button className={styles.deleteBtn} onClick={handleDelete}>
        &times;
      </button>
    </div>
  );
}
