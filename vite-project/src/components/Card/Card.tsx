import styles from './Card.module.css'
interface CardProps{
    CardTitle:string;
    CardDesc:string;
    img:string
}
const Card = ({CardTitle , CardDesc , img} :CardProps) => {
  return (
    <div className={styles.CardCom}>
        <div className={styles.badge}>
        <img src={img} alt="img" />
        </div>
      <h2 className={styles.CardTitle}>{CardTitle}</h2>
      <p className={styles.CardDesc}>{CardDesc}</p>
    </div>
  )
}

export default Card
