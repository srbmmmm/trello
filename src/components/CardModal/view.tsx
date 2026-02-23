import { useState } from "react";
import { Card } from "@/types/kanban";
import { useBoard } from "@/context/BoardContext";
import styles from "./style.module.scss";

interface ModalProps {
  card: Card;
  listId: string;
  onClose: () => void;
}

export function CardModal({ card, listId, onClose }: ModalProps) {
  const { addComment } = useBoard();
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    addComment(listId, card.id, text);
    setText("");
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>
          ×
        </button>

        <div className={styles.header}>
          <h2>{card.title}</h2>
          <span>in list (ID: {listId})</span>
        </div>

        <div className={styles.commentSection}>
          <h3>Comments</h3>

          <div className={styles.inputArea}>
            <textarea
              placeholder="Write a comment..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button onClick={handleSend}>Save</button>
          </div>

          {card.comments.map((c) => (
            <div key={c.id} className={styles.comment}>
              <div>{c.text}</div>
              <span className={styles.time}>
                {new Date(c.createdAt).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
