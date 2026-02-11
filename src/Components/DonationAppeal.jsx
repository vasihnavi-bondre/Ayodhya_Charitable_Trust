
// import React from "react";

// const DonationAppeal = () => {
//   const styles = {
//     container: {
//       width: '90%',
//       maxWidth: '1100px',
//       margin: '20px auto',
//       fontFamily: 'Arial, sans-serif',
//       padding: '20px',
//       lineHeight: '1.6',
//     },
//     header: {
//       color: '#0066cc',
//       borderBottom: '2px solid #ccc',
//       paddingBottom: '10px',
//       marginBottom: '20px',
//     },
//     sectionTitle: {
//       color: '#333',
//       marginTop: '25px',
//       marginBottom: '15px',
//       fontSize: '1.3rem',
//     },
//     subsectionTitle: {
//       color: '#444',
//       marginTop: '20px',
//       marginBottom: '10px',
//       fontSize: '1.1rem',
//     },
//     greenTitle: {
//       color: 'green',
//       fontWeight: 'bold',
//       marginTop: '15px',
//       marginBottom: '10px',
//     },
//     list: {
//       marginLeft: '20px',
//       marginBottom: '15px',
//     },
//     listItem: {
//       marginBottom: '5px',
//     },
//     // Two column layout styles
//     twoColumnContainer: {
//       display: 'grid',
//       gridTemplateColumns: '1fr 1fr',
//       gap: '40px',
//       marginBottom: '20px',
//     },
//     column: {
//       display: 'flex',
//       flexDirection: 'column',
//     },
//     columnTitle: {
//       fontWeight: 'bold',
//       marginBottom: '15px',
//       fontSize: '1.1rem',
//       color: '#333',
//     },
//     // Column item styles
//     columnItem: {
//       marginBottom: '12px',
//     },
//     mainItem: {
//       marginBottom: '5px',
//     },
//     subItem: {
//       marginLeft: '20px',
//       marginBottom: '8px',
//     },
//     divider: {
//       borderTop: '2px solid #ccc',
//       margin: '30px 0',
//     },
//     tableContainer: {
//       overflowX: 'auto',
//       margin: '20px 0',
//     },
//     table: {
//       width: '100%',
//       borderCollapse: 'collapse',
//       border: '1px solid #ccc',
//       marginBottom: '20px',
//     },
//     tableHeader: {
//       backgroundColor: '#f0f0f0',
//       fontWeight: 'bold',
//       border: '1px solid #ccc',
//       padding: '12px 10px',
//       textAlign: 'left',
//     },
//     tableCell: {
//       border: '1px solid #ccc',
//       padding: '10px',
//       verticalAlign: 'top',
//     },
//     tableRow: {
//       borderBottom: '1px solid #ccc',
//     },
//     tableRowAlt: {
//       backgroundColor: '#f9f9f9',
//     },
//     totalRow: {
//       backgroundColor: '#f0f0f0',
//       fontWeight: 'bold',
//     },
//     // Responsive styles
//     '@media (max-width: 768px)': {
//       twoColumnContainer: {
//         gridTemplateColumns: '1fr',
//         gap: '20px',
//       },
//     },
//   };

//   // Table data for Special Education section
//   const tableData = [
//     { id: 1, expense: 'Breakfast - Milk, Lunch, Dinner, Fruits etc', month: 'Rs. 900/-', year: 'Rs. 9,000/- (for 10 months)' },
//     { id: 2, expense: 'School Uniform', month: 'Rs. 400/- x 2', year: 'Rs. 800/-' },
//     { id: 3, expense: 'School shoes', month: 'Rs. 300/- x 1', year: 'Rs. 300/-' },
//     { id: 4, expense: 'Education material', month: 'Rs. 1500 x 1', year: 'Rs. 15,000/-' },
//     { id: 5, expense: 'Sports expenses', month: 'Rs. 1000 x 1', year: 'Rs. 1,000/-' },
//     { id: 6, expense: 'Hearing aid expenses', month: 'Rs. 1000 x 1', year: 'Rs. 1,000/-' },
//     { id: 7, expense: 'School bag', month: 'Rs. 400 x 1', year: 'Rs. 400/-' },
//     { id: 8, expense: 'Other clothes', month: 'Rs. 1000 x 1', year: 'Rs. 1000/-' },
//   ];

//   return (
//     <div style={styles.container}>
//       <h2 style={styles.header}>Donation Appeal</h2>

