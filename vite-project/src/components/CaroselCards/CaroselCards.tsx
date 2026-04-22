import styles from './CaroselCards.module.css';

interface CaroselCardsprops {
  userlogo: string;
  username: string;
  rate: number;
  commend: string;
}

const CaroselCards = ({ userlogo, username, rate, commend }: CaroselCardsprops) => {
  
  const renderStars = (rate: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i}>
        {i < rate ? "⭐️" : "☆"}
      </span>
    ));
  };

  return (
    <div className={styles.Card}>
      <img src={userlogo} alt="logo" className={styles.userlogo} />
      
      <h3 className={styles.username}>{username}</h3>
      <div className={styles.stars}>
        {renderStars(rate)}
      </div>
      <p className={styles.commend}>{commend}</p>
    </div>
  );
};

export default CaroselCards;