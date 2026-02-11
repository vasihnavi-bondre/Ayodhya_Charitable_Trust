import React from 'react';

const AyodhyaCharitableTrust = () => {
  return (
    <div style={styles.pageContainer}>
      <header style={styles.header}>
        <h1 style={styles.title}>Welcome To Ayodhya Charitable Trust</h1>
      </header>
      
      <main style={styles.mainContent}>
        <div style={styles.contentWrapper}>
          <div style={styles.imageContainer}>
            <img 
              src="../assets/home-img.jpg" 
              alt="Ayodhya Charitable Trust Community Support" 
              style={styles.trustImage}
            />
            <div style={styles.imageCaption}>Serving the community since 1977</div>
          </div>
          
          <div style={styles.textContainer}>
            <div style={styles.trustCard}>
              <h2 style={styles.trustTitle}>About Our Trust</h2>
              <p style={styles.trustDescription}>
                Ayodhya Charitable Trust is a non-governmental voluntary organization working with the aim of fulfilling the general and special needs like health services, special education & training and rehabilitation services for general to special population in Pune since 1977.
              </p>
              
              <div style={styles.missionSection}>
                <h3 style={styles.missionTitle}>Our Mission</h3>
                <p style={styles.missionText}>
                  To provide comprehensive support services that empower individuals with special needs, promote health and wellbeing, and foster inclusive communities through education, rehabilitation, and compassionate care.
                </p>
              </div>
              
              <div style={styles.servicesSection}>
                <h3 style={styles.servicesTitle}>Our Services</h3>
                <ul style={styles.servicesList}>
                  <li style={styles.serviceItem}>Health Services</li>
                  <li style={styles.serviceItem}>Special Education & Training</li>
                  <li style={styles.serviceItem}>Rehabilitation Services</li>
                  <li style={styles.serviceItem}>Community Support Programs</li>
                  <li style={styles.serviceItem}>Counseling & Guidance</li>
                </ul>
              </div>
              
              <div style={styles.statsSection}>
                <div style={styles.statItem}>
                  <div style={styles.statNumber}>45+</div>
                  <div style={styles.statLabel}>Years of Service</div>
                </div>
                <div style={styles.statItem}>
                  <div style={styles.statNumber}>10,000+</div>
                  <div style={styles.statLabel}>Lives Impacted</div>
                </div>
                <div style={styles.statItem}>
                  <div style={styles.statNumber}>50+</div>
                  <div style={styles.statLabel}>Dedicated Volunteers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <footer style={styles.footer}>
        <p style={styles.footerText}>© {new Date().getFullYear()} Ayodhya Charitable Trust, Pune. All rights reserved.</p>
        <p style={styles.footerContact}>Contact: trust@ayodhyacharitable.org | Phone: +91-20-XXXX-XXXX</p>
      </footer>
    </div>
  );
};

