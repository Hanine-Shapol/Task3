
import AwardSlider from "../components/AwardSlider/AwardSlider";
import HeaderSection from "../components/HeaderSection/HeaderSection";
import HistorySec from "../components/HistorySec/HistorySec";
import SubContainer from "../components/SubContainer/SubContainer";
import TeamMembers from "../components/TeamMembers/TeamMembers";
import VisionsSec from "../components/VisionsSec/VisionsSec";
    const About = () => {
    return (
        <div>
        <HeaderSection  hedLogo="/assets/imgs/AbstractDesignHed.png" 
                        subtitle="Overview"  mainTitle="Welcome to Little Learners Academy" 
                        hedSec="A leading kinder garden school dedicated to providing a nurturing and stimulating environment for young learners. With a commitment to excellence in early education, we believe in shaping curious minds and building a strong foundation for a lifelong love of learning. Our holistic approach fosters intellectual, social, emotional, and physical development, ensuring that each child reaches their full potential."/>
        <SubContainer   subTitle="Mission & Visions"
                        SecTitle="Our Mission & Visions" 
                        SecDesc="We are here to provide a nurturing and inclusive environment where young minds can thrive, fostering a love for learning and personal growth."/>
        <VisionsSec/>
        <SubContainer   subTitle="Our Achievements" 
                        SecTitle="Our Awards and Recognitions" 
                        SecDesc="Little Learners Academy takes pride in our commitment to delivering high-quality education and outstanding student experiences. We are honored to have received various awards and recognitions for our dedication to early childhood education. These accolades reflect our team's relentless efforts in creating an exceptional learning environment for our students."/>
        <AwardSlider/>
        <SubContainer   subTitle="Our Progressive Journey" 
                        SecTitle="Our History" 
                        SecDesc="Founded with a passion for early education in 2005, our kindergarten school boasts a rich history of empowering young learners to reach their potential through innovative teaching methods and a supportive learning environment"/>
        <HistorySec/>
        <SubContainer   subTitle="Our Teachers With Experties" 
                        SecTitle="Our Team Members" 
                        SecDesc="At Little Learners Academy, our teaching team is the heart of our educational journey. We take great pride in employing highly qualified and passionate educators who possess a deep understanding of early childhood development. Our teachers create a warm and engaging atmosphere, encouraging curiosity, instilling confidence, and fostering a love for learning."/>
        <TeamMembers/>
        </div>
    )
    }
    export default About
