    import SubjectCard from '../SubjectCard/SubjectCard'
import './SubjectContainer.css'
    const SubjectContainer = () => {
    return (
        <div className='SubjectContainer'>
        <SubjectCard    img='/assets/imgs/Subject1.png' 
                        title='Language Arts' 
                        text='Reading, writing, storytelling, and communication skills.'/>
        <SubjectCard    img='/assets/imgs/Subject2.png' 
                        title='Mathematics' 
                        text='Number sense, basic operations, problem-solving, and logic.'/>
        <SubjectCard    img='/assets/imgs/Subject3.png' 
                        title='Science' 
                        text='Exploring the natural world through hands-on experiments and investigations.'/>
        <SubjectCard    img='/assets/imgs/Subject4.png' 
                        title='Social Studies' 
                        text='Cultivating an understanding of diverse cultures and communities.'/>
        <SubjectCard    img='/assets/imgs/Subject5.png' 
                        title='Arts and Crafts' 
                        text='Encouraging creativity through various art forms and crafts.'/>
        <SubjectCard    img='/assets/imgs/Subject6.png' 
                        title='Physical Education' 
                        text='Promoting physical fitness, coordination, and teamwork.'/>
        </div>
        
    )
    }

    export default SubjectContainer
