    import type { SubjectCardProps } from "../../Interfaces"
import "./SubjectCard.css"

    const SubjectCard = ({img ,title , text}:SubjectCardProps) => {
    return (
        <div className="SubjectCard">
        <div className="bgdev">
        </div>
        <img src={img} alt="" className="img"/>
        <h3 className="title">{title}</h3>
        <p className="text">{text}</p>
        </div>
    )
    }

    export default SubjectCard
