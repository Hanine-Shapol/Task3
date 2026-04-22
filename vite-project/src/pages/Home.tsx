
import FAQ from "../components/FAQ/FAQ";
import HeroSection from "../components/HeroSection/HeroSection";
import Navigate from "../components/Navigate/Navigate";
import OurBenefits from "../components/OurBenefits/OurBenefits";
import OurTestimonialsSec from "../components/OurTestimonialsSec/OurTestimonialsSec";
import SubContainer from "../components/SubContainer/SubContainer";
function Home() {
  return (
    <>
  
    <HeroSection heroImg="/assets/imgs/ImageContainer.png" 
    welcomeSen="Welcome to Little Learners Academy" 
    mainTitle="Where Young Minds Blossom and " spanTitle="Dreams Take Flight."
    describtion="Our kinder garden school provides a nurturing and stimulating environment, 
    fostering a love for learning that lasts a lifetime. Join us as we embark
    on an exciting educational journey together!" 
    heroCards={[ 
    {cardTitle: "+7000" , cardDesc: "Students Passed Out"} , 
    {cardTitle: "+37" , cardDesc: "Awards & Recognitions"} , 
    {cardTitle: "+15" , cardDesc: "Experience Educators"} 
              ]} />
    <SubContainer subTitle="Children Deserve Bright Future" 
        SecTitle='Our Benefits'
        SecDesc="With a dedicated team of experienced educators, state-of-the-art facilities, and a comprehensive curriculum, we aim to lay a strong foundation for your child's future."/>
    <OurBenefits/>
          <SubContainer 
        subTitle="Their Happy Words 🤗"
        SecTitle="Our Testimonials"
        SecDesc="Our testimonials are heartfelt reflections of the nurturing environment we provide."
      />
    <OurTestimonialsSec/>
    <SubContainer subTitle="Solutions For The Doubts" 
                  SecTitle="Frequently Asked Questions" 
                  SecDesc="Find all the essential information you need in our FAQ section, designed to address the most frequently asked questions and help you make informed decisions for your child's education." />
    <FAQ/>
     <SubContainer subTitle='Explore More' 
            SecTitle='Navigate through our Pages'
            SecDesc='Your gateway to discovering a wealth of valuable information about our kindergarten school, Feel free to explore and learn more about the enriching experiences that await your child at our kindergarten school'/>
    <Navigate/>
    {/* <SubContainer */}
    </>
  )
}

export default Home
