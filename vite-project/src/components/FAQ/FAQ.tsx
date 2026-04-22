import { useState } from "react";
import styles from "./FAQ.module.css";
import FAQCards from "../FAQCards/FAQCards";

  const cards = [
    { id:1 , question: "What are the school hours at Little Learners Academy?", answer: "Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up."},
    { id:2 , question: "How do you handle food allergies and dietary restrictions?", answer: "Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up."},
    { id:3 , question: "Is there a uniform policy for students?", answer:"Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up."},
    { id:4 , question: "What is the teacher-to-student ratio at Little Learners Academy?", answer: "Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up." },
    { id:5 , question: "What extracurricular activities are available for students?", answer:"Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up." },
    { id:6 ,question: "How do you handle discipline and behavior management?", answer:"Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up."},
    { id:7 ,question: "What extracurricular activities are available for students?", answer: "Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up." },
    { id:8 ,question: "How do I apply for admission to Little Learners Academy?", answer: "Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up."}
  ];

const FAQ = () => {
  const [openCards, setOpenCards] = useState<number[]>([]);

  const toggleCard = (id: number) => {
    if (openCards.includes(id)) {
      setOpenCards(openCards.filter((x) => x !== id));
    } else {
      setOpenCards([...openCards, id]);
    }
  };

  return (
    <div className={styles.page}>
        
      <div className={styles.container}>
        {cards.map((card) => (
          <div className={styles.cardWrapper} key={card.id}>
            <div className={styles.cardInner}>
              <FAQCards
                id={card.id}
                question={card.question}
                answer={card.answer}
                isOpen={openCards.includes(card.id)}
                toggleCard={toggleCard}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;