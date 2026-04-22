import GallerySec from "../components/GallerySec/GallerySec"
import HeaderSection from "../components/HeaderSection/HeaderSection"
import SpecialFeaturesSec from "../components/SpecialFeaturesSec/SpecialFeaturesSec"
import SubContainer from "../components/SubContainer/SubContainer"
import SubjectContainer from "../components/SubjectContainer/SubjectContainer"

    const Academics = () => {
    return (
        <div>
        <HeaderSection  hedLogo="/assets/imgs/AbstractDesignHed.png" 
                        subtitle="Academics" 
                        mainTitle="Nurturing Young Minds for Success" 
                        hedSec="Welcome to our Academics page, where we take pride in providing a comprehensive and stimulating educational experience for your child. Our kindergarten school's academic program is thoughtfully designed to foster a love for learning while building a strong foundation of essential skills and knowledge. From language arts and mathematics to science and social studies, our curriculum is carefully crafted to spark curiosity and encourage active exploration."/>
        <SubContainer   subTitle="Our Features"
                        SecTitle="Our Special Features"
                        SecDesc="Our kinder garden school provides a nurturing and stimulating environment, fostering a love for learning that lasts a lifetime. Join us as we embark on an exciting educational journey together!"/>
        <SpecialFeaturesSec/>
        <SubContainer   subTitle="Our Features"
                        SecTitle="What Students Learn"
                        SecDesc="At Little Learners Academy, we strive to cultivate a love for learning and equip children with essential skills for their future success. Our academic programs cover a wide range of subjects, allowing students to develop a strong foundation and discover their interests. Some key areas of learning include"/>
        <SubjectContainer/>
        <SubContainer   subTitle="Our Gallery"
                        SecTitle="Our Rooms Gallery"
                        SecDesc="Step into our Gallery and immerse yourself in a visual journey of cherished moments and unforgettable experiences at our kindergarten school."/>
        <GallerySec/>
        </div>
        
    )
    }

    export default Academics
