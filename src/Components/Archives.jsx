
// // // // import React, { useState } from 'react';
// // // // import snapshotImage from '../assets/lat-1200x400.jpg';

// // // // const Archives = () => {
// // // //   const [searchQuery, setSearchQuery] = useState('');

// // // //   // Internal CSS matching the uploaded image
// // // //   const styles = {
// // // //     pageContainer: {
// // // //       minHeight: '100vh',
// // // //       backgroundColor: '#3d5a7d',
// // // //       color: 'white',
// // // //       padding: '0',
// // // //       margin: '0',
// // // //       fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
// // // //     },
// // // //     mainContainer: {
// // // //       maxWidth: '1000px',
// // // //       margin: '0 auto',
// // // //       padding: '30px 20px',
// // // //     },
// // // //     contentWrapper: {
// // // //       display: 'grid',
// // // //       gridTemplateColumns: '1fr 1fr',
// // // //       gap: '40px',
// // // //       alignItems: 'start',
// // // //     },
// // // //     leftSection: {
// // // //       display: 'flex',
// // // //       flexDirection: 'column',
// // // //       gap: '20px',
// // // //     },
// // // //     rightSection: {
// // // //       display: 'flex',
// // // //       flexDirection: 'column',
// // // //     },
// // // //     sectionTitle: {
// // // //       fontSize: '1.5rem',
// // // //       fontWeight: '400',
// // // //       marginBottom: '20px',
// // // //       color: 'white',
// // // //     },
// // // //     monthSelector: {
// // // //       width: '100%',
// // // //       padding: '12px 15px',
// // // //       fontSize: '1rem',
// // // //       border: 'none',
// // // //       borderRadius: '0',
// // // //       backgroundColor: 'white',
// // // //       color: '#333',
// // // //       cursor: 'pointer',
// // // //       marginBottom: '20px',
// // // //     },
// // // //     calendarContainer: {
// // // //       backgroundColor: '#3d5a7d',
// // // //       padding: '0',
// // // //       overflow: 'hidden',
// // // //       border: '2px solid #5c7a9e',
// // // //     },
// // // //     calendarHeader: {
// // // //       backgroundColor: '#3d5a7d',
// // // //       padding: '15px',
// // // //       textAlign: 'center',
// // // //       fontSize: '1.3rem',
// // // //       fontWeight: '500',
// // // //       borderBottom: '2px solid #5c7a9e',
// // // //       color: 'white',
// // // //     },
// // // //     calendarTable: {
// // // //       width: '100%',
// // // //       borderCollapse: 'collapse',
// // // //     },
// // // //     calendarHeaderRow: {
// // // //       backgroundColor: '#3d5a7d',
// // // //     },
// // // //     calendarHeaderCell: {
// // // //       padding: '12px 10px',
// // // //       textAlign: 'center',
// // // //       fontWeight: '700',
// // // //       fontSize: '1rem',
// // // //       color: 'white',
// // // //       border: '1px solid #5c7a9e',
// // // //       backgroundColor: '#3d5a7d',
// // // //     },
// // // //     calendarCell: {
// // // //       padding: '20px 10px',
// // // //       textAlign: 'center',
// // // //       fontSize: '1.05rem',
// // // //       border: '1px solid #5c7a9e',
// // // //       backgroundColor: '#4a6484',
// // // //       color: 'white',
// // // //       cursor: 'pointer',
// // // //       transition: 'background-color 0.2s',
// // // //     },
// // // //     emptyCell: {
// // // //       padding: '20px 10px',
// // // //       border: '1px solid #5c7a9e',
// // // //       backgroundColor: '#3d5a7d',
// // // //     },
// // // //     currentDay: {
// // // //       backgroundColor: '#5a7a9d',
// // // //       fontWeight: 'bold',
// // // //     },
// // // //     navigationContainer: {
// // // //       padding: '15px 20px',
// // // //       backgroundColor: '#3d5a7d',
// // // //       borderTop: '2px solid #5c7a9e',
// // // //     },
// // // //     navButton: {
// // // //       backgroundColor: 'transparent',
// // // //       color: 'white',
// // // //       border: 'none',
// // // //       fontSize: '1rem',
// // // //       cursor: 'pointer',
// // // //       padding: '5px 10px',
// // // //       transition: 'opacity 0.2s',
// // // //     },
// // // //     searchSection: {
// // // //       marginTop: '30px',
// // // //     },
// // // //     searchContainer: {
// // // //       display: 'flex',
// // // //       alignItems: 'center',
// // // //       backgroundColor: 'white',
// // // //       borderRadius: '50px',
// // // //       overflow: 'hidden',
// // // //       boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
// // // //     },
// // // //     searchInput: {
// // // //       flex: '1',
// // // //       padding: '14px 25px',
// // // //       border: 'none',
// // // //       outline: 'none',
// // // //       fontSize: '1rem',
// // // //       color: '#333',
// // // //       borderRadius: '50px 0 0 50px',
// // // //     },
// // // //     searchButton: {
// // // //       backgroundColor: '#f39c12',
// // // //       color: 'white',
// // // //       border: 'none',
// // // //       padding: '14px 40px',
// // // //       fontSize: '1rem',
// // // //       fontWeight: '600',
// // // //       cursor: 'pointer',
// // // //       transition: 'background-color 0.2s',
// // // //       borderRadius: '0 50px 50px 0',
// // // //     },
// // // //     snapshotsSection: {
// // // //       marginTop: '0',
// // // //     },
// // // //     imageContainer: {
// // // //       backgroundColor: 'white',
// // // //       padding: '15px',
// // // //       boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
// // // //       marginTop: '20px',
// // // //     },
// // // //     image: {
// // // //       width: '100%',
// // // //       height: 'auto',
// // // //       display: 'block',
// // // //     },
// // // //     // Responsive styles
// // // //     '@media (max-width: 1024px)': {
// // // //       contentWrapper: {
// // // //         gridTemplateColumns: '1fr',
// // // //         gap: '40px',
// // // //       },
// // // //     },
// // // //     '@media (max-width: 768px)': {
// // // //       mainContainer: {
// // // //         padding: '20px 15px',
// // // //       },
// // // //       sectionTitle: {
// // // //         fontSize: '1.3rem',
// // // //       },
// // // //       calendarHeader: {
// // // //         fontSize: '1.1rem',
// // // //         padding: '12px',
// // // //       },
// // // //       calendarCell: {
// // // //         padding: '15px 8px',
// // // //         fontSize: '0.95rem',
// // // //       },
// // // //       calendarHeaderCell: {
// // // //         padding: '10px 8px',
// // // //         fontSize: '0.9rem',
// // // //       },
// // // //       searchButton: {
// // // //         padding: '14px 30px',
// // // //       },
// // // //     },
// // // //     '@media (max-width: 480px)': {
// // // //       calendarCell: {
// // // //         padding: '12px 5px',
// // // //         fontSize: '0.9rem',
// // // //       },
// // // //       calendarHeaderCell: {
// // // //         padding: '8px 5px',
// // // //         fontSize: '0.85rem',
// // // //       },
// // // //       searchInput: {
// // // //         padding: '12px 20px',
// // // //         fontSize: '0.9rem',
// // // //       },
// // // //       searchButton: {
// // // //         padding: '12px 25px',
// // // //         fontSize: '0.95rem',
// // // //       },
// // // //     },
// // // //   };

