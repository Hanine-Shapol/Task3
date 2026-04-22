import Card from '../Card/Card';
import styles from './OurBenefits.module.css'
const OurBenefits = () => {
  return (
    <div className={styles.OurBenSec}>
        
      <div className={styles.cardsContainer}>
        <Card CardTitle= "Holistic Learning Approach" CardDesc="Our curriculum focuses on nurturing cognitive, social, emotional, and physical development, ensuring a well-rounded education." img="./assets/imgs/(1).png"/>
        <Card CardTitle= "Experienced Educators" CardDesc="Our passionate and qualified teachers create a supportive and stimulating learning environment." img="./assets/imgs/(2).png"/>
        <Card CardTitle= "Nurturing Environment" CardDesc="We prioritize safety and provide a warm and caring atmosphere for every child." img="./assets/imgs/(3).png"/>
        <Card CardTitle= "Play-Based Learning" CardDesc="We believe in the power of play to foster creativity, problem-solving skills, and imagination." img="./assets/imgs/(4).png"/>
        <Card CardTitle= "Individualized Attention" CardDesc="Our small class sizes enable personalized attention, catering to each child's unique needs." img="./assets/imgs/(5).png"/>
        <Card CardTitle= "Parent Involvement" CardDesc="We foster a strong parent-school partnership to ensure seamless communication and collaboration." img="./assets/imgs/(6).png"/>
      </div>
    </div>
  )
}
export default OurBenefits
