import styles from './HeroSection.module.css'
interface HeroCards{
    cardTitle? :string;
    cardDesc?:string;
}
interface HeroProps {
    heroImg?: string;
    welcomeSen?: string;
    mainTitle?: string;
    spanTitle:string;
    describtion?: string;
    heroCards:HeroCards[]
}
function HeroSection({ heroImg, welcomeSen, mainTitle, spanTitle, describtion,heroCards }: HeroProps) {
    return (
        <div className={styles.HeroSec}>
                <img src={heroImg}  className={styles.HeroImg}  alt="HeroImg"/>

                {<div className={styles.heroContent}>
                <p className={styles.welcomeSen}>{welcomeSen}</p>
                <h1 className={styles.mainTitle}>{mainTitle}
                    <span className={styles.spanTitle}>{spanTitle}</span>

                </h1>
                <p className={styles.describtion}>{describtion}</p>
                <div className={styles.heroCards}>
                    {heroCards.map((card , index)=>{
                        return(
                        <div key={index}>
                                <h3 className={styles.cardTitle}>{card.cardTitle}</h3>
                            <p className={styles.cardDesc}>{card.cardDesc}</p>
                        </div>
                        )
                    })}
                </div>
                </div>}
        </div>
    )
}

export default HeroSection