// // // //   // Calendar data for February 2026
// // // //   const daysOfWeek = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  
// // // //   // February 2026 starts on Sunday (index 6)
// // // //   const calendarWeeks = [
// // // //     ['', '', '', '', '', '', 1],
// // // //     [2, 3, 4, 5, 6, 7, 8],
// // // //     [9, 10, 11, 12, 13, 14, 15],
// // // //     [16, 17, 18, 19, 20, 21, 22],
// // // //     [23, 24, 25, 26, 27, 28, ''],
// // // //   ];

// // // //   const currentDay = 11;

// // // //   const handleSearch = () => {
// // // //     console.log('Searching for:', searchQuery);
// // // //     // Add search functionality here
// // // //   };

// // // //   const handleKeyPress = (e) => {
// // // //     if (e.key === 'Enter') {
// // // //       handleSearch();
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div style={styles.pageContainer}>
// // // //       <div style={styles.mainContainer}>
// // // //         <div style={styles.contentWrapper}>
// // // //           {/* Left Section - Archives */}
// // // //           <div style={styles.leftSection}>
// // // //             <div>
// // // //               <h1 style={styles.sectionTitle}>Archives</h1>
              
// // // //               <select style={styles.monthSelector}>
// // // //                 <option>Select Month</option>
// // // //                 <option>January 2026</option>
// // // //                 <option selected>February 2026</option>
// // // //                 <option>March 2026</option>
// // // //                 <option>April 2026</option>
// // // //                 <option>May 2026</option>
// // // //                 <option>June 2026</option>
// // // //                 <option>July 2026</option>
// // // //                 <option>August 2026</option>
// // // //                 <option>September 2026</option>
// // // //                 <option>October 2026</option>
// // // //                 <option>November 2026</option>
// // // //                 <option>December 2026</option>
// // // //               </select>

// // // //               <div style={styles.calendarContainer}>
// // // //                 <div style={styles.calendarHeader}>
// // // //                   February 2026
// // // //                 </div>
                
// // // //                 <table style={styles.calendarTable}>
// // // //                   <thead>
// // // //                     <tr style={styles.calendarHeaderRow}>
// // // //                       {daysOfWeek.map((day, index) => (
// // // //                         <th key={index} style={styles.calendarHeaderCell}>
// // // //                           {day}
// // // //                         </th>
// // // //                       ))}
// // // //                     </tr>
// // // //                   </thead>
// // // //                   <tbody>
// // // //                     {calendarWeeks.map((week, weekIndex) => (
// // // //                       <tr key={weekIndex}>
// // // //                         {week.map((day, dayIndex) => (
// // // //                           <td
// // // //                             key={dayIndex}
// // // //                             style={{
// // // //                               ...(day === '' ? styles.emptyCell : styles.calendarCell),
// // // //                               ...(day === currentDay ? styles.currentDay : {}),
// // // //                             }}
// // // //                           >
// // // //                             {day}
// // // //                           </td>
// // // //                         ))}
// // // //                       </tr>
// // // //                     ))}
// // // //                   </tbody>
// // // //                 </table>
                
// // // //                 <div style={styles.navigationContainer}>
// // // //                   <button 
// // // //                     style={styles.navButton}
// // // //                     onMouseOver={(e) => e.target.style.opacity = '0.7'}
// // // //                     onMouseOut={(e) => e.target.style.opacity = '1'}
// // // //                   >
// // // //                     « Sep
// // // //                   </button>
// // // //                 </div>
// // // //               </div>
// // // //             </div>

// // // //             {/* Search Section */}
// // // //             <div style={styles.searchSection}>
// // // //               <h2 style={styles.sectionTitle}>Search Me</h2>
// // // //               <div style={styles.searchContainer}>
// // // //                 <input
// // // //                   type="text"
// // // //                   placeholder="Search..."
// // // //                   style={styles.searchInput}
// // // //                   value={searchQuery}
// // // //                   onChange={(e) => setSearchQuery(e.target.value)}
// // // //                   onKeyPress={handleKeyPress}
// // // //                 />
// // // //                 <button 
// // // //                   style={styles.searchButton}
// // // //                   onClick={handleSearch}
// // // //                   onMouseOver={(e) => e.target.style.backgroundColor = '#e67e22'}
// // // //                   onMouseOut={(e) => e.target.style.backgroundColor = '#f39c12'}
// // // //                 >
// // // //                   Search
// // // //                 </button>
// // // //               </div>
// // // //             </div>
// // // //           </div>

// // // //           {/* Right Section - Snapshots */}
// // // //           <div style={styles.rightSection}>
// // // //             <h1 style={styles.sectionTitle}>Snapshots</h1>
// // // //             <div style={styles.imageContainer}>
// // // //               <img
// // // //                 src={snapshotImage}
// // // //                 alt="Group photo snapshot"
// // // //                 style={styles.image}
// // // //               />
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Archives;
// // // import React, { useState } from 'react';
// // // import snapshotImage from '../assets/lat-1200x400.jpg';

// // // const Archives = () => {
// // //   const [searchQuery, setSearchQuery] = useState('');

// // //   // Calendar data for February 2026
// // //   const daysOfWeek = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  
// // //   // February 2026 starts on Sunday (index 6)
// // //   const calendarWeeks = [
// // //     ['', '', '', '', '', '', 1],
// // //     [2, 3, 4, 5, 6, 7, 8],
// // //     [9, 10, 11, 12, 13, 14, 15],
// // //     [16, 17, 18, 19, 20, 21, 22],
// // //     [23, 24, 25, 26, 27, 28, ''],
// // //   ];

// // //   const currentDay = 11;

// // //   const handleSearch = () => {
// // //     console.log('Searching for:', searchQuery);
// // //     // Add search functionality here
// // //   };

// // //   const handleKeyPress = (e) => {
// // //     if (e.key === 'Enter') {
// // //       handleSearch();
// // //     }
// // //   };

// // //   // Internal CSS styles
// // //   const styles = `
// // //     .archives-page {
// // //       min-height: 100vh;
// // //       background-color: #3d5a7d;
// // //       color: white;
// // //       padding: 0;
// // //       margin: 0;
// // //       font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
// // //     }

// // //     .archives-container {
// // //       max-width: 1000px;
// // //       margin: 0 auto;
// // //       padding: 30px 20px;
// // //     }

