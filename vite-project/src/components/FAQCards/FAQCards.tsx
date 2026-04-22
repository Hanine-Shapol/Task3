import styles from "./FAQCard.module.css";
import { FiPlus } from "react-icons/fi";
import { FaMinus } from "react-icons/fa6"
interface Props {
  id: number;
  question: string;
  answer: string;
  isOpen: boolean;
  toggleCard: (id: number) => void;
}

const FAQCards = ({ id, question, answer, isOpen, toggleCard }: Props) => {
  return (
    <div className={`${styles.card} ${isOpen ? styles.open : ""}`}>
      
      <div className={styles.header}>
        <h3 className={styles.question}>{question}</h3>

        <button
          className={styles.button}
          onClick={() => toggleCard(id)}
        >
          {isOpen ? <FaMinus /> : <FiPlus />}
        </button>
      </div>

      {isOpen && <p className={styles.answer}>{answer}</p>}
    </div>
  );
};

export default FAQCards;