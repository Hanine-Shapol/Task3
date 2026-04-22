    import TeacherCard from '../TeacherCard/TeacherCard'
import './TeamMembers.css'
    const TeamMembers = () => {
    return (
        <div className='TeamMembers'>
        <TeacherCard    name='Ms. Sarah Anderson' 
                        img='/assets/imgs/Image1.png' qualification="Qualification: Bachelor's Degree in Early Childhood Education" 
                        describtion="Ms. Sarah is a passionate educator with over 10 years of experience in guiding young minds. Her warm and nurturing approach creates a welcoming classroom environment where children feel comfortable to explore and learn."/>
        <TeacherCard    name='Mr. David Roberts' 
                        img='/assets/imgs/Image2.png' qualification="Qualification: Master's Degree in Elementary Education" 
                        describtion="With a strong background in elementary education, Mr. David brings a creative and interactive teaching style to his classroom. His enthusiasm for learning inspires students to ask questions and think critically."/>
        <TeacherCard    name='Ms. Emily Hernandez' 
                        img='/assets/imgs/Image3.png' qualification="Qualification: Diploma in Child Psychology" 
                        describtion="Ms. Emily's expertise in child psychology enables her to understand each child's unique needs and provide individualized support. Her caring nature fosters a strong sense of belonging and confidence in her students."/>
        <TeacherCard    name='Mr. Michael Turner' 
                        img='/assets/imgs/Image4.png' qualification="Qualification: Bachelor's Degree in Physical Education" 
                        describtion="Mr. Michael's passion for physical fitness and sports shines through in his energetic classes. He encourages students to stay active, promoting teamwork and a healthy lifestyle."/>
        <TeacherCard    name='Ms. Jessica Lee' 
                        img='/assets/imgs/Image5.png' qualification="Qualification: Master's Degree in Special Education" 
                        describtion="Ms. Jessica's specialization in special education allows her to create an inclusive and supportive learning environment for all students. She is dedicated to helping every child reach their full potential."/>
        <TeacherCard    name='Mr. William Parker' 
                        img='/assets/imgs/Image6.png' qualification="Qualification: Bachelor's Degree in Fine Arts" 
                        describtion="Mr. William's background in fine arts brings creativity and imagination to his classroom. Through art projects and activities, he nurtures the artistic expression and self-confidence of his students."/>                
        </div>
    )
    }

    export default TeamMembers