// // //     .content-wrapper {
// // //       display: grid;
// // //       grid-template-columns: 1fr 1fr;
// // //       gap: 40px;
// // //       align-items: start;
// // //     }

// // //     .left-section {
// // //       display: flex;
// // //       flex-direction: column;
// // //       gap: 20px;
// // //     }

// // //     .right-section {
// // //       display: flex;
// // //       flex-direction: column;
// // //     }

// // //     .section-title {
// // //       font-size: 1.5rem;
// // //       font-weight: 400;
// // //       margin-bottom: 20px;
// // //       color: white;
// // //       margin-top: 0;
// // //     }

// // //     .month-selector {
// // //       width: 100%;
// // //       padding: 12px 15px;
// // //       font-size: 1rem;
// // //       border: none;
// // //       border-radius: 0;
// // //       background-color: white;
// // //       color: #333;
// // //       cursor: pointer;
// // //       margin-bottom: 20px;
// // //     }

// // //     .calendar-container {
// // //       background-color: #3d5a7d;
// // //       padding: 0;
// // //       overflow: hidden;
// // //       border: 2px solid #5c7a9e;
// // //     }

// // //     .calendar-header {
// // //       background-color: #3d5a7d;
// // //       padding: 15px;
// // //       text-align: center;
// // //       font-size: 1.3rem;
// // //       font-weight: 500;
// // //       border-bottom: 2px solid #5c7a9e;
// // //       color: white;
// // //     }

// // //     .calendar-table {
// // //       width: 100%;
// // //       border-collapse: collapse;
// // //     }

// // //     .calendar-header-row {
// // //       background-color: #3d5a7d;
// // //     }

// // //     .calendar-header-cell {
// // //       padding: 12px 10px;
// // //       text-align: center;
// // //       font-weight: 700;
// // //       font-size: 1rem;
// // //       color: white;
// // //       border: 1px solid #5c7a9e;
// // //       background-color: #3d5a7d;
// // //     }

// // //     .calendar-cell {
// // //       padding: 20px 10px;
// // //       text-align: center;
// // //       font-size: 1.05rem;
// // //       border: 1px solid #5c7a9e;
// // //       background-color: #4a6484;
// // //       color: white;
// // //       cursor: pointer;
// // //       transition: background-color 0.2s;
// // //     }

// // //     .calendar-cell:hover {
// // //       background-color: #5a7a9d;
// // //     }

// // //     .empty-cell {
// // //       padding: 20px 10px;
// // //       border: 1px solid #5c7a9e;
// // //       background-color: #3d5a7d;
// // //       cursor: default;
// // //     }

// // //     .current-day {
// // //       background-color: #5a7a9d;
// // //       font-weight: bold;
// // //     }

// // //     .navigation-container {
// // //       padding: 15px 20px;
// // //       background-color: #3d5a7d;
// // //       border-top: 2px solid #5c7a9e;
// // //     }

// // //     .nav-button {
// // //       background-color: transparent;
// // //       color: white;
// // //       border: none;
// // //       font-size: 1rem;
// // //       cursor: pointer;
// // //       padding: 5px 10px;
// // //       transition: opacity 0.2s;
// // //     }

// // //     .nav-button:hover {
// // //       opacity: 0.7;
// // //     }

// // //     .search-section {
// // //       margin-top: 30px;
// // //     }

// // //     .search-container {
// // //       display: flex;
// // //       align-items: center;
// // //       background-color: white;
// // //       border-radius: 50px;
// // //       overflow: hidden;
// // //       box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
// // //     }

// // //     .search-input {
// // //       flex: 1;
// // //       padding: 14px 25px;
// // //       border: none;
// // //       outline: none;
// // //       font-size: 1rem;
// // //       color: #333;
// // //       border-radius: 50px 0 0 50px;
// // //     }

// // //     .search-input::placeholder {
// // //       color: #999;
// // //     }

// // //     .search-button {
// // //       background-color: #f39c12;
// // //       color: white;
// // //       border: none;
// // //       padding: 14px 40px;
// // //       font-size: 1rem;
// // //       font-weight: 600;
// // //       cursor: pointer;
// // //       transition: background-color 0.2s;
// // //       border-radius: 0 50px 50px 0;
// // //     }

// // //     .search-button:hover {
// // //       background-color: #e67e22;
// // //     }

// // //     .image-container {
// // //       background-color: white;
// // //       padding: 15px;
// // //       box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
// // //       margin-top: 20px;
// // //     }

// // //     .snapshot-image {
// // //       width: 100%;
// // //       height: auto;
// // //       display: block;
// // //     }

// // //     /* Tablet and below */
// // //     @media (max-width: 1024px) {
// // //       .content-wrapper {
// // //         grid-template-columns: 1fr;
// // //         gap: 40px;
// // //       }
// // //     }

// // //     /* Mobile landscape and below */
// // //     @media (max-width: 768px) {
// // //       .archives-container {
// // //         padding: 20px 15px;
// // //       }

// // //       .section-title {
// // //         font-size: 1.3rem;
// // //       }

// // //       .calendar-header {
// // //         font-size: 1.1rem;
// // //         padding: 12px;
// // //       }

// // //       .calendar-cell {
// // //         padding: 15px 8px;
// // //         font-size: 0.95rem;
// // //       }

// // //       .calendar-header-cell {
// // //         padding: 10px 8px;
// // //         font-size: 0.9rem;
// // //       }

// // //       .search-button {
// // //         padding: 14px 30px;
// // //       }
// // //     }

// // //     /* Mobile portrait */
// // //     @media (max-width: 480px) {
// // //       .archives-container {
// // //         padding: 15px 10px;
// // //       }

// // //       .section-title {
// // //         font-size: 1.2rem;
// // //         margin-bottom: 15px;
// // //       }

// // //       .month-selector {
// // //         padding: 10px 12px;
// // //         font-size: 0.9rem;
// // //       }

// // //       .calendar-header {
// // //         font-size: 1rem;
// // //         padding: 10px;
// // //       }

// // //       .calendar-cell {
// // //         padding: 12px 5px;
// // //         font-size: 0.9rem;
// // //       }

// // //       .empty-cell {
// // //         padding: 12px 5px;
// // //       }

// // //       .calendar-header-cell {
// // //         padding: 8px 5px;
// // //         font-size: 0.85rem;
// // //       }

// // //       .search-input {
// // //         padding: 12px 20px;
// // //         font-size: 0.9rem;
// // //       }

// // //       .search-button {
// // //         padding: 12px 25px;
// // //         font-size: 0.95rem;
// // //       }

// // //       .navigation-container {
// // //         padding: 12px 15px;
// // //       }

// // //       .nav-button {
// // //         font-size: 0.9rem;
// // //       }
// // //     }

// // //     /* Small mobile devices */
// // //     @media (max-width: 360px) {
// // //       .archives-container {
// // //         padding: 12px 8px;
// // //       }

