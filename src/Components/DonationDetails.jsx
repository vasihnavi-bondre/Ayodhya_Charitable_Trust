
import React from "react";

const DonationDetails = () => {
  const styles = {
    wrapper: {
      display: 'flex',
      justifyContent: 'flex-start', // Changed from center to flex-start
      padding: '20px',
      marginLeft: '50px', // Added left margin
    },
    container: {
      width: '91%',
      maxWidth: '900px',
      textAlign: 'left',
      fontFamily: 'Arial, sans-serif',
    },
    donationList: {
      paddingLeft: '18px',
      marginBottom: '20px',
      listStyleType: 'none',
    },
    donationListItem: {
      marginBottom: '6px',
      fontSize: '15px',
    },
    section: {
      marginTop: '15px',
    },
    bold: {
      fontWeight: 'bold',
    },
    bankTitle: {
      color: 'green',
      fontWeight: 'bold',
    },
    bank: {
      marginTop: '20px',
    },
    bankParagraph: {
      margin: '3px 0',
    },
    
    // Responsive styles
    '@media (max-width: 1200px)': {
      wrapper: {
        marginLeft: '40px',
      },
    },
    
    '@media (max-width: 1024px)': {
      wrapper: {
        marginLeft: '30px',
        padding: '15px',
      },
      container: {
        width: '95%',
      },
    },
    
    '@media (max-width: 768px)': {
      wrapper: {
        marginLeft: '20px',
        padding: '10px',
      },
      container: {
        width: '98%',
        maxWidth: '100%',
      },
      donationListItem: {
        fontSize: '14px',
      },
    },
    
    '@media (max-width: 480px)': {
      wrapper: {
        marginLeft: '10px',
        padding: '5px',
      },
      donationListItem: {
        fontSize: '13.5px',
      },
    },
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <ul style={styles.donationList}>
          <li style={styles.donationListItem}>
            <strong>B)</strong> Special Lunch / Dinner for 77 children one time : Rs. 4,000/-
          </li>
          <li style={styles.donationListItem}>
            <strong>C)</strong> Special Breakfast & Milk for 77 children one time : Rs. 2,000/-
          </li>
          <li style={styles.donationListItem}>
            <strong>D)</strong> Evening Time Milk & Biscuits for 77 children one time : Rs. 1,000/-
          </li>
          <li style={styles.donationListItem}>
            <strong>E)</strong> Uniform for 77 students (Rs. 650 x 77) : Rs. 50,000/-
          </li>
          <li style={styles.donationListItem}>
            <strong>F)</strong> School shoes for 77 students (Rs. 300 x 77) : Rs. 23,100/-
          </li>
          <li style={styles.donationListItem}>
            <strong>G)</strong> All kinds of Donations are accepted (e.g. Grocery, Food grains, Educations, Materials etc)
          </li>
        </ul>

        <div style={styles.section}>
          <p style={styles.bold}>OCCASIONS TO BE GIVEN</p>
          <p>BIRTHDAY, MARRIAGE DAY, ANY SPECIAL DAY / MEMORABLE DAY</p>
        </div>

        <div style={styles.section}>
          <p>All Donations are Exempted under Income Tax.</p>
          <p>‘80 G’ of Income Tax Act 1961 – 50% Tax Exemption</p>
          <p>‘35 AC’ of Income Tax Act 1961 – 100% Tax Exemption</p>
        </div>

        <div style={{...styles.section, ...styles.bank}}>
          <p style={styles.bankTitle}>BANK DETAILS:-</p>
          <p style={styles.bankParagraph}><strong>Bank Name:-</strong> IDBI BANK</p>
          <p style={styles.bankParagraph}><strong>IFSC Code:-</strong> IBKL0000651</p>
          <p style={styles.bankParagraph}><strong>Account No:-</strong> 65112010000315</p>
        </div>
      </div>
    </div>
  );
};

export default DonationDetails;
