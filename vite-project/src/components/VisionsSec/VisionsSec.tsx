import AboutCards from "../AboutCards/AboutCards"
import "./VisionSec.css"
    const VisionsSec = () => {
    return (
        <div className="VisionSec">
        <AboutCards title="Mission" 
                    icon="/assets/imgs/Icon1.png" 
                    describtion="At Little Learners Academy, our mission is to inspire a passion for learning and empower young minds to become confident, compassionate, and creative individuals. We strive to create a safe and inclusive space where children thrive academically, socially, and emotionally, setting the stage for a successful educational journey."/>
        <AboutCards title="Vision" 
                    icon="/assets/imgs/Icon2.png" 
                    describtion="Our vision is to be a beacon of educational excellence, where children are encouraged to explore, discover, and express their unique talents. We aim to foster a generation of lifelong learners equipped with critical thinking, empathy, and a deep appreciation for diversity."/>
        </div>
    )
    }

    export default VisionsSec