// // //       .section-title {
// // //         font-size: 1.1rem;
// // //       }

// // //       .calendar-cell {
// // //         padding: 10px 3px;
// // //         font-size: 0.85rem;
// // //       }

// // //       .empty-cell {
// // //         padding: 10px 3px;
// // //       }

// // //       .calendar-header-cell {
// // //         padding: 8px 3px;
// // //         font-size: 0.8rem;
// // //       }

// // //       .search-input {
// // //         padding: 10px 15px;
// // //         font-size: 0.85rem;
// // //       }

// // //       .search-button {
// // //         padding: 10px 20px;
// // //         font-size: 0.9rem;
// // //       }
// // //     }
// // //   `;

// // //   return (
// // //     <>
// // //       <style>{styles}</style>
// // //       <div className="archives-page">
// // //         <div className="archives-container">
// // //           <div className="content-wrapper">
// // //             {/* Left Section - Archives */}
// // //             <div className="left-section">
// // //               <div>
// // //                 <h1 className="section-title">Archives</h1>
                
// // //                 <select className="month-selector">
// // //                   <option>Select Month</option>
// // //                   <option>January 2026</option>
// // //                   <option defaultValue>February 2026</option>
// // //                   <option>March 2026</option>
// // //                   <option>April 2026</option>
// // //                   <option>May 2026</option>
// // //                   <option>June 2026</option>
// // //                   <option>July 2026</option>
// // //                   <option>August 2026</option>
// // //                   <option>September 2026</option>
// // //                   <option>October 2026</option>
// // //                   <option>November 2026</option>
// // //                   <option>December 2026</option>
// // //                 </select>

// // //                 <div className="calendar-container">
// // //                   <div className="calendar-header">
// // //                     February 2026
// // //                   </div>
                  
// // //                   <table className="calendar-table">
// // //                     <thead>
// // //                       <tr className="calendar-header-row">
// // //                         {daysOfWeek.map((day, index) => (
// // //                           <th key={index} className="calendar-header-cell">
// // //                             {day}
// // //                           </th>
// // //                         ))}
// // //                       </tr>
// // //                     </thead>
// // //                     <tbody>
// // //                       {calendarWeeks.map((week, weekIndex) => (
// // //                         <tr key={weekIndex}>
// // //                           {week.map((day, dayIndex) => (
// // //                             <td
// // //                               key={dayIndex}
// // //                               className={`calendar-cell ${day === '' ? 'empty-cell' : ''} ${day === currentDay ? 'current-day' : ''}`}
// // //                             >
// // //                               {day}
// // //                             </td>
// // //                           ))}
// // //                         </tr>
// // //                       ))}
// // //                     </tbody>
// // //                   </table>
                  
// // //                   <div className="navigation-container">
// // //                     <button className="nav-button">
// // //                       « Sep
// // //                     </button>
// // //                   </div>
// // //                 </div>
// // //               </div>

// // //               {/* Search Section */}
// // //               <div className="search-section">
// // //                 <h2 className="section-title">Search Me</h2>
// // //                 <div className="search-container">
// // //                   <input
// // //                     type="text"
// // //                     placeholder="Search..."
// // //                     className="search-input"
// // //                     value={searchQuery}
// // //                     onChange={(e) => setSearchQuery(e.target.value)}
// // //                     onKeyPress={handleKeyPress}
// // //                   />
// // //                   <button 
// // //                     className="search-button"
// // //                     onClick={handleSearch}
// // //                   >
// // //                     Search
// // //                   </button>
// // //                 </div>
// // //               </div>
// // //             </div>

// // //             {/* Right Section - Snapshots */}
// // //             <div className="right-section">
// // //               <h1 className="section-title">Snapshots</h1>
// // //               <div className="image-container">
// // //                 <img
// // //                   src={snapshotImage}
// // //                   alt="Group photo snapshot"
// // //                   className="snapshot-image"
// // //                 />
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </>
// // //   );
// // // };

// // // export default Archives;
// // import React, { useState } from 'react';
// // import snapshotImage from '../assets/lat-1200x400.jpg';

// // const Archives = () => {
// //   const [searchQuery, setSearchQuery] = useState('');

// //   // Calendar data for February 2026
// //   const daysOfWeek = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  
// //   // February 2026 starts on Sunday (index 6)
// //   const calendarWeeks = [
// //     ['', '', '', '', '', '', 1],
// //     [2, 3, 4, 5, 6, 7, 8],
// //     [9, 10, 11, 12, 13, 14, 15],
// //     [16, 17, 18, 19, 20, 21, 22],
// //     [23, 24, 25, 26, 27, 28, ''],
// //   ];

// //   const currentDay = 11;

// //   const handleSearch = () => {
// //     console.log('Searching for:', searchQuery);
// //     // Add search functionality here
// //   };

// //   const handleKeyPress = (e) => {
// //     if (e.key === 'Enter') {
// //       handleSearch();
// //     }
// //   };

// //   // Internal CSS styles
// //   const styles = `
// //     .archives-page {
// //       min-height: 100vh;
// //       background-color: #3d5a7d;
// //       color: white;
// //       padding: 0;
// //       margin: 0;
// //       font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
// //     }

// //     .archives-container {
// //       max-width: 1000px;
// //       margin: 0 auto;
// //       padding: 30px 20px;
// //     }

// //     .content-wrapper {
// //       display: grid;
// //       grid-template-columns: 1fr 1fr;
// //       gap: 40px;
// //       align-items: start;
// //     }

// //     .left-section {
// //       display: flex;
// //       flex-direction: column;
// //       gap: 20px;
// //     }

// //     .right-section {
// //       display: flex;
// //       flex-direction: column;
// //     }

// //     .section-title {
// //       font-size: 1.5rem;
// //       font-weight: 400;
// //       margin-bottom: 20px;
// //       color: white;
// //       margin-top: 0;
// //     }

// //     .month-selector {
// //       width: 100%;
// //       padding: 12px 15px;
// //       font-size: 1rem;
// //       border: none;
// //       border-radius: 0;
// //       background-color: white;
// //       color: #333;
// //       cursor: pointer;
// //       margin-bottom: 20px;
// //     }

// //     .calendar-container {
// //       background-color: #3d5a7d;
// //       padding: 0;
// //       overflow: hidden;
// //       border: 2px solid #5c7a9e;
// //     }

// //     .calendar-header {
// //       background-color: #3d5a7d;
// //       padding: 15px;
// //       text-align: center;
// //       font-size: 1.3rem;
// //       font-weight: 500;
// //       border-bottom: 2px solid #5c7a9e;
// //       color: white;
// //     }

// //     .calendar-table {
// //       width: 100%;
// //       border-collapse: collapse;
// //     }

// //     .calendar-header-row {
// //       background-color: #3d5a7d;
// //     }

