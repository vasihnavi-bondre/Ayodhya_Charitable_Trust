// import React from "react";
// // Import your images
// import image1 from "../assets/1-big-3-640x480_c.jpg";
// import image2 from "../assets/2-big-3-640x480_c.jpg";
// import image3 from "../assets/4-big-3-640x480_c.jpg";
// import image4 from "../assets/5-big-3-640x480_c.jpg";
// import image5 from "../assets/23-big.jpg";
// import image6 from "../assets/24-big.jpg";
// import image7 from "../assets/25-big.jpg";
// import image8 from "../assets/26-big-640x480_c.jpg";
// import image9 from "../assets/27-big.jpg";
// import image10 from "../assets/28-big-640x480_c.jpg";
// import image11 from "../assets/29-big-640x480_c.jpg";
// import image12 from "../assets/30-big.jpg";
// import image13 from "../assets/26-big-640x480_c.jpg";
// import image14 from "../assets/27-big.jpg";
// import image15 from "../assets/28-big-640x480_c.jpg";
// import image16 from "../assets/29-big-640x480_c.jpg";
// import image17 from "../assets/30-big.jpg";
// import image18 from "../assets/31-big-640x480_c.jpg";
// import image19 from "../assets/32-big-640x480_c.jpg";
// import image20 from "../assets/33-big-640x480_c.jpg";


// // Add more imports as needed

// export default function CollegeOfSpecial() {
//   const styles = {
//     container: {
//       width: "100%",
//       minHeight: "100vh",
//       padding: "40px 60px",
//       boxSizing: "border-box",
//       fontFamily: "Arial, Helvetica, sans-serif",
//       backgroundColor: "#ffffff",
//     },
//     header: {
//       color: "#2c3e50",
//       fontSize: "42px",
//       fontWeight: "bold",
//       marginBottom: "30px",
//       marginTop: "0",
//       lineHeight: "1.2",
//     },
//     imageGrid: {
//       display: "grid",
//       gridTemplateColumns: "repeat(4, 1fr)",
//       gap: "20px",
//       width: "100%",
//     },
//     imageBox: {
//       width: "100%",
//       aspectRatio: "1.4",
//       overflow: "hidden",
//       backgroundColor: "#f5f5f5",
//       borderRadius: "4px",
//       boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
//       transition: "transform 0.3s ease, box-shadow 0.3s ease",
//       cursor: "pointer",
//     },
//     imageBoxHover: {
//       transform: "translateY(-5px)",
//       boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
//     },
//     image: {
//       width: "100%",
//       height: "100%",
//       objectFit: "cover",
//       display: "block",
//     },
//     modalOverlay: {
//       position: "fixed",
//       top: 0,
//       left: 0,
//       width: "100%",
//       height: "100%",
//       backgroundColor: "rgba(0,0,0,0.8)",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       zIndex: 1000,
//     },

//     modalContent: {
//       position: "relative",
//       maxWidth: "90%",
//       maxHeight: "90%",
//     },

//     modalImage: {
//       width: "100%",
//       height: "auto",
//       maxHeight: "90vh",
//       borderRadius: "8px",
//     },

//     closeButton: {
//       position: "absolute",
//       top: "-15px",
//       right: "-15px",
//       background: "#fff",
//       borderRadius: "50%",
//       width: "35px",
//       height: "35px",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       cursor: "pointer",
//       fontSize: "20px",
//       fontWeight: "bold",
//     },
//   };

//   // Responsive styles
//   const [windowWidth, setWindowWidth] = React.useState(
//     typeof window !== "undefined" ? window.innerWidth : 1200,
//   );
//   const [hoveredIndex, setHoveredIndex] = React.useState(null);

//   React.useEffect(() => {
//     const handleResize = () => setWindowWidth(window.innerWidth);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);
//   //
//   const [selectedImage, setSelectedImage] = React.useState(null);

//   // Determine responsive styles based on window width
//   let containerStyle = { ...styles.container };
//   let headerStyle = { ...styles.header };
//   let imageGridStyle = { ...styles.imageGrid };

