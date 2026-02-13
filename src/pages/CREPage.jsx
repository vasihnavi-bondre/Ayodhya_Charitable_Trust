// import React from "react";
// import creImage from "../assets/WhatsApp-Image-2022-09-08-at-10.36.34.jpeg"; // adjust path if needed

// function CREPage() {
//   return (
//     <div className="wrapper">
//       <h1 className="title">
//         ACT Organizing RCI recognized 3 days Online CRE Programme
//       </h1>

//       <div className="imageContainer">
//         <img src={creImage} alt="CRE Programme" className="image" />
//       </div>

//       <style>{`
//         .wrapper{
//           background:#f2f2f2;
//           padding:40px 20px;
//           font-family:"Trebuchet MS",sans-serif;
//           text-align:center;
//         }

//         .title{
//           font-size:32px;
//           color:#2f557f;
//           font-weight:600;
//           margin-bottom:30px;
//         }

//         .imageContainer{
//           display:flex;
//           justify-content:center;
//         }

//         .image{
//           width:100%;
//           max-width:700px;
//           height:auto;
//           border-radius:8px;
//           box-shadow:0 4px 12px rgba(0,0,0,0.15);
//         }

//         /* Tablet */
//         @media(max-width:768px){
//           .title{font-size:22px}
//           .image{max-width:90%}
//         }

//         /* Mobile */
//         @media(max-width:480px){
//           .title{font-size:18px}
//           .wrapper{padding:20px 10px}
//         }
//       `}</style>
//     </div>
//   );
// }

// export default CREPage;

import React from "react";
// import creImage from "./assets/cre.jpg"; // adjust path if needed
import creImage from "../assets/WhatsApp-Image-2022-09-08-at-10.36.34.jpeg"; // adjust path if needed


function CREPage() {
  return (
    <div className="wrapper">

      {/* TOP TITLE */}
      <h1 className="mainTitle">
        ACT Organizing RCI recognized 3 days Online CRE Programme
      </h1>

      {/* IMAGE SECTION */}
      <div className="imageContainer">
        <img src={creImage} alt="CRE Programme" className="image" />
      </div>

      {/* DETAILS SECTION */}
      <div className="details">

        <p className="highlight">
          <span className="red">Hurry Up .....</span>{" "}
          <span className="blue">Hurry Up .....Limited Seats are Available</span>
        </p>

        <p><b>Ayodhya Charitable Trust's</b></p>
        <p><b>College of Special Education, Pune</b></p>
        <p>Organizing RCI recognized 3 days Online CRE Programme</p>
        <p>on</p>

        <p className="topic">
          <b>“Addressing Barriers In The Environment & Universal Design”.</b>
        </p>

        <p><b>Date :</b> 13/09/2022 to 15/09/2022 <b>Time :</b> 10.00 A.M to 5.00 P.M.</p>

        <p><b>Fees :</b> Rs. 900/- for 3 days (Non-refundable) <b>Points :</b> 18 <b>Seats :</b> 200</p>

        <p><b>Evaluation criteria:</b></p>
        <p>As per RCI norms (70% score in evaluation test)</p>
        <p>Attendance mandatory all 3 days for all sessions</p>

        <p><b>Platform :</b> Online mode</p>
        <p>Medium of instruction: Marathi</p>

        <p><b>Bank details :</b> Bank Name : Bank of Maharashtra Branch : Fatimanagar, Pune</p>
        <p><b>Account No.</b> 60119187624 / <b>IFSC :</b> MAHB0001444</p>

        <p><b>For any further information call –</b></p>
        <p>8652066187 / 9423581895 / 9762814959 / 8888858988</p>

        <p><b>Email :</b> ayodhyacre@gmail.com</p>

        <p className="registration">
          <b>For registration you can click on the following Link:</b>
        </p>

        <p>
          <b>Link for joining webinar :</b>{" "}
          <a href="https://forms.gle/7sAPCwkaZUQDdl4y8" target="_blank" rel="noreferrer">
            https://forms.gle/7sAPCwkaZUQDdl4y8
          </a>
        </p>

      </div>

      {/* INTERNAL CSS */}
      <style>{`
        .wrapper{
          background:#f2f2f2;
          padding:40px 20px;
          font-family:"Trebuchet MS",sans-serif;
        }

        .mainTitle{
          text-align:center;
          font-size:30px;
          color:#2f557f;
          font-weight:600;
          margin-bottom:30px;
        }

        .imageContainer{
          display:flex;
          justify-content:center;
          margin-bottom:40px;
        }

        .image{
          width:100%;
          max-width:750px;
          height:auto;
          border-radius:8px;
          box-shadow:0 4px 12px rgba(0,0,0,0.15);
        }

        .details{
          max-width:900px;
          margin:auto;
          font-size:16px;
          line-height:1.8;
          color:#222;
        }

        .highlight{
          margin-bottom:20px;
        }

        .red{color:red;}
        .blue{color:blue;}

        .topic{
          margin:15px 0;
        }

        .registration{
          color:blue;
          margin-top:15px;
        }

        a{
          color:blue;
          text-decoration:none;
        }

        a:hover{
          text-decoration:underline;
        }

        /* Tablet */
        @media(max-width:768px){
          .mainTitle{font-size:22px}
          .details{font-size:14px}
        }

        /* Mobile */
        @media(max-width:480px){
          .wrapper{padding:20px 10px}
          .mainTitle{font-size:18px}
          .details{font-size:13px}
        }

      `}</style>

    </div>
  );
}

export default CREPage;