// //     .calendar-header-cell {
// //       padding: 12px 10px;
// //       text-align: center;
// //       font-weight: 700;
// //       font-size: 1rem;
// //       color: white;
// //       border: 1px solid #5c7a9e;
// //       background-color: #3d5a7d;
// //     }

// //     .calendar-cell {
// //       padding: 20px 10px;
// //       text-align: center;
// //       font-size: 1.05rem;
// //       border: 1px solid #5c7a9e;
// //       background-color: #4a6484;
// //       color: white;
// //       cursor: pointer;
// //       transition: background-color 0.2s;
// //     }

// //     .calendar-cell:hover {
// //       background-color: #5a7a9d;
// //     }

// //     .empty-cell {
// //       padding: 20px 10px;
// //       border: 1px solid #5c7a9e;
// //       background-color: #3d5a7d;
// //       cursor: default;
// //     }

// //     .current-day {
// //       background-color: #5a7a9d;
// //       font-weight: bold;
// //     }

// //     .navigation-container {
// //       padding: 15px 20px;
// //       background-color: #3d5a7d;
// //       border-top: 2px solid #5c7a9e;
// //     }

// //     .nav-button {
// //       background-color: transparent;
// //       color: white;
// //       border: none;
// //       font-size: 1rem;
// //       cursor: pointer;
// //       padding: 5px 10px;
// //       transition: opacity 0.2s;
// //     }

// //     .nav-button:hover {
// //       opacity: 0.7;
// //     }

// //     .search-section {
// //       margin-top: 30px;
// //     }

// //     .search-container {
// //       display: flex;
// //       align-items: center;
// //       background-color: white;
// //       border-radius: 50px;
// //       overflow: hidden;
// //       box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
// //     }

// //     .search-input {
// //       flex: 1;
// //       padding: 14px 25px;
// //       border: none;
// //       outline: none;
// //       font-size: 1rem;
// //       color: #333;
// //       border-radius: 50px 0 0 50px;
// //     }

// //     .search-input::placeholder {
// //       color: #999;
// //     }

// //     .search-button {
// //       background-color: #f39c12;
// //       color: white;
// //       border: none;
// //       padding: 14px 40px;
// //       font-size: 1rem;
// //       font-weight: 600;
// //       cursor: pointer;
// //       transition: background-color 0.2s;
// //       border-radius: 0 50px 50px 0;
// //     }

// //     .search-button:hover {
// //       background-color: #e67e22;
// //     }

// //     .image-container {
// //       background-color: white;
// //       padding: 15px;
// //       box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
// //       margin-top: 20px;
// //     }

// //     .snapshot-image {
// //       width: 100%;
// //       height: auto;
// //       display: block;
// //     }

// //     /* Tablet and below */
// //     @media (max-width: 1024px) {
// //       .content-wrapper {
// //         grid-template-columns: 1fr;
// //         gap: 40px;
// //       }
// //     }

// //     /* Mobile landscape and below */
// //     @media (max-width: 768px) {
// //       .archives-container {
// //         padding: 20px 15px;
// //       }

// //       .section-title {
// //         font-size: 1.3rem;
// //       }

// //       .calendar-header {
// //         font-size: 1.1rem;
// //         padding: 12px;
// //       }

// //       .calendar-cell {
// //         padding: 15px 8px;
// //         font-size: 0.95rem;
// //       }

// //       .calendar-header-cell {
// //         padding: 10px 8px;
// //         font-size: 0.9rem;
// //       }

// //       .search-button {
// //         padding: 14px 30px;
// //       }
// //     }

// //     /* Mobile portrait */
// //     @media (max-width: 480px) {
// //       .archives-container {
// //         padding: 15px 10px;
// //       }

// //       .section-title {
// //         font-size: 1.2rem;
// //         margin-bottom: 15px;
// //       }

// //       .month-selector {
// //         padding: 10px 12px;
// //         font-size: 0.9rem;
// //       }

// //       .calendar-header {
// //         font-size: 1rem;
// //         padding: 10px;
// //       }

// //       .calendar-cell {
// //         padding: 12px 5px;
// //         font-size: 0.9rem;
// //       }

// //       .empty-cell {
// //         padding: 12px 5px;
// //       }

// //       .calendar-header-cell {
// //         padding: 8px 5px;
// //         font-size: 0.85rem;
// //       }

// //       .search-input {
// //         padding: 12px 20px;
// //         font-size: 0.9rem;
// //       }

// //       .search-button {
// //         padding: 12px 25px;
// //         font-size: 0.95rem;
// //       }

// //       .navigation-container {
// //         padding: 12px 15px;
// //       }

// //       .nav-button {
// //         font-size: 0.9rem;
// //       }
// //     }

// //     /* Small mobile devices */
// //     @media (max-width: 360px) {
// //       .archives-container {
// //         padding: 12px 8px;
// //       }

// //       .section-title {
// //         font-size: 1.1rem;
// //       }

// //       .calendar-cell {
// //         padding: 10px 3px;
// //         font-size: 0.85rem;
// //       }

// //       .empty-cell {
// //         padding: 10px 3px;
// //       }

// //       .calendar-header-cell {
// //         padding: 8px 3px;
// //         font-size: 0.8rem;
// //       }

// //       .search-input {
// //         padding: 10px 15px;
// //         font-size: 0.85rem;
// //       }

// //       .search-button {
// //         padding: 10px 20px;
// //         font-size: 0.9rem;
// //       }
// //     }
// //   `;

// //   return (
// //     <>
// //       <style>{styles}</style>
// //       <div className="archives-page">
// //         <div className="archives-container">
// //           <div className="content-wrapper">
// //             {/* Left Section - Archives */}
// //             <div className="left-section">
// //               <div>
// //                 <h1 className="section-title">Archives</h1>
                
// //                 <select className="month-selector">
// //                   <option>Select Month</option>
// //                   <option>January 2026</option>
// //                   <option defaultValue>February 2026</option>
// //                   <option>March 2026</option>
// //                   <option>April 2026</option>
// //                   <option>May 2026</option>
// //                   <option>June 2026</option>
// //                   <option>July 2026</option>
// //                   <option>August 2026</option>
// //                   <option>September 2026</option>
// //                   <option>October 2026</option>
// //                   <option>November 2026</option>
// //                   <option>December 2026</option>
// //                 </select>

// //                 <div className="calendar-container">
// //                   <div className="calendar-header">
// //                     February 2026
// //                   </div>
                  
