

import React, { useState, useEffect } from 'react';
import img1 from '../assets/lat-1200x400.jpg';
import img2 from '../assets/lat2-1200x400.jpg';
import img3 from '../assets/lat8-1200x400.jpg';
// import img4 from '../assets/5-big-3-640x480_c.jpg';

const CollegeOfSpecialEducation = () => {

  const images = [img1, img2, img3,];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prevIndex => 
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000); // 4 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <div style={styles.imageContainer}>
          <img
            src={images[currentIndex]}
            alt="College"
            style={styles.image}
          />
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
  },

  container: {
    width: '100%',
    maxWidth: '1200px',
  },

  imageContainer: {
    width: '100%',
    height: 'auto',
    overflow: 'hidden',
  },

  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'opacity 1s ease-in-out',
  }
};

export default CollegeOfSpecialEducation;
