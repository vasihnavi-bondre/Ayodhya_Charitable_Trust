
import React from 'react';
import trustImage from '../assets/home-img.jpg'; // adjust path

export default function AyodhyaCharitableTrust() {

  const styles = {
    container: {
      width: '100%',
      minHeight: '100vh',
      padding: '20px',
      boxSizing: 'border-box',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  //  font-family: 'Open Sans', sans-serif;
    },

    header: {
      color: '#22c55e',
      fontSize: 'clamp(28px, 5vw, 48px)',
      fontWeight: 'bold',
      marginBottom: '20px',
      lineHeight: '1.2',
    },
    description: {
      color: '#6b7280',
      fontSize: 'clamp(14px, 2.5vw, 18px)',
      lineHeight: '1.6',
      marginBottom: '40px',
    },
    imageContainer: {
      width: '100%',
      maxWidth: '800px',
      margin: '0 auto',
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    },
    image: {
      width: '100%',
      height: 'auto',
      display: 'block',
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>
        Welcome To Ayodhya Charitable Trust
      </h1>
      
      <p style={styles.description}>
        Ayodhya Charitable Trust is a non-governmental voluntary organization 
        working with the aim of fulfilling the general and special needs like health 
        services, special education & training and rehabilitation services for 
        general to special population in Pune since 1977.
      </p>

      <div style={styles.imageContainer}>
        <img 
          src={trustImage}
          alt="Ayodhya Charitable Trust Events and Awards"
          style={styles.image}
        />
      </div>
    </div>
  );
}
