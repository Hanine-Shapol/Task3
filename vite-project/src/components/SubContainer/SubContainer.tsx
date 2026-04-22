import styles from './SubContainer.module.css'
interface SubContainerProp{
subTitle:string;
SecTitle :string;
SecDesc :string;
}
const SubContainer = ({subTitle , SecTitle , SecDesc}:SubContainerProp) => {
  return (
    <div className={styles.SubContainerCom}>
      <div className={styles.subTContainer}>
        <h4 className={styles.subTitle}>{subTitle}</h4>
      </div>
      <h2 className={styles.SecTitle}>{SecTitle}</h2>
      <p className={styles.SecDesc}>{SecDesc}</p>
    </div>
  );
};
export default SubContainer
