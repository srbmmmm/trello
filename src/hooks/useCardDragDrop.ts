// hooks/useCardDragDrop.ts
import { useRef } from "react";
import { useDrag, useDrop } from "react-dnd";
import { useBoard } from "@/context/BoardContext";

interface DragItem {
  type: string;
  id: string;
  listId: string;
  index: number;
}

export function useCardDragDrop(cardId: string, listId: string, index: number) {
  const { moveCard } = useBoard();
  const ref = useRef<HTMLDivElement>(null);

  const [{ isDragging }, drag] = useDrag({
    type: "CARD",
    item: { type: "CARD", id: cardId, listId, index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop<DragItem>({
    accept: "CARD",
    hover(item, monitor) {
      if (!ref.current) return;

      const dragIndex = item.index;
      const hoverIndex = index;
      const sourceListId = item.listId;
      const targetListId = listId;

      if (dragIndex === hoverIndex && sourceListId === targetListId) return;

      const hoverBoundingRect = ref.current.getBoundingClientRect();
      const hoverMiddleY =
        (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset = monitor.getClientOffset();
      if (!clientOffset) return;
      const hoverClientY = clientOffset.y - hoverBoundingRect.top;

      if (sourceListId === targetListId) {
        if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) return;
        if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) return;
      }

      moveCard(sourceListId, targetListId, dragIndex, hoverIndex);
      item.index = hoverIndex;
      item.listId = targetListId;
    },
  });

  drag(drop(ref));
  return { ref, isDragging };
}
