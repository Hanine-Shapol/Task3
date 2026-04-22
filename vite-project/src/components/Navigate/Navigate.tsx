import ProCard from '../ProCard/ProCard'
import styles from './Navigate.module.css'
const Navigate = () => {
    return (
        <div className={styles.naviSec}>
           
            <div className={styles.container}>
                <ProCard title="About Us" progDesc="Discover our Mission, Values, and our unwavering commitment to providing the best learning experience for your child. Learn about our passionate educators and our engaging approach to early education.?"
                    btnContent="learn More"/>
                <ProCard title="Academics" progDesc="Delve into our comprehensive academic programs designed to stimulate young minds, foster creativity, and encourage a love for learning. Explore our well-rounded curriculum that nurtures both intellectual and social development."
                    btnContent="learn More ->" />
                <ProCard title="Student Life" progDesc="Peek into the vibrant and enriching world of Student Life at Little Learners Academy. Discover the array of extracurricular activities, arts and crafts, sports, and social events that make our school experience truly memorable."
                    btnContent="learn More ->" />
                <ProCard title="Admissions" progDesc="Learn about our Enrollment Process and how to secure your child's place at Little Learners Academy. Find information about our admission requirements, application deadlines, and available spaces."
                    btnContent="learn More ->" />
            </div>
        </div>
    )
}

export default Navigate
