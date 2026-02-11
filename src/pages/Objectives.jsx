import React from "react";

const Objectives = () => {
  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>Objectives</h2>
      </div>
    </section>
  );
};

const styles = {
  section: {
    width: "100%",
    display: "flex",
    justifyContent: "center", // keeps content centered overall
  },

  container: {
    width: "90%",
    maxWidth: "1100px", // stops it from going extreme left on big screens
  },

  title: {
    textAlign: "left",
    fontSize: "28px",
    fontWeight: "600",
    margin: "20px 0",
  },
};

export default Objectives;
