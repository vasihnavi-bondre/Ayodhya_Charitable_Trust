
import React from 'react';
import collegeImage from '../assets/lat-1200x400.jpg';

const CollegeOfSpecialEducation = () => {
  return (
    <div style={styles.container}>
      <div style={styles.imageContainer}>
        <img 
          src={collegeImage} 
          alt="College of Special Education" 
          style={styles.image}
        />
      </div>
        {/* <p> Objective</p> */}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    // minHeight: '100vh',
    // maxWidth: "1200px",

    // backgroundColor: '#f5f5f5',
    padding: '0',
    margin: '0',
    width: '100vw',
    overflow: 'hidden'
  },
  imageContainer: {
    width: '100%',
    height: '70vh',
    display: 'flex',
  
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden'
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center'
  }
};

export default CollegeOfSpecialEducation;