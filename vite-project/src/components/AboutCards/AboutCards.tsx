import type { AboutCardsProps } from "../../Interfaces"
import "./AboutCards.css"
    const AboutCards = ({title , icon , describtion}:AboutCardsProps) => {
    return (
        <div className="AboutCard">
        <div className="HedCard">
            <h2 className="title">{title}</h2>
            <img src={icon} alt="" className="icon" />
        </div>
        <p className="describtion">{describtion}</p>
        </div>
    )
    }

    export default AboutCards

