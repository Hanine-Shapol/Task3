import React, { useState, useEffect } from 'react';
import './GallerySlider.css';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';

interface GallerySliderProps {
  title: string;
  description: string;
  images: string[];
}

const GallerySlider: React.FC<GallerySliderProps> = ({ title, description, images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(4);

  useEffect(() => {
    const checkScreenSize = () => {
      setItemsToShow(window.innerWidth <= 992 ? 1 : 4);
    };
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const nextSlide = () => {
    if (currentIndex < images.length - itemsToShow) setCurrentIndex(prev => prev + 1);
  };

  const prevSlide = () => {
    if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
  };

  return (
    <div className="slider-container">
      <div className="glass-card">
        
        {/* الحاوية التي تخرج للأعلى */}
        <div className="images-viewport">
          <div 
            className="images-mover" 
            style={{ transform: `translateX(-${currentIndex * (100 / itemsToShow)}%)` }}
          >
            {images.map((url, index) => (
              <div className="slide-item" key={index}>
                <div className="image-box">
                  <img src={url} alt="Gallery item" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card-content">
          <div className="info-text">
            <h3>{title}</h3>
            <p>{description}</p>
          </div>

          <div className="navigation-arrows">
            <button className="nav-btn" onClick={prevSlide} disabled={currentIndex === 0}>
              <FaArrowLeft />
            </button>
            <button className="nav-btn" onClick={nextSlide} disabled={currentIndex >= images.length - itemsToShow}>
              <FaArrowRight />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default GallerySlider;