//       <p style={styles.greenTitle}>BANK DETAILS:-</p>
//       <p><strong>Bank Name:-</strong> IDBI BANK</p>
//       <p><strong>IFSC Code:-</strong> IBKL0000651</p>
//       <p><strong>Account No:-</strong> 65112010000315</p>

//       <p style={styles.greenTitle}>Aims & Objectives of Institution is to provide:</p>

//       <ul style={styles.list}>
//         <li style={styles.listItem}>To Provide Door Step Health Services</li>
//         <li style={styles.listItem}>Special Education to children with Hearing Impairment</li>
//         <li style={styles.listItem}>Manpower Development in Special Education and Rehabilitation</li>
//         <li style={styles.listItem}>Treatment and Rehabilitation of Person With Disabilities</li>
//         <li style={styles.listItem}>Surgical Corrections to overcome the disease & disabilities</li>
//       </ul>

//       <p>
//         To fulfill this objective the financial support is needed from the Donors and Philanthropist.
//         Without your support we will not be achieve the goal of our institute.
//       </p>

//       <h3 style={styles.sectionTitle}>1) Medical Services :</h3>

//       <div style={styles.twoColumnContainer}>
//         {/* Left Column */}
//         <div style={styles.column}>
//           <div style={styles.columnTitle}>Medical Services</div>
          
//           <div style={styles.columnItem}>
//             <div style={styles.mainItem}>- E.N.T. – Minor Surgeries :</div>
//             <div style={styles.subItem}>Rs. 5,000/- to 15,000/-</div>
//           </div>
          
//           <div style={styles.columnItem}>
//             <div style={styles.mainItem}>- E.N.T. Major Surgeries :</div>
//             <div style={styles.subItem}>Rs. 15,000/- to 25,000/-</div>
//           </div>
          
//           <div style={styles.columnItem}>
//             <div style={styles.mainItem}>- cataract Surgeries :</div>
//             <div style={styles.subItem}>Rs. 3,000/- each</div>
//           </div>
//         </div>

//         {/* Right Column */}
//         <div style={styles.column}>
//           <div style={styles.columnTitle}>Aids / Appliances</div>
          
//           <div style={styles.columnItem}>
//             <div style={styles.mainItem}>- Pocket Model Hearing Aids :</div>
//             <div style={styles.subItem}>Rs. 1500/- to Rs. 3000/- each</div>
//           </div>
          
//           <div style={styles.columnItem}>
//             <div style={styles.mainItem}>- B.T.E. Hearing Aids :</div>
//             <div style={styles.subItem}>Rs. 8,000/- to Rs. 15,000/- each</div>
//           </div>
          
//           <div style={styles.columnItem}>
//             <div style={styles.mainItem}>- Digital B.T.E. Hearing Aids :</div>
//             <div style={styles.subItem}>Rs. 15,000/- to Rs. 25,000/- each</div>
//           </div>
          
//           <div style={styles.columnItem}>
//             <div style={styles.mainItem}>- Tricycles :</div>
//             <div style={styles.subItem}>Rs. 7,500/-</div>
//           </div>
          
//           <div style={styles.columnItem}>
//             <div style={styles.mainItem}>- Wheelchairs :</div>
//             <div style={styles.subItem}>Rs. 5,500/-</div>
//           </div>
          
//           <div style={styles.columnItem}>
//             <div style={styles.mainItem}>- Crutches :</div>
//             <div style={styles.subItem}>Rs. 4,500/-</div>
//           </div>
          
//           <div style={styles.columnItem}>
//             <div style={styles.mainItem}>- Artificial Hand :</div>
//           </div>
//         </div>
//       </div>

//       <div style={styles.divider}></div>

//       <h3 style={styles.sectionTitle}>2) Special Education for Deaf Children :</h3>
//       <h4 style={styles.subsectionTitle}>A) Adaptation Scheme for 1 child 1 year (All expenses)</h4>

//       <div style={styles.tableContainer}>
//         <table style={styles.table}>
//           <thead>
//             <tr>
//               <th style={styles.tableHeader}>S.No.</th>
//               <th style={styles.tableHeader}>Expenses</th>
//               <th style={styles.tableHeader}>One Month Expense</th>
//               <th style={styles.tableHeader}>One Year Expenses</th>
//             </tr>
//           </thead>
//           <tbody>
//             {tableData.map((row, index) => (
//               <tr key={row.id} style={{
//                 ...styles.tableRow,
//                 ...(index % 2 === 0 ? styles.tableRowAlt : {})
//               }}>
//                 <td style={styles.tableCell}>{row.id}</td>
//                 <td style={styles.tableCell}>{row.expense}</td>
//                 <td style={styles.tableCell}>{row.month}</td>
//                 <td style={styles.tableCell}>{row.year}</td>
//               </tr>
//             ))}
//             <tr style={styles.totalRow}>
//               <td style={styles.tableCell} colSpan="3">Total</td>
//               <td style={styles.tableCell}>Rs. 15,000/-</td>
//             </tr>
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default DonationAppeal;
import React from "react";

