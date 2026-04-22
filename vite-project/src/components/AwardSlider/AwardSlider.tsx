import React, { useState, useEffect } from 'react';
import './AwardSlider.css';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';

interface Award {
    id: number;
    title: string;
    text: string;
    icon: string;
}

const AwardSlider: React.FC = () => {
    const awards: Award[] = [
        {
            id: 1,
            icon: "/assets/imgs/Award1.png",
            title: "Outstanding Early Childhood Education Award",
            text: "Presented by the National Association for the Education of Young Children (NAEYC) in recognition of Little Learners Academy's commitment to delivering exceptional early childhood education and fostering a nurturing learning environment."
        },
        {
            id: 2,
            icon: "/assets/imgs/Award2.png",
            title: "Innovative STEAM Education Award",
            text: "Awarded by the Education Excellence Association for our pioneering efforts in introducing innovative STEAM (Science, Technology, Engineering, Arts, and Mathematics) programs that ignite creativity and critical thinking in young learners."
        },
        {
            id: 3,
            icon: "/assets/imgs/Award3.png",
            title: "Environmental Stewardship Award",
            text: "Received from the Green Earth Society for our dedication to environmental education, sustainable practices, and fostering a love for nature in our students."
        },
        {
            id: 4,
            icon: "/assets/imgs/(1).png",
            title: "Community Impact Award",
            text: "Recognized for our outreach programs and positive influence on the local community families."
        },
    ];

    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const [cardsToShow, setCardsToShow] = useState<number>(3);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 992) {
                setCardsToShow(1);
            } else {
                setCardsToShow(3);
            }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    
    useEffect(() => {
        setCurrentIndex(0);
    }, [cardsToShow]);

    const nextSlide = () => {
        if (currentIndex < awards.length - cardsToShow) {
            setCurrentIndex(prev => prev + 1);
        }
    };

    const prevSlide = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
        }
    };

    return (
        <div className="awardSec">
            <div className="awards-container">
                <div className="slider-viewport">
                    <div
                        className="slider-track"
                        style={{
                            transform: `translateX(-${currentIndex * (100 / cardsToShow)}%)`,
                            display: 'flex',
                            transition: 'transform 0.5s ease-in-out'
                        }}
                    >
                        {awards.map((award) => (
                            <div
                                className="slide-item"
                                key={award.id}
                                style={{
                                    flex: `0 0 ${100 / cardsToShow}%`,
                                }}
                            >
                                <div className="award-card">
                                    <div className="award-icon">
                                        <img src={award.icon} alt={award.title} />
                                    </div>
                                    <h3 className="award-title">{award.title}</h3>
                                    <p className="award-description">{award.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="awards-footer">
                    <span className="awards-count">8 More Awards</span>
                    <div className="slider-nav">
                        <button onClick={prevSlide} disabled={currentIndex === 0} className="nav-btn"><FaArrowLeft /></button>
                        <button onClick={nextSlide} disabled={currentIndex >= awards.length - cardsToShow} className="nav-btn"><FaArrowRight /></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AwardSlider;