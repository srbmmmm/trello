import { useRef } from "react";
import { useDrag, useDrop } from "react-dnd";
import { Card } from "@/types/kanban";
import styles from "./style.module.scss";
import { useBoard } from "@/context/BoardContext";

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
  const { deleteCard, moveCard } = useBoard();
  const ref = useRef<HTMLDivElement>(null);

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Delete this card?")) deleteCard(listId, card.id);
  };

  // --- React DnD: Drop (to detect dragging over this card to reorder) ---
  const [, drop] = useDrop<DragItem>({
    accept: ITEM_TYPE,
    hover(item, monitor) {
      if (!ref.current) return;
      const dragIndex = item.index;
      const hoverIndex = index;
      const sourceListId = item.listId;
      const targetListId = listId;

      // Don't replace items with themselves
      if (dragIndex === hoverIndex && sourceListId === targetListId) return;

      // Determine rectangle on screen to calculate smooth hover swapping
      const hoverBoundingRect = ref.current?.getBoundingClientRect();
      const hoverMiddleY =
        (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset = monitor.getClientOffset();
      if (!clientOffset) return;
      const hoverClientY = clientOffset.y - hoverBoundingRect.top;

      // Only perform the move when the mouse has crossed half of the item's height
      if (sourceListId === targetListId) {
        if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) return;
        if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) return;
      }

      moveCard(sourceListId, targetListId, dragIndex, hoverIndex);

      // Mutate the item to avoid rapid thrashing / flickering
      item.index = hoverIndex;
      item.listId = targetListId;
    },
  });

  // --- React DnD: Drag ---
  const [{ isDragging }, drag] = useDrag({
    type: ITEM_TYPE,
    item: { type: ITEM_TYPE, id: card.id, listId, index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  // Attach both drag and drop refs to the same div
  drag(drop(ref));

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
