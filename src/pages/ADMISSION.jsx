import React from "react";
import creImage from "../assets/Advertise-1-1152x1536.jpg"; // adjust path if needed

function ADMISSION() {
  return (
    <div className="wrapper">
      <h1 className="title">
        ACT Organizing RCI recognized 3 days Online CRE Programme
      </h1>

      <div className="imageContainer">
        <img src={creImage} alt="CRE Programme" className="image" />
      </div>

      <style>{`
        .wrapper{
          background:#f2f2f2;
          padding:40px 20px;
          font-family:"Trebuchet MS",sans-serif;
          text-align:center;
        }

        .title{
          font-size:32px;
          color:#2f557f;
          font-weight:600;
          margin-bottom:30px;
        }

        .imageContainer{
          display:flex;
          justify-content:center;
        }

        .image{
          width:100%;
          max-width:700px;
          height:auto;
          border-radius:8px;
          box-shadow:0 4px 12px rgba(0,0,0,0.15);
        }

        /* Tablet */
        @media(max-width:768px){
          .title{font-size:22px}
          .image{max-width:90%}
        }

        /* Mobile */
        @media(max-width:480px){
          .title{font-size:18px}
          .wrapper{padding:20px 10px}
        }
      `}</style>
    </div>
  );
}

export default ADMISSION;