// //                   <table className="calendar-table">
// //                     <thead>
// //                       <tr className="calendar-header-row">
// //                         {daysOfWeek.map((day, index) => (
// //                           <th key={index} className="calendar-header-cell">
// //                             {day}
// //                           </th>
// //                         ))}
// //                       </tr>
// //                     </thead>
// //                     <tbody>
// //                       {calendarWeeks.map((week, weekIndex) => (
// //                         <tr key={weekIndex}>
// //                           {week.map((day, dayIndex) => (
// //                             <td
// //                               key={dayIndex}
// //                               className={`calendar-cell ${day === '' ? 'empty-cell' : ''} ${day === currentDay ? 'current-day' : ''}`}
// //                             >
// //                               {day}
// //                             </td>
// //                           ))}
// //                         </tr>
// //                       ))}
// //                     </tbody>
// //                   </table>
                  
// //                   <div className="navigation-container">
// //                     <button className="nav-button">
// //                       « Sep
// //                     </button>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Search Section */}
// //               <div className="search-section">
// //                 <h2 className="section-title">Search Me</h2>
// //                 <div className="search-container">
// //                   <input
// //                     type="text"
// //                     placeholder="Search..."
// //                     className="search-input"
// //                     value={searchQuery}
// //                     onChange={(e) => setSearchQuery(e.target.value)}
// //                     onKeyPress={handleKeyPress}
// //                   />
// //                   <button 
// //                     className="search-button"
// //                     onClick={handleSearch}
// //                   >
// //                     Search
// //                   </button>
// //                 </div>
// //               </div>
// //             </div>

// //             {/* Right Section - Snapshots */}
// //             <div className="right-section">
// //               <h1 className="section-title">Snapshots</h1>
// //               <div className="image-container">
// //                 <img
// //                   src={snapshotImage}
// //                   alt="Group photo snapshot"
// //                   className="snapshot-image"
// //                 />
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </>
// //   );
// // };

// // export default Archives;
// import React, { useState } from 'react';
// import snapshotImage from '../assets/lat-1200x400.jpg';

// const Archives = () => {
//   const [searchQuery, setSearchQuery] = useState('');

//   // Calendar data for February 2026
//   const daysOfWeek = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  
//   // February 2026 starts on Sunday (index 6)
//   const calendarWeeks = [
//     ['', '', '', '', '', '', 1],
//     [2, 3, 4, 5, 6, 7, 8],
//     [9, 10, 11, 12, 13, 14, 15],
//     [16, 17, 18, 19, 20, 21, 22],
//     [23, 24, 25, 26, 27, 28, ''],
//   ];

//   const currentDay = 11;