const DonationAppeal = () => {
  const styles = {
    container: {
      width: '90%',
      maxWidth: '1100px',
      margin: '20px auto',
      fontFamily: 'Arial, sans-serif',
      padding: '20px',
      lineHeight: '1.6',
    },
    header: {
      color: '#0066cc',
      borderBottom: '2px solid #ccc',
      paddingBottom: '10px',
      marginBottom: '20px',
    },
    sectionTitle: {
      color: '#333',
      marginTop: '25px',
      marginBottom: '15px',
      fontSize: '1.3rem',
    },
    subsectionTitle: {
      color: '#444',
      marginTop: '20px',
      marginBottom: '10px',
      fontSize: '1.1rem',
    },
    greenTitle: {
      color: 'green',
      fontWeight: 'bold',
      marginTop: '15px',
      marginBottom: '10px',
    },
    list: {
      marginLeft: '20px',
      marginBottom: '15px',
    },
    listItem: {
      marginBottom: '5px',
    },
    divider: {
      borderTop: '2px solid #ccc',
      margin: '30px 0',
    },
    tableContainer: {
      overflowX: 'auto',
      margin: '20px 0',
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      border: '1px solid #ccc',
      marginBottom: '20px',
    },
    tableHeader: {
      backgroundColor: '#f0f0f0',
      fontWeight: 'bold',
      border: '1px solid #ccc',
      padding: '12px 10px',
      textAlign: 'left',
    },
    tableCell: {
      border: '1px solid #ccc',
      padding: '10px',
      verticalAlign: 'top',
    },
    tableRow: {
      borderBottom: '1px solid #ccc',
    },
    tableRowAlt: {
      backgroundColor: '#f9f9f9',
    },
    totalRow: {
      backgroundColor: '#f0f0f0',
      fontWeight: 'bold',
    },
    // Responsive styles
    '@media (max-width: 768px)': {
      container: {
        width: '95%',
        padding: '15px',
      },
      sectionTitle: {
        fontSize: '1.1rem',
      },
      subsectionTitle: {
        fontSize: '1rem',
      },
    },
  };

  // Table data for Special Education section
  const tableData = [
    { id: 1, expense: 'Breakfast - Milk, Lunch, Dinner, Fruits etc', month: 'Rs. 900/-', year: 'Rs. 9,000/- (for 10 months)' },
    { id: 2, expense: 'School Uniform', month: 'Rs. 400/- x 2', year: 'Rs. 800/-' },
    { id: 3, expense: 'School shoes', month: 'Rs. 300/- x 1', year: 'Rs. 300/-' },
    { id: 4, expense: 'Education material', month: 'Rs. 1500 x 1', year: 'Rs. 15,000/-' },
    { id: 5, expense: 'Sports expenses', month: 'Rs. 1000 x 1', year: 'Rs. 1,000/-' },
    { id: 6, expense: 'Hearing aid expenses', month: 'Rs. 1000 x 1', year: 'Rs. 1,000/-' },
    { id: 7, expense: 'School bag', month: 'Rs. 400 x 1', year: 'Rs. 400/-' },
    { id: 8, expense: 'Other clothes', month: 'Rs. 1000 x 1', year: 'Rs. 1000/-' },
  ];

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Donation Appeal</h2>

      <p style={styles.greenTitle}>BANK DETAILS:-</p>
      <p><strong>Bank Name:-</strong> IDBI BANK</p>
      <p><strong>IFSC Code:-</strong> IBKL0000651</p>
      <p><strong>Account No:-</strong> 65112010000315</p>

      <p style={styles.greenTitle}>Aims & Objectives of Institution is to provide:</p>

      <ul style={styles.list}>
        <li style={styles.listItem}>To Provide Door Step Health Services</li>
        <li style={styles.listItem}>Special Education to children with Hearing Impairment</li>
        <li style={styles.listItem}>Manpower Development in Special Education and Rehabilitation</li>
        <li style={styles.listItem}>Treatment and Rehabilitation of Person With Disabilities</li>
        <li style={styles.listItem}>Surgical Corrections to overcome the disease & disabilities</li>
      </ul>

      <p>
        To fulfill this objective the financial support is needed from the Donors and Philanthropist.
        Without your support we will not be achieve the goal of our institute.
      </p>

      <h3 style={styles.sectionTitle}>1) Medical Services :</h3>

      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <tbody>
            <tr>
              <td style={{...styles.tableCell, textAlign: 'right', width: '50%'}}>• E.N.T. – Minor Surgeries</td>
              <td style={{...styles.tableCell, width: '5%', textAlign: 'center'}}>:</td>
              <td style={styles.tableCell}>Rs. 5,000/- to 15,000/-</td>
            </tr>
            <tr style={styles.tableRowAlt}>
              <td style={{...styles.tableCell, textAlign: 'right'}}>• E.N.T. Major Surgeries</td>
              <td style={{...styles.tableCell, textAlign: 'center'}}>:</td>
              <td style={styles.tableCell}>Rs. 15,000/- to 25,000/-</td>
            </tr>
            <tr>
              <td style={{...styles.tableCell, textAlign: 'right'}}>• cataract Surgeries</td>
              <td style={{...styles.tableCell, textAlign: 'center'}}>:</td>
              <td style={styles.tableCell}>Rs. 3,000/- each</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style={styles.sectionTitle}>2) Aids / Appliances :</h3>

      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <tbody>
            <tr>
              <td style={{...styles.tableCell, textAlign: 'right', width: '50%'}}>– Pocket Model Hearing Aids</td>
              <td style={{...styles.tableCell, width: '5%', textAlign: 'center'}}>:</td>
              <td style={styles.tableCell}>Rs. 1500/- to Rs. 3000/- each</td>
            </tr>
            <tr style={styles.tableRowAlt}>
              <td style={{...styles.tableCell, textAlign: 'right'}}>– B.T.E. Hearing Aids</td>
              <td style={{...styles.tableCell, textAlign: 'center'}}>:</td>
              <td style={styles.tableCell}>Rs. 8,000/- to Rs. 15,000/- each</td>
            </tr>
            <tr>
              <td style={{...styles.tableCell, textAlign: 'right'}}>– Digital B.T.E. Hearing Aids</td>
              <td style={{...styles.tableCell, textAlign: 'center'}}>:</td>
              <td style={styles.tableCell}>Rs. 15,000/- to Rs. 25,000/- each</td>
            </tr>
            <tr style={styles.tableRowAlt}>
              <td style={{...styles.tableCell, textAlign: 'right'}}>– Tricycles</td>
              <td style={{...styles.tableCell, textAlign: 'center'}}>:</td>
              <td style={styles.tableCell}>Rs. 7,500/-</td>
            </tr>
            <tr>
              <td style={{...styles.tableCell, textAlign: 'right'}}>– Wheelchairs</td>
              <td style={{...styles.tableCell, textAlign: 'center'}}>:</td>
              <td style={styles.tableCell}>Rs. 5,500/-</td>
            </tr>
            <tr style={styles.tableRowAlt}>
              <td style={{...styles.tableCell, textAlign: 'right'}}>– Crutches</td>
              <td style={{...styles.tableCell, textAlign: 'center'}}>:</td>
              <td style={styles.tableCell}>Rs. 4,500/-</td>
            </tr>
            <tr>
              <td style={{...styles.tableCell, textAlign: 'right'}}>– Artificial Hand</td>
              <td style={{...styles.tableCell, textAlign: 'center'}}>:</td>
              <td style={styles.tableCell}></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style={styles.divider}></div>

      <h3 style={styles.sectionTitle}>3) Special Education for Deaf Children :</h3>
      <h4 style={styles.subsectionTitle}>A) Adaptation Scheme for 1 child 1 year (All expenses)</h4>

      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableHeader}>S.No.</th>
              <th style={styles.tableHeader}>Expenses</th>
              <th style={styles.tableHeader}>One Month Expense</th>
              <th style={styles.tableHeader}>One Year Expenses</th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((row, index) => (
              <tr key={row.id} style={{
                ...styles.tableRow,
                ...(index % 2 === 0 ? styles.tableRowAlt : {})
              }}>
                <td style={styles.tableCell}>{row.id}</td>
                <td style={styles.tableCell}>{row.expense}</td>
                <td style={styles.tableCell}>{row.month}</td>
                <td style={styles.tableCell}>{row.year}</td>
              </tr>
            ))}
            <tr style={styles.totalRow}>
              <td style={styles.tableCell} colSpan="3">Total</td>
              <td style={styles.tableCell}>Rs. 15,000/-</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DonationAppeal;