import { useEffect, useState } from "react";
import styles from "./OurTestimonialsSec.module.css";
import CaroselCards from "../CaroselCards/CaroselCards";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";


const TestimonialsCards = [
  { id: 1, userlogo: "/assets/imgs/Maskgroup.png", username: "Jennifer B", rate: 5, commend: "Little Learners Academy has been a second home for my child. The caring staff and engaging programs have made her excited to go to school every day!" },
  { id: 2, userlogo: "/assets/imgs/david.png", username: "David K", rate: 4, commend: "Choosing Little Learners Academy for my daughter was the best decision. She has thrived in their nurturing and stimulating environment!" },
  { id: 3, userlogo: "/assets/imgs/lily.png", username: "Emily L", rate: 5, commend: "My son's social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers!" },
  { id: 4, userlogo: "/assets/imgs/Maskgroup.png", username: "Lina", rate: 5, commend: "My son's social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers." },
];

const OurTestimonialsSec = () => {
  const [index, setIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);
  const gap = 20;

  useEffect(() => {
    const handleResize = () => {
      setVisibleCards(window.innerWidth <= 992 ? 1 : 3);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = TestimonialsCards.length - visibleCards;

  const move = (step: number) => {
    setIndex((prev) => {
      const next = prev + step;
      if (next < 0) return 0;
      if (next > maxIndex) return maxIndex;
      return next;
    });
  };

  return (
    <section className={styles.CarSEc}>
      <div className={styles.sliderContainer}>
        <button onClick={() => move(-1)} className={styles.sliderBtn} disabled={index === 0}>
          <FaArrowLeft />
        </button>

        <div className={styles.sliderWrapper}>
          <div
            className={styles.cardsSlider}
            style={{
              transform:` translateX(calc(-${index * (100 / visibleCards)}% - ${index * (gap / visibleCards)}px))`,
              gap: `${gap}px`
            }}
          >
            {TestimonialsCards.map((card) => (
              <div
                key={card.id}
                style={{
                  flex:` 0 0 calc((100% - ${(visibleCards - 1) * gap}px) / ${visibleCards})`,
                }}
              >
                <CaroselCards {...card} />
              </div>
            ))}
          </div>
        </div>

        <button onClick={() => move(1)} className={styles.sliderBtn} disabled={index >= maxIndex}>
          <FaArrowRight />
        </button>
      </div>
    </section>
  );
};

export default OurTestimonialsSec;