// Internal CSS Styles
const styles = {
  pageContainer: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: '#f8f9fa',
    color: '#333',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    backgroundColor: '#2c5f2d',
    color: 'white',
    padding: '1.5rem 2rem',
    textAlign: 'center',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  },
  title: {
    margin: 0,
    fontSize: '2.2rem',
    fontWeight: '600',
    letterSpacing: '0.5px',
  },
  mainContent: {
    flex: 1,
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
  },
  contentWrapper: {
    display: 'flex',
    flexDirection: 'row',
    gap: '3rem',
    alignItems: 'flex-start',
  },
  imageContainer: {
    flex: '1',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 6px 15px rgba(0, 0, 0, 0.1)',
  },
  trustImage: {
    width: '100%',
    height: 'auto',
    display: 'block',
    backgroundColor: '#e9f5e9',
    minHeight: '400px',
    objectFit: 'cover',
  },
  imageCaption: {
    backgroundColor: '#2c5f2d',
    color: 'white',
    textAlign: 'center',
    padding: '0.8rem',
    fontSize: '1rem',
    fontWeight: '500',
  },
  textContainer: {
    flex: '1.2',
  },
  trustCard: {
    backgroundColor: 'white',
    borderRadius: '10px',
    padding: '2rem',
    boxShadow: '0 6px 15px rgba(0, 0, 0, 0.08)',
  },
  trustTitle: {
    color: '#2c5f2d',
    fontSize: '1.8rem',
    marginTop: 0,
    marginBottom: '1.5rem',
    paddingBottom: '0.5rem',
    borderBottom: '2px solid #f0f0f0',
  },
  trustDescription: {
    fontSize: '1.1rem',
    lineHeight: '1.6',
    marginBottom: '2rem',
    color: '#444',
  },
  missionSection: {
    backgroundColor: '#f9fdf9',
    padding: '1.5rem',
    borderRadius: '8px',
    marginBottom: '2rem',
    borderLeft: '4px solid #4CAF50',
  },
  missionTitle: {
    color: '#2c5f2d',
    fontSize: '1.4rem',
    marginTop: 0,
    marginBottom: '0.8rem',
  },
  missionText: {
    fontSize: '1rem',
    lineHeight: '1.6',
    color: '#555',
    margin: 0,
  },
  servicesSection: {
    marginBottom: '2rem',
  },
  servicesTitle: {
    color: '#2c5f2d',
    fontSize: '1.4rem',
    marginTop: 0,
    marginBottom: '1rem',
  },
  servicesList: {
    paddingLeft: '1.2rem',
    margin: 0,
  },
  serviceItem: {
    fontSize: '1rem',
    lineHeight: '1.8',
    color: '#555',
    marginBottom: '0.5rem',
    paddingLeft: '0.5rem',
  },
  statsSection: {
    display: 'flex',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    backgroundColor: '#2c5f2d',
    borderRadius: '8px',
    padding: '1.5rem',
    color: 'white',
    marginTop: '2rem',
  },
  statItem: {
    textAlign: 'center',
    padding: '0 1rem',
    margin: '0.5rem 0',
  },
  statNumber: {
    fontSize: '2rem',
    fontWeight: '700',
    marginBottom: '0.3rem',
  },
  statLabel: {
    fontSize: '0.9rem',
    opacity: '0.9',
  },
  footer: {
    backgroundColor: '#1e3a1e',
    color: 'white',
    textAlign: 'center',
    padding: '1.5rem',
    marginTop: '2rem',
  },
  footerText: {
    margin: '0 0 0.5rem 0',
    fontSize: '0.95rem',
  },
  footerContact: {
    margin: 0,
    fontSize: '0.9rem',
    opacity: '0.8',
  },
  
  // Responsive styles
  '@media (max-width: 992px)': {
    contentWrapper: {
      flexDirection: 'column',
      gap: '2rem',
    },
    trustImage: {
      minHeight: '350px',
    },
  },
  
  '@media (max-width: 768px)': {
    mainContent: {
      padding: '1.5rem',
    },
    header: {
      padding: '1.2rem 1.5rem',
    },
    title: {
      fontSize: '1.8rem',
    },
    trustCard: {
      padding: '1.5rem',
    },
    trustTitle: {
      fontSize: '1.6rem',
    },
    trustDescription: {
      fontSize: '1rem',
    },
    statsSection: {
      flexDirection: 'column',
      alignItems: 'center',
      gap: '1.5rem',
    },
    statItem: {
      padding: '0',
    },
  },
  
  '@media (max-width: 576px)': {
    mainContent: {
      padding: '1rem',
    },
    header: {
      padding: '1rem',
    },
    title: {
      fontSize: '1.6rem',
    },
    trustCard: {
      padding: '1.2rem',
    },
    trustTitle: {
      fontSize: '1.4rem',
    },
    missionSection: {
      padding: '1.2rem',
    },
    trustImage: {
      minHeight: '300px',
    },
  },
};

export default AyodhyaCharitableTrust;