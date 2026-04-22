    import Card from '../Card/Card'
    import './SpecialFeaturesSec.css'
    const SpecialFeaturesSec = () => {
    return (
        <div className='FeatureSec'>
            <div className="cardsContainer">
                <Card   CardTitle= "Thematic Learning" 
                        CardDesc="Our curriculum focuses on nurturing cognitive, social, emotional, and physical development, ensuring a well-rounded education.
                        " img="./assets/imgs/Feature1.png"/>
                <Card   CardTitle= "STEAM Education" 
                        CardDesc="We offer innovative STEAM (Science, Technology, Engineering, Arts, and Mathematics) programs that promote hands-on exploration, critical thinking, and problem-solving skills."
                        img="./assets/imgs/Award2.png"/>
                <Card   CardTitle= "Language Immersion" 
                        CardDesc="Through language immersion programs, children have the opportunity to learn a second language, enhancing cognitive development and global awareness."
                        img="./assets/imgs/Feature3.png"/>
                <Card   CardTitle= "Art and Creativity" 
                        CardDesc="Through language immersion programs, children have the opportunity to learn a second language, enhancing cognitive development and global awareness."
                        img="./assets/imgs/Feature4.png"/>
                <Card   CardTitle= "Outdoor Education" 
                        CardDesc="Art is celebrated at Little Learners Academy. Our art-focused activities encourage self-expression, creativity, and the appreciation of various art forms."
                        img="./assets/imgs/Feature5.png"/>
                <Card   CardTitle= "Play-Based Learning" 
                        CardDesc="Our expansive outdoor learning spaces provide a stimulating environment for children to explore nature, fostering a connection with the environment."
                        img="./assets/imgs/Feature6.png"/>
            </div>
        </div>
    )
    }

    export default SpecialFeaturesSec
