
// import React, { useState } from 'react';

// // Replace this with your actual image path
// import myTenderImage from '../assets/Tender-Notice.jpg';

// const AnnualReportImage = () => {
//   const [showModal, setShowModal] = useState(false);

//   const styles = {
//     container: {
//       display: 'flex',
//       fontFamily: 'Arial, sans-serif',
//       minHeight: '100vh',
//       flexWrap: 'wrap',
//     },
//     sidebar: {
//       flex: '1',
//       minWidth: '250px',
//       backgroundColor: '#f8f9fa',
//       borderRight: '1px solid #ddd',
//     },
//     sidebarHeader: {
//       backgroundColor: '#2c3e50',
//       color: 'white',
//       padding: '15px',
//       fontSize: '1.2rem',
//       fontWeight: 'bold',
//     },
//     sidebarItem: {
//       padding: '12px 20px',
//       cursor: 'pointer',
//       borderBottom: '1px solid #eee',
//       display: 'flex',
//       alignItems: 'center',
//       color: '#333',
//       transition: 'background 0.3s',
//     },
//     activeSidebarItem: {
//       backgroundColor: '#4caf50',
//       color: 'white',
//     },
//     content: {
//       flex: '3',
//       padding: '40px',
//       minWidth: '300px',
//     },
//     title: {
//       color: '#2c3e50',
//       fontSize: '2rem',
//       marginBottom: '5px',
//     },
//     subtitle: {
//       color: '#2e7d32',
//       fontWeight: 'bold',
//       marginBottom: '10px',
//     },
//     listHeader: {
//       textAlign: 'center',
//       fontWeight: 'bold',
//       color: '#666',
//       margin: '20px 0',
//       textTransform: 'uppercase',
//     },
//     reportGrid: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
//       gap: '15px',
//       marginTop: '20px',
//     },
//     reportItem: {
//       padding: '15px',
//       border: '1px solid #e0e0e0',
//       borderRadius: '4px',
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
//       cursor: 'pointer',
//     },
//     modalOverlay: {
//       position: 'fixed',
//       top: 0,
//       left: 0,
//       width: '100%',
//       height: '100%',
//       backgroundColor: 'rgba(0,0,0,0.7)',
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       zIndex: 1000,
//     },
//     modalContent: {
//       backgroundColor: 'white',
//       padding: '20px',
//       borderRadius: '8px',
//       position: 'relative',
//       maxWidth: '80%',
//       textAlign: 'center',
//     },
//     closeBtn: {
//       position: 'absolute',
//       top: '10px',
//       right: '15px',
//       fontSize: '24px',
//       cursor: 'pointer',
//       border: 'none',
//       background: 'none',
//     }
//   };

//   const handleTenderClick = () => {
//     setShowModal(true);
//   };

//   return (
//     <div style={styles.container}>
//       {/* Sidebar */}
//       <div style={styles.sidebar}>
//         <div style={styles.sidebarHeader}>Tender</div>
//         <div style={styles.sidebarItem}>
//           <span style={{ marginRight: '10px' }}>»</span> Tender Notice
//         </div>
//         <div 
//           style={{ ...styles.sidebarItem, ...styles.activeSidebarItem }} 
//           onClick={handleTenderClick}
//         >
//           <span style={{ marginRight: '10px' }}>»</span> Tender Notice
//         </div>
//       </div>

//       {/* Main Content */}
//       <div style={styles.content}>
//         <h1 style={styles.title}>Annual Report</h1>
//         <p style={styles.subtitle}>AYODHYA CHARITABLE TRUST's COLLEGE OF SPECIAL EDUCATION – PUNE</p>
        
//         <hr />
        
//         <div style={styles.listHeader}>List of Annual Report</div>

//         <div style={styles.reportGrid}>
//           {[
//             "Annual Report 2013-14",
//             "Annual Report 2014-15",
//             "Annual Report 2015-16",
//             "Annual Report 2016-17"
//           ].map((item, index) => (
//             <div key={index} style={styles.reportItem}>
//               <span style={{ color: '#337ab7' }}>{index + 1}) {item}</span>
//               <span style={{ color: '#ccc' }}>›</span>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Image Modal */}
//       {showModal && (
//         <div style={styles.modalOverlay} onClick={() => setShowModal(false)}>
//           <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
//             <button style={styles.closeBtn} onClick={() => setShowModal(false)}>&times;</button>
//             <h3>Tender Notice Preview</h3>
//             <div style={{ border: '1px solid #ddd', padding: '10px' }}>
//               {/* Placeholder for your imported image */}
//               <img 
//                 src="https://via.placeholder.com/500x250?text=Your+Imported+Image+Here" 
//                 alt="Tender Notice" 
//                 style={{ maxWidth: '100%', height: 'auto' }}
//               />
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default TenderPageAnnualReportImage;
import React, { useState } from 'react';

