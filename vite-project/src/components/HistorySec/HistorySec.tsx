import React from 'react';
import './HistorySec.css';
import type { HistoryLineItem } from '../../Interfaces';
import Chronicle from '../Chronicle/Chronicle';

const MyData: HistoryLineItem[] = [
    {
        year: "2023",
        img: "./assets/imgs/AbstractDesign.png",
        title: "Resilience and Future Horizons",
        desc: "Adopting to new challenges, we remained committed to our mission of providing an exceptional early education. Looking ahead with optimism, we envision a future filled with boundless possibilities as we continue shaping the leaders and thinkers of tomorrow."
    },
    {
        year: "2017",
        img: "./assets/imgs/AbstractDesign.png",
        title: "Innovation and Technology",
        desc: "Innovation became the driving force behind our kindergarten's progress from 2016 to 2020. Embracing the latest educational technologies, we crafted engaging and interactive learning experiences for our students."
    },
    {
        year: "2012",
        img: "./assets/imgs/AbstractDesign.png",
        title: "Expansion and Recognition",
        desc: "These years marked as a period of expansion and recognition for our school. As we extended our facilities and enhanced our curriculum, we received accolades for our commitment to quality education and innovative teaching methodologies."
    },
    {
        year: "2005",
        img: "./assets/imgs/AbstractDesign.png",
        title: "Inception and Growth",
        desc: "Established in 2005, our kindergarten school began its journey with a vision to provide a nurturing space for young minds to explore, learn, and grow. Over the next five years, we witnessed significant growth."
    }
];

const HistorySec: React.FC = () => {
    return (
        <div className='HistortContainer'>
            <Chronicle HistoryLines={MyData}/>
        </div>
    );
}

export default HistorySec;