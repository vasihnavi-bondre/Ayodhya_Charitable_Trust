

// // import React from "react";
// // import welcomeImg from "../assets/home-img.jpg"; // <-- change to your actual image name

// // const WelcomeSection = () => {
// //   return (
// //     <section className="welcome-section">
// //       <div className="container">

// //         {/* TEXT ON TOP */}
// //         <div className="text-box">
// //           <h2>Welcome To Ayodhya Charitable Trust</h2>
// //           <p>
// //             Ayodhya Charitable Trust is a non-governmental voluntary organization
// //             working with the aim of fulfilling the general and special needs like
// //             health services, special education & training and rehabilitation services
// //             for general to special population in Pune since 1977.
// //           </p>
// //         </div>

// //         {/* IMAGE BELOW TEXT */}
// //         <div className="image-box">
// //           <img src={welcomeImg} alt="Ayodhya Charitable Trust" />
// //         </div>

// //       </div>

// //       {/* INTERNAL CSS */}
// //       <style>
// //         {`
// //         .welcome-section {
// //           width: 100%;
// //           padding: 40px 20px;
// //         }

// //         .container {
// //           max-width: 1100px;
// //           margin: 0 auto;
// //           display: flex;
// //           flex-direction: column; /* STACK TEXT ABOVE IMAGE */
// //           align-items: center;
// //           gap: 20px;
// //         }

// //         .text-box {
// //           text-align: center;
// //           max-width: 900px;
// //         }

// //         .text-box h2 {
// //           color: #2e8b57;
// //           font-size: 28px;
// //           margin-bottom: 10px;
// //         }

// //         .text-box p {
// //           font-size: 16px;
// //           line-height: 1.6;
// //           color: #333;
// //         }

// //         .image-box img {
// //           width: 100%;
// //           max-width: 900px;
// //           display: block;
// //         }

// //         @media (max-width: 768px) {
// //           .image-box img {
// //             max-width: 100%;
// //           }
// //         }
// //         `}
// //       </style>
// //     </section>
// //   );
// // };

// // export default WelcomeSection;

// import React from "react";
// import welcomeImg from "../assets/home-img.jpg";

// const WelcomeSection = () => {
//   return (
//     <section className="welcome-section">
//       <div className="container">

//         {/* LEFT SIDE - IMAGE */}
//         <div className="image-box">
//           <img src={welcomeImg} alt="Ayodhya Charitable Trust" />
//         </div>

//         {/* RIGHT SIDE - TEXT */}
//         <div className="text-box">
//           <h2>Welcome To Ayodhya Charitable Trust</h2>
//           <p>
//             Ayodhya Charitable Trust is a non-governmental voluntary organization
//             working with the aim of fulfilling the general and special needs like
//             health services, special education & training and rehabilitation services
//             for general to special population in Pune since 1977.
//           </p>
//         </div>

//       </div>

//       <style>
//         {`
//         .welcome-section {
//           width: 100%;
//           padding: 40px 20px;
//         }

//         .container {
//           max-width: 1100px;
//           margin: 0 auto;
//           display: flex;
//           align-items: center;
//           gap: 40px;
//         }

//         .image-box {
//           flex: 1;
//         }

//         .image-box img {
//           width: 100%;
//           border-radius: 8px;
//         }

//         .text-box {
//           flex: 1;
//         }

//         .text-box h2 {
//           color: #2e8b57;
//           font-size: 28px;
//           margin-bottom: 10px;
//         }

//         .text-box p {
//           font-size: 16px;
//           line-height: 1.6;
//           color: #333;
//         }

//         @media (max-width: 768px) {
//           .container {
//             flex-direction: column;
//             text-align: center;
//           }
//         }
//         `}
//       </style>
//     </section>
//   );
// };

// export default WelcomeSection;

import React from "react";
import welcomeImg from "../assets/home-img.jpg"; // <-- your image

const WelcomeSection = () => {
  return (
    <section className="welcome-section">
      <div className="container">

        {/* TITLE */}
        <h2 className="title">Welcome To Ayodhya Charitable Trust</h2>

        {/* PARAGRAPH */}
        <p className="description">
          Ayodhya Charitable Trust is a non-governmental voluntary organization
          working with the aim of fulfilling the general and special needs like
          health services, special education & training and rehabilitation services
          for general to special population in Pune since 1977.
        </p>

        {/* IMAGE SECTION */}
        <div className="image-box">
          <img src={welcomeImg} alt="Ayodhya Charitable Trust" />
        </div>

      </div>

      <style>
        {`
        .welcome-section {
          width: 100%;
          padding: 40px 20px;
        }

        .container {
          max-width: 1100px;
          margin: 0 auto;
          text-align: left;
        }

        .title {
          color: #2e8b57;
          font-size: 28px;
          margin-bottom: 10px;
        }

        .description {
          font-size: 16px;
          line-height: 1.6;
          color: #333;
          margin-bottom: 20px;
        }

        .image-box img {
          // width: 100%;
          max-width: 1100px;
          display: block;
        }

        @media (max-width: 768px) {
          .title {
            font-size: 24px;
          }

          .description {
            font-size: 14px;
          }
        }
        `}
      </style>
    </section>
  );
};

export default WelcomeSection;
