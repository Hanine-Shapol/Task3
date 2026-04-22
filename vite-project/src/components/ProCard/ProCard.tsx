import styles from './ProCard.module.css'
interface progressProps {
  title: string;
  progDesc: string;
  btnContent: string;
}
const ProCard = ({ title, progDesc, btnContent}: progressProps) => {
  return (
    <div className={styles.proCards}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.progressContainer}>
        <div className={styles.start}>
          <div className={styles.circle}></div>
          <div className={styles.orangeBack}>
            <div className={styles.line}></div>
          </div>
        </div>
        <div className={styles.orangeBack}>
          <div className={styles.line}></div>
        </div>
        <div className={styles.orangeBack}>
          <div className={styles.line}></div>
        </div>
        <div className={styles.start}>
          <div className={styles.orangeBack}>
            <div className={styles.line}></div>
          </div>
          <div className={styles.circle}></div>
        </div>
      </div>
      <p className={styles.progDesc}>{progDesc}</p>
      <button className={styles.btncontent}>{btnContent}</button>
    </div>
  )
}

export default ProCard