// Replace this with your actual image path
import myTenderImage from '../assets/Tender-Notice.jpg';

const TenderPageAnnualReportImage = () => {
  const [showModal, setShowModal] = useState(false);
  const [activeItem, setActiveItem] = useState('Tender Notice');

  const styles = {
    container: {
      display: 'flex',
      fontFamily: 'Arial, sans-serif',
      minHeight: '100vh',
      flexWrap: 'wrap',
    },
    sidebar: {
      flex: '1',
      minWidth: '250px',
      backgroundColor: '#f8f9fa',
      borderRight: '1px solid #ddd',
    },
    sidebarHeader: {
      backgroundColor: '#2c3e50',
      color: 'white',
      padding: '15px',
      fontSize: '1.2rem',
      fontWeight: 'bold',
    },
    sidebarItem: {
      padding: '12px 20px',
      cursor: 'pointer',
      borderBottom: '1px solid #eee',
      display: 'flex',
      alignItems: 'center',
      color: '#333',
      transition: 'background 0.3s',
      ':hover': {
        backgroundColor: '#e9ecef',
      }
    },
    activeSidebarItem: {
      backgroundColor: '#4caf50',
      color: 'white',
    },
    content: {
      flex: '3',
      padding: '40px',
      minWidth: '300px',
    },
    title: {
      color: '#2c3e50',
      fontSize: '2rem',
      marginBottom: '5px',
    },
    subtitle: {
      color: '#2e7d32',
      fontWeight: 'bold',
      marginBottom: '10px',
    },
    listHeader: {
      textAlign: 'center',
      fontWeight: 'bold',
      color: '#666',
      margin: '20px 0',
      textTransform: 'uppercase',
    },
    reportGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '15px',
      marginTop: '20px',
    },
    reportItem: {
      padding: '15px',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      cursor: 'pointer',
      transition: 'box-shadow 0.3s, border-color 0.3s',
      ':hover': {
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        borderColor: '#337ab7',
      }
    },
    reportLink: {
      color: '#337ab7',
      textDecoration: 'none',
      fontWeight: '500',
    },
    chevron: {
      color: '#ccc',
      fontSize: '20px',
    },
    modalOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0,0,0,0.7)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
    },
    modalContent: {
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '8px',
      position: 'relative',
      maxWidth: '80%',
      maxHeight: '80vh',
      overflow: 'auto',
      textAlign: 'center',
    },
    closeBtn: {
      position: 'absolute',
      top: '10px',
      right: '15px',
      fontSize: '24px',
      cursor: 'pointer',
      border: 'none',
      background: 'none',
      color: '#666',
      ':hover': {
        color: '#333',
      }
    },
    modalTitle: {
      marginTop: '0',
      marginBottom: '20px',
      color: '#2c3e50',
    },
    tenderImage: {
      maxWidth: '100%',
      height: 'auto',
      border: '1px solid #ddd',
      borderRadius: '4px',
    }
  };

  const handleTenderClick = () => {
    setShowModal(true);
  };

  const handleSidebarItemClick = (itemName) => {
    setActiveItem(itemName);
    if (itemName === 'Tender Notice') {
      handleTenderClick();
    }
  };

  const annualReports = [
    "Annual Report 2013-14",
    "Annual Report 2014-15", 
    "Annual Report 2015-16",
    "Annual Report 2016-17"
  ];

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>Tender</div>
        <div 
          style={{
            ...styles.sidebarItem,
            ...(activeItem === 'Tender Notice' ? styles.activeSidebarItem : {})
          }}
          onClick={() => handleSidebarItemClick('Tender Notice')}
        >
          <span style={{ marginRight: '10px' }}>»</span> Tender Notice
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.content}>
        <h1 style={styles.title}>Annual Report</h1>
        <p style={styles.subtitle}>
          AYODHYA CHARITABLE TRUST's COLLEGE OF SPECIAL EDUCATION – PUNE
        </p>
        
        <hr />
        
        <div style={styles.listHeader}>List of Annual Reports</div>

        <div style={styles.reportGrid}>
          {annualReports.map((report, index) => (
            <div 
              key={index} 
              style={styles.reportItem}
              onClick={() => console.log(`Opening ${report}`)}
            >
              <span style={styles.reportLink}>
                {index + 1}) {report}
              </span>
              <span style={styles.chevron}>›</span>
            </div>
          ))}
        </div>
      </div>

      {/* Image Modal */}
      {showModal && (
        <div style={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button 
              style={styles.closeBtn} 
              onClick={() => setShowModal(false)}
              aria-label="Close modal"
            >
              &times;
            </button>
            <h3 style={styles.modalTitle}>Tender Notice Preview</h3>
            <div style={{ border: '1px solid #ddd', padding: '10px' }}>
              <img 
                src={myTenderImage} 
                alt="Tender Notice" 
                style={styles.tenderImage}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TenderPageAnnualReportImage;