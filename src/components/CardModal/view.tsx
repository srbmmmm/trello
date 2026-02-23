import { useState, useRef, useEffect } from "react";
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
  const commentsEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom of comments when modal opens or comment added
  useEffect(() => {
    if (commentsEndRef.current) {
      commentsEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [card.comments.length]);

  const handleSend = () => {
    if (!text.trim()) return;
    addComment(listId, card.id, text);
    setText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Submit on Ctrl+Enter
    if (e.key === "Enter" && e.ctrlKey) {
      handleSend();
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <h3>Comments for &quot;{card.title}&quot;</h3>
          <button className={styles.closeBtn} onClick={onClose}>
            ×
          </button>
        </div>

        {/* Comment List */}
        <div className={styles.commentsList}>
          {card.comments.length === 0 && (
            <div className={styles.noComments}>No comments yet.</div>
          )}

          {card.comments.map((c) => (
            <div key={c.id} className={styles.commentItem}>
              <span className={styles.meta}>
                You · {new Date(c.createdAt).toLocaleString()}
              </span>
              <p className={styles.text}>{c.text}</p>
            </div>
          ))}
          {/* Invisible element to scroll to */}
          <div ref={commentsEndRef} />
        </div>

        {/* Input Footer */}
        <div className={styles.inputSection}>
          <textarea
            placeholder="Write a comment..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <div className={styles.actions}>
            <button onClick={handleSend} disabled={!text.trim()}>
              Add Comment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
