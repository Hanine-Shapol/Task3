    import { MdEmail } from "react-icons/md"
import type { TeachersProps } from "../../Interfaces"
import "./TeacherCard.css"
    
    const TeacherCard = ({name , img , qualification ,describtion}:TeachersProps) => {
    return (
        <div className="TeacherCard">
        <div className="TeacherCardHed">
            <img src={img} alt=""  className="img"/>
            <h3 className="name">{name}</h3>
        <div className="iconDev">
                <MdEmail/>
            </div>
        </div>
        <div className="descDev">
            <h4 className="qualification">{qualification}</h4>
            <p className="desication">{describtion}</p>
        </div>
        </div>
    )
    }

    export default TeacherCard