//   if (windowWidth <= 480) {
//     // Small mobile
//     containerStyle.padding = "20px 15px";
//     headerStyle.fontSize = "24px";
//     headerStyle.marginBottom = "20px";
//     imageGridStyle.gridTemplateColumns = "1fr";
//     imageGridStyle.gap = "15px";
//   } else if (windowWidth <= 768) {
//     // Mobile/Tablet
//     containerStyle.padding = "30px 25px";
//     headerStyle.fontSize = "30px";
//     headerStyle.marginBottom = "25px";
//     imageGridStyle.gridTemplateColumns = "repeat(2, 1fr)";
//     imageGridStyle.gap = "15px";
//   } else if (windowWidth <= 1024) {
//     // Tablet
//     containerStyle.padding = "35px 40px";
//     headerStyle.fontSize = "36px";
//     imageGridStyle.gridTemplateColumns = "repeat(3, 1fr)";
//     imageGridStyle.gap = "18px";
//   }

//   // Array of images - add all your images here
//   const images = [
//     { src: image1, alt: "Group photo of students and staff" },
//     { src: image2, alt: "Classroom teaching session" },
//     { src: image3, alt: "Outdoor sports activity" },
//     { src: image4, alt: "Students playing sports" },
//     { src: image5, alt: "Cricket match" },
//     { src: image6, alt: "Sports activity on field" },
//     { src: image7, alt: "Athletic event" },
//     { src: image8, alt: "Students near building" },
//     { src: image9, alt: "Cultural event group photo" },
//     { src: image10, alt: "Students in traditional attire" },
//     { src: image11, alt: "Classroom interaction" },
//     { src: image12, alt: "Conference or meeting" },
//     { src: image13, alt: "Image 13" },
//     { src: image14, alt: "Image 14" },
//     { src: image15, alt: "Image 15" },
//     { src: image16, alt: "Image 16" },
//     { src: image17, alt: "Image 17" },
//     { src: image18, alt: "Image 18" },
//     { src: image19, alt: "Image 19" },
//     { src: image20, alt: "Image 20" },
//     { src: image21, alt: "Image 21" },
//     { src: image22, alt: "Image 22" },

//     // Add more images as needed
//   ];

//   return (
//     <div style={containerStyle}>
//       <h1 style={headerStyle}>College of Special Education</h1>

//       <div style={imageGridStyle}>
//         {images.map((image, index) => (
//           // <div
//           //   key={index}
//           //   style={{
//           //     ...styles.imageBox,
//           //     ...(hoveredIndex === index ? styles.imageBoxHover : {}),
//           //   }}
//           //   onMouseEnter={() => setHoveredIndex(index)}
//           //   onMouseLeave={() => setHoveredIndex(null)}
//           // >

//           <div
//             key={index}
//             style={{
//               ...styles.imageBox,
//               ...(hoveredIndex === index ? styles.imageBoxHover : {}),
//             }}
//             onMouseEnter={() => setHoveredIndex(index)}
//             onMouseLeave={() => setHoveredIndex(null)}
//             onClick={() => setSelectedImage(image.src)}
//           >
//             <img src={image.src} alt={image.alt} style={styles.image} />
//           </div>
//         ))}
//       </div>
//       {selectedImage && (
//         <div style={styles.modalOverlay} onClick={() => setSelectedImage(null)}>
//           <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
//             <span
//               style={styles.closeButton}
//               onClick={() => setSelectedImage(null)}
//             >
//               ×
//             </span>

//             <img src={selectedImage} alt="Preview" style={styles.modalImage} />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
import React from "react";
// Import your images
import image1 from "../assets/1-big-3-640x480_c.jpg";
import image2 from "../assets/2-big-3-640x480_c.jpg";
import image3 from "../assets/4-big-3-640x480_c.jpg";
import image4 from "../assets/5-big-3-640x480_c.jpg";
import image5 from "../assets/23-big.jpg";
import image6 from "../assets/24-big.jpg";
import image7 from "../assets/25-big.jpg";
import image8 from "../assets/26-big-640x480_c.jpg";
import image9 from "../assets/27-big.jpg";
import image10 from "../assets/28-big-640x480_c.jpg";
import image11 from "../assets/29-big-640x480_c.jpg";
import image12 from "../assets/30-big.jpg";
import image13 from "../assets/31-big-640x480_c.jpg";
import image14 from "../assets/32-big-640x480_c.jpg";
import image15 from "../assets/33-big-640x480_c.jpg";

