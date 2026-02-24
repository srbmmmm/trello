import { useDrop } from "react-dnd";
import { List } from "@/types/kanban";
import { useBoard } from "@/context/BoardContext";
import { CardItem } from "@/components/CardItem";
import styles from "./style.module.scss";

interface CardsContainerProps {
  listId: string;
  cards: List["cards"];
  onCardClick: (cardId: string) => void;
}

export function CardsContainer({
  listId,
  cards,
  onCardClick,
}: CardsContainerProps) {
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
