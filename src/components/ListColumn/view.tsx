import { List } from "@/types/kanban";
import styles from "./style.module.scss";
import { ListHeader } from "./ListHeader";
import { CardsContainer } from "./CardsContainer";
import { AddCardForm } from "./AddCardForm";

interface ListColumnProps {
  list: List;
  onCardClick: (cardId: string) => void;
}

export function ListColumn({ list, onCardClick }: ListColumnProps) {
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