export default function CollegeOfSpecial() {
  const styles = {
    container: {
      width: "100%",
      minHeight: "100vh",
      padding: "40px 60px",
      boxSizing: "border-box",
      fontFamily: "Arial, Helvetica, sans-serif",
      backgroundColor: "#ffffff",
    },
    header: {
      color: "#2c3e50",
      fontSize: "42px",
      fontWeight: "bold",
      marginBottom: "30px",
      marginTop: "0",
      lineHeight: "1.2",
    },
    imageGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "20px",
      width: "100%",
    },
    imageBox: {
      width: "100%",
      aspectRatio: "1.4",
      overflow: "hidden",
      backgroundColor: "#f5f5f5",
      borderRadius: "4px",
      boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      cursor: "pointer",
    },
    imageBoxHover: {
      transform: "translateY(-5px)",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
    },
    image: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
    },
    modalOverlay: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(0,0,0,0.8)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000,
    },
    modalContent: {
      position: "relative",
      maxWidth: "90%",
      maxHeight: "90%",
    },
    modalImage: {
      width: "100%",
      height: "auto",
      maxHeight: "90vh",
      borderRadius: "8px",
    },
    closeButton: {
      position: "absolute",
      top: "-15px",
      right: "-15px",
      background: "#fff",
      borderRadius: "50%",
      width: "35px",
      height: "35px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      cursor: "pointer",
      fontSize: "20px",
      fontWeight: "bold",
    },
  };

  // Responsive styles
  const [windowWidth, setWindowWidth] = React.useState(
    typeof window !== "undefined" ? window.innerWidth : 1200,
  );
  const [hoveredIndex, setHoveredIndex] = React.useState(null);
  const [selectedImage, setSelectedImage] = React.useState(null);

  React.useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Determine responsive styles based on window width
  let containerStyle = { ...styles.container };
  let headerStyle = { ...styles.header };
  let imageGridStyle = { ...styles.imageGrid };

  if (windowWidth <= 480) {
    // Small mobile
    containerStyle.padding = "20px 15px";
    headerStyle.fontSize = "24px";
    headerStyle.marginBottom = "20px";
    imageGridStyle.gridTemplateColumns = "1fr";
    imageGridStyle.gap = "15px";
  } else if (windowWidth <= 768) {
    // Mobile/Tablet
    containerStyle.padding = "30px 25px";
    headerStyle.fontSize = "30px";
    headerStyle.marginBottom = "25px";
    imageGridStyle.gridTemplateColumns = "repeat(2, 1fr)";
    imageGridStyle.gap = "15px";
  } else if (windowWidth <= 1024) {
    // Tablet
    containerStyle.padding = "35px 40px";
    headerStyle.fontSize = "36px";
    imageGridStyle.gridTemplateColumns = "repeat(3, 1fr)";
    imageGridStyle.gap = "18px";
  }

  // Array of unique images - duplicates removed
  const images = [
    { src: image1, alt: "Group photo of students and staff" },
    { src: image2, alt: "Classroom teaching session" },
    { src: image3, alt: "Outdoor sports activity" },
    { src: image4, alt: "Students playing sports" },
    { src: image5, alt: "Cricket match" },
    { src: image6, alt: "Sports activity on field" },
    { src: image7, alt: "Athletic event" },
    { src: image8, alt: "Students near building" },
    { src: image9, alt: "Cultural event group photo" },
    { src: image10, alt: "Students in traditional attire" },
    { src: image11, alt: "Classroom interaction" },
    { src: image12, alt: "Conference or meeting" },
    { src: image13, alt: "Students in auditorium" },
    { src: image14, alt: "Graduation ceremony" },
    { src: image15, alt: "Library session" },
  ];

  return (
    <div style={containerStyle}>
      <h1 style={headerStyle}>College of Special Education</h1>

      <div style={imageGridStyle}>
        {images.map((image, index) => (
          <div
            key={index}
            style={{
              ...styles.imageBox,
              ...(hoveredIndex === index ? styles.imageBoxHover : {}),
            }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            onClick={() => setSelectedImage(image.src)}
          >
            <img src={image.src} alt={image.alt} style={styles.image} />
          </div>
        ))}
      </div>
      
      {selectedImage && (
        <div style={styles.modalOverlay} onClick={() => setSelectedImage(null)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <span
              style={styles.closeButton}
              onClick={() => setSelectedImage(null)}
            >
              ×
            </span>
            <img src={selectedImage} alt="Preview" style={styles.modalImage} />
          </div>
        </div>
      )}
    </div>
  );
}