//   const handleSearch = () => {
//     console.log('Searching for:', searchQuery);
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === 'Enter') {
//       handleSearch();
//     }
//   };

//   // Internal CSS - Exact match to the design
//   const styles = `
//     * {
//       box-sizing: border-box;
//     }

//     .archives-page {
//       min-height: 100vh;
//       background-color: #3d5a7d;
//       color: white;
//       padding: 0;
//       margin: 0;
//       font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
//     }

//     .archives-container {
//       max-width: 1200px;
//       margin: 0 auto;
//       padding: 40px 20px;
//     }

//     .content-wrapper {
//       display: grid;
//       grid-template-columns: 1fr 1fr;
//       gap: 60px;
//       align-items: start;
//     }

//     .left-section {
//       display: flex;
//       flex-direction: column;
//     }

//     .right-section {
//       display: flex;
//       flex-direction: column;
//     }

//     .section-title {
//       font-size: 1.5rem;
//       font-weight: 300;
//       margin: 0 0 25px 0;
//       color: white;
//       letter-spacing: 0.5px;
//     }

//     .month-selector {
//       width: 100%;
//       padding: 12px 15px;
//       font-size: 0.95rem;
//       border: none;
//       border-radius: 0;
//       background-color: white;
//       color: #333;
//       cursor: pointer;
//       margin-bottom: 20px;
//       font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
//     }

//     .calendar-container {
//       background-color: #3d5a7d;
//       padding: 0;
//       overflow: hidden;
//       border: 2px solid #5c7a9e;
//     }

//     .calendar-header {
//       background-color: #3d5a7d;
//       padding: 15px;
//       text-align: center;
//       font-size: 1.25rem;
//       font-weight: 400;
//       border-bottom: 2px solid #5c7a9e;
//       color: white;
//       letter-spacing: 0.5px;
//     }

//     .calendar-table {
//       width: 100%;
//       border-collapse: collapse;
//     }

//     .calendar-header-row {
//       background-color: #3d5a7d;
//     }

//     .calendar-header-cell {
//       padding: 12px 10px;
//       text-align: center;
//       font-weight: 700;
//       font-size: 1rem;
//       color: white;
//       border: 1px solid #5c7a9e;
//       background-color: #3d5a7d;
//     }

//     .calendar-cell {
//       padding: 18px 10px;
//       text-align: center;
//       font-size: 1rem;
//       border: 1px solid #5c7a9e;
//       background-color: #4a6484;
//       color: white;
//       cursor: pointer;
//       transition: background-color 0.2s;
//       font-weight: 400;
//     }

//     .calendar-cell:hover {
//       background-color: #5a7a9d;
//     }

//     .empty-cell {
//       padding: 18px 10px;
//       border: 1px solid #5c7a9e;
//       background-color: #3d5a7d;
//       cursor: default;
//     }

//     .current-day {
//       background-color: #5a7a9d;
//       font-weight: 600;
//     }

//     .navigation-container {
//       padding: 15px 20px;
//       background-color: #3d5a7d;
//       border-top: 2px solid #5c7a9e;
//     }

//     .nav-button {
//       background-color: transparent;
//       color: white;
//       border: none;
//       font-size: 1rem;
//       cursor: pointer;
//       padding: 5px 10px;
//       transition: opacity 0.2s;
//       font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
//     }

//     .nav-button:hover {
//       opacity: 0.7;
//     }

//     .search-section {
//       margin-top: 40px;
//     }

//     .search-container {
//       display: flex;
//       align-items: stretch;
//       background-color: white;
//       border-radius: 50px;
//       overflow: hidden;
//       box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
//     }

//     .search-input {
//       flex: 1;
//       padding: 14px 25px;
//       border: none;
//       outline: none;
//       font-size: 0.95rem;
//       color: #666;
//       background-color: white;
//       font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
//     }

//     .search-input::placeholder {
//       color: #999;
//     }

//     .search-button {
//       background-color: #f39c12;
//       color: white;
//       border: none;
//       padding: 14px 35px;
//       font-size: 1rem;
//       font-weight: 600;
//       cursor: pointer;
//       transition: background-color 0.2s;
//       font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
//     }

//     .search-button:hover {
//       background-color: #e67e22;
//     }

//     .image-container {
//       background-color: white;
//       padding: 15px;
//       box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
//       margin-top: 20px;
//     }

//     .snapshot-image {
//       width: 100%;
//       height: auto;
//       display: block;
//     }

//     /* Responsive breakpoints */
//     @media (max-width: 1024px) {
//       .content-wrapper {
//         grid-template-columns: 1fr;
//         gap: 50px;
//       }
//     }

//     @media (max-width: 768px) {
//       .archives-container {
//         padding: 30px 15px;
//       }

//       .content-wrapper {
//         gap: 40px;
//       }

//       .section-title {
//         font-size: 1.4rem;
//         margin-bottom: 20px;
//       }

//       .calendar-header {
//         font-size: 1.15rem;
//         padding: 12px;
//       }

//       .calendar-cell {
//         padding: 15px 8px;
//         font-size: 0.95rem;
//       }

//       .empty-cell {
//         padding: 15px 8px;
//       }

//       .calendar-header-cell {
//         padding: 10px 8px;
//         font-size: 0.9rem;
//       }

//       .search-section {
//         margin-top: 35px;
//       }

//       .search-button {
//         padding: 14px 30px;
//       }
//     }

//     @media (max-width: 480px) {
//       .archives-container {
//         padding: 20px 12px;
//       }

//       .section-title {
//         font-size: 1.3rem;
//         margin-bottom: 18px;
//       }

//       .month-selector {
//         padding: 10px 12px;
//         font-size: 0.9rem;
//         margin-bottom: 15px;
//       }

//       .calendar-header {
//         font-size: 1.05rem;
//         padding: 10px;
//       }

//       .calendar-cell {
//         padding: 12px 6px;
//         font-size: 0.9rem;
//       }

//       .empty-cell {
//         padding: 12px 6px;
//       }

//       .calendar-header-cell {
//         padding: 9px 6px;
//         font-size: 0.85rem;
//       }

//       .search-section {
//         margin-top: 30px;
//       }

//       .search-input {
//         padding: 12px 20px;
//         font-size: 0.9rem;
//       }

//       .search-button {
//         padding: 12px 25px;
//         font-size: 0.95rem;
//       }

//       .navigation-container {
//         padding: 12px 15px;
//       }

//       .nav-button {
//         font-size: 0.95rem;
//       }
//     }

//     @media (max-width: 360px) {
//       .archives-container {
//         padding: 15px 10px;
//       }

//       .section-title {
//         font-size: 1.2rem;
//       }

//       .calendar-cell {
//         padding: 10px 4px;
//         font-size: 0.85rem;
//       }

//       .empty-cell {
//         padding: 10px 4px;
//       }

//       .calendar-header-cell {
//         padding: 8px 4px;
//         font-size: 0.8rem;
//       }

//       .search-input {
//         padding: 10px 15px;
//         font-size: 0.85rem;
//       }

//       .search-button {
//         padding: 10px 20px;
//         font-size: 0.9rem;
//       }
//     }
//   `;

//   return (
//     <>
//       <style>{styles}</style>
//       <div className="archives-page">
//         <div className="archives-container">
//           <div className="content-wrapper">
//             {/* Left Section - Archives */}
//             <div className="left-section">
//               <div>
//                 <h1 className="section-title">Archives</h1>
                
//                 <select className="month-selector">
//                   <option>Select Month</option>
//                   <option>January 2026</option>
//                   <option defaultValue>February 2026</option>
//                   <option>March 2026</option>
//                   <option>April 2026</option>
//                   <option>May 2026</option>
//                   <option>June 2026</option>
//                   <option>July 2026</option>
//                   <option>August 2026</option>
//                   <option>September 2026</option>
//                   <option>October 2026</option>
//                   <option>November 2026</option>
//                   <option>December 2026</option>
//                 </select>

//                 <div className="calendar-container">
//                   <div className="calendar-header">
//                     February 2026
//                   </div>
                  
//                   <table className="calendar-table">
//                     <thead>
//                       <tr className="calendar-header-row">
//                         {daysOfWeek.map((day, index) => (
//                           <th key={index} className="calendar-header-cell">
//                             {day}
//                           </th>
//                         ))}
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {calendarWeeks.map((week, weekIndex) => (
//                         <tr key={weekIndex}>
//                           {week.map((day, dayIndex) => (
//                             <td
//                               key={dayIndex}
//                               className={`calendar-cell ${day === '' ? 'empty-cell' : ''} ${day === currentDay ? 'current-day' : ''}`}
//                             >
//                               {day}
//                             </td>
//                           ))}
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
                  
//                   <div className="navigation-container">
//                     <button className="nav-button">
//                       « Sep
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               {/* Search Section */}
//               <div className="search-section">
//                 <h2 className="section-title">Search Me</h2>
//                 <div className="search-container">
//                   <input
//                     type="text"
//                     placeholder="Search..."
//                     className="search-input"
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                     onKeyPress={handleKeyPress}
//                   />
//                   <button 
//                     className="search-button"
//                     onClick={handleSearch}
//                   >
//                     Search
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Right Section - Snapshots */}
//             <div className="right-section">
//               <h1 className="section-title">Snapshots</h1>
//               <div className="image-container">
//                 <img
//                   src={snapshotImage}
//                   alt="Group photo snapshot"
//                   className="snapshot-image"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Archives;
import React, { useState } from 'react';
import snapshotImage from '../assets/lat-1200x400.jpg';

const Archives = () => {
  const [searchQuery, setSearchQuery] = useState('');

  // Calendar data for February 2026
  const daysOfWeek = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  
  // February 2026 starts on Sunday (index 6)
  const calendarWeeks = [
    ['', '', '', '', '', '', 1],
    [2, 3, 4, 5, 6, 7, 8],
    [9, 10, 11, 12, 13, 14, 15],
    [16, 17, 18, 19, 20, 21, 22],
    [23, 24, 25, 26, 27, 28, ''],
  ];

  const currentDay = 11;

  const handleSearch = () => {
    console.log('Searching for:', searchQuery);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  // Internal CSS - Complete styling
  const styles = `
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      padding: 0;
    }

    .archives-page {
      min-height: 100vh;
      background-color: #3d5a7d;
      color: white;
      padding: 0;
      margin: 0;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    .archives-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 20px;
    }

    .content-wrapper {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: start;
    }

    .left-section {
      display: flex;
      flex-direction: column;
      gap: 0;
    }

    .right-section {
      display: flex;
      flex-direction: column;
    }

    .section-title {
      font-size: 1.5rem;
      font-weight: 300;
      margin: 0 0 25px 0;
      color: white;
      letter-spacing: 0.5px;
    }

    .month-selector {
      width: 100%;
      padding: 12px 15px;
      font-size: 0.95rem;
      border: none;
      border-radius: 0;
      background-color: white;
      color: #333;
      cursor: pointer;
      margin-bottom: 20px;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    .calendar-container {
      background-color: #3d5a7d;
      padding: 0;
      overflow: hidden;
      border: 2px solid #5c7a9e;
    }

    .calendar-header {
      background-color: #3d5a7d;
      padding: 15px;
      text-align: center;
      font-size: 1.25rem;
      font-weight: 400;
      border-bottom: 2px solid #5c7a9e;
      color: white;
      letter-spacing: 0.5px;
    }

    .calendar-table {
      width: 100%;
      border-collapse: collapse;
    }

    .calendar-header-row {
      background-color: #3d5a7d;
    }

    .calendar-header-cell {
      padding: 12px 10px;
      text-align: center;
      font-weight: 700;
      font-size: 1rem;
      color: white;
      border: 1px solid #5c7a9e;
      background-color: #3d5a7d;
    }

    .calendar-cell {
      padding: 18px 10px;
      text-align: center;
      font-size: 1rem;
      border: 1px solid #5c7a9e;
      background-color: #4a6484;
      color: white;
      cursor: pointer;
      transition: background-color 0.2s;
      font-weight: 400;
    }

    .calendar-cell:hover {
      background-color: #5a7a9d;
    }

    .empty-cell {
      padding: 18px 10px;
      border: 1px solid #5c7a9e;
      background-color: #3d5a7d;
      cursor: default;
    }

    .empty-cell:hover {
      background-color: #3d5a7d;
    }

    .current-day {
      background-color: #5a7a9d;
      font-weight: 600;
    }

    .navigation-container {
      padding: 15px 20px;
      background-color: #3d5a7d;
      border-top: 2px solid #5c7a9e;
    }

    .nav-button {
      background-color: transparent;
      color: white;
      border: none;
      font-size: 1rem;
      cursor: pointer;
      padding: 5px 10px;
      transition: opacity 0.2s;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    .nav-button:hover {
      opacity: 0.7;
    }

    .search-section {
      margin-top: 40px;
    }

    .search-container {
      display: flex;
      align-items: stretch;
      background-color: white;
      border-radius: 50px;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .search-input {
      flex: 1;
      padding: 14px 25px;
      border: none;
      outline: none;
      font-size: 0.95rem;
      color: #666;
      background-color: white;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    .search-input::placeholder {
      color: #999;
    }

    .search-button {
      background-color: #f39c12;
      color: white;
      border: none;
      padding: 14px 35px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.2s;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    .search-button:hover {
      background-color: #e67e22;
    }

    .image-container {
      background-color: white;
      padding: 15px;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
      margin-top: 20px;
    }

    .snapshot-image {
      width: 100%;
      height: auto;
      display: block;
    }

    /* Responsive breakpoints */
    @media (max-width: 1024px) {
      .content-wrapper {
        grid-template-columns: 1fr;
        gap: 50px;
      }
    }

    @media (max-width: 768px) {
      .archives-container {
        padding: 30px 15px;
      }

      .content-wrapper {
        gap: 40px;
      }

      .section-title {
        font-size: 1.4rem;
        margin-bottom: 20px;
      }

      .calendar-header {
        font-size: 1.15rem;
        padding: 12px;
      }

      .calendar-cell {
        padding: 15px 8px;
        font-size: 0.95rem;
      }

      .empty-cell {
        padding: 15px 8px;
      }

      .calendar-header-cell {
        padding: 10px 8px;
        font-size: 0.9rem;
      }

      .search-section {
        margin-top: 35px;
      }

      .search-button {
        padding: 14px 30px;
      }
    }

    @media (max-width: 480px) {
      .archives-container {
        padding: 20px 12px;
      }

      .section-title {
        font-size: 1.3rem;
        margin-bottom: 18px;
      }

      .month-selector {
        padding: 10px 12px;
        font-size: 0.9rem;
        margin-bottom: 15px;
      }

      .calendar-header {
        font-size: 1.05rem;
        padding: 10px;
      }

      .calendar-cell {
        padding: 12px 6px;
        font-size: 0.9rem;
      }

      .empty-cell {
        padding: 12px 6px;
      }

      .calendar-header-cell {
        padding: 9px 6px;
        font-size: 0.85rem;
      }

      .search-section {
        margin-top: 30px;
      }

      .search-input {
        padding: 12px 20px;
        font-size: 0.9rem;
      }

      .search-button {
        padding: 12px 25px;
        font-size: 0.95rem;
      }

      .navigation-container {
        padding: 12px 15px;
      }

      .nav-button {
        font-size: 0.95rem;
      }
    }

    @media (max-width: 360px) {
      .archives-container {
        padding: 15px 10px;
      }

      .section-title {
        font-size: 1.2rem;
      }

      .calendar-cell {
        padding: 10px 4px;
        font-size: 0.85rem;
      }

      .empty-cell {
        padding: 10px 4px;
      }

      .calendar-header-cell {
        padding: 8px 4px;
        font-size: 0.8rem;
      }

      .search-input {
        padding: 10px 15px;
        font-size: 0.85rem;
      }

      .search-button {
        padding: 10px 20px;
        font-size: 0.9rem;
      }
    }
  `;

  return (
    <>
      <style>{styles}</style>
      <div className="archives-page">
        <div className="archives-container">
          <div className="content-wrapper">
            {/* Left Section - Archives */}
            <div className="left-section">
              {/* Archives Calendar Section */}
              <div>
                <h1 className="section-title">Archives</h1>
                
                <select className="month-selector">
                  <option>Select Month</option>
                  <option>January 2026</option>
                  <option defaultValue>February 2026</option>
                  <option>March 2026</option>
                  <option>April 2026</option>
                  <option>May 2026</option>
                  <option>June 2026</option>
                  <option>July 2026</option>
                  <option>August 2026</option>
                  <option>September 2026</option>
                  <option>October 2026</option>
                  <option>November 2026</option>
                  <option>December 2026</option>
                </select>

                <div className="calendar-container">
                  <div className="calendar-header">
                    February 2026
                  </div>
                  
                  <table className="calendar-table">
                    <thead>
                      <tr className="calendar-header-row">
                        {daysOfWeek.map((day, index) => (
                          <th key={index} className="calendar-header-cell">
                            {day}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {calendarWeeks.map((week, weekIndex) => (
                        <tr key={weekIndex}>
                          {week.map((day, dayIndex) => (
                            <td
                              key={dayIndex}
                              className={`calendar-cell ${day === '' ? 'empty-cell' : ''} ${day === currentDay ? 'current-day' : ''}`}
                            >
                              {day}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  
                  <div className="navigation-container">
                    <button className="nav-button">
                      « Sep
                    </button>
                  </div>
                </div>
              </div>

              {/* Search Section */}
              <div className="search-section">
                <h2 className="section-title">Search Me</h2>
                <div className="search-container">
                  <input
                    type="text"
                    placeholder="Search..."
                    className="search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={handleKeyPress}
                  />
                  <button 
                    className="search-button"
                    onClick={handleSearch}
                  >
                    Search
                  </button>
                </div>
              </div>
            </div>

            {/* Right Section - Snapshots */}
            <div className="right-section">
              <h1 className="section-title">Snapshots</h1>
              <div className="image-container">
                <img
                  src={snapshotImage}
                  alt="Group photo snapshot"
                  className="snapshot-image"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Archives;