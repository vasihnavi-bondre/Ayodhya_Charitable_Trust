import React from "react";

export default function Other() {
  return (
    <div className="speech-wrapper">
      <div className="speech-container">
        <h1 className="speech-title">Other Special Clinics/Units</h1>
        
        
        {/* <h2 className="speech-subtitle">A) The diagnostic and rehabilitation services offered at the Speech and Language clinic includes:</h2> */}
        
        <ul className="speech-list">
          <li className="speech-list-item">A) Auditory Verbal Therapy (AVT) unit for Cochlear implant children..</li>
          <li className="speech-list-item">B) Autism Spectrum Disorders (ASD) Unit.</li>
          <li className="speech-list-item">C) Group Therapy and Activity based sessions..</li>
         
        </ul>
      </div>

      <style>{`
        .speech-wrapper {
          padding: 60px 20px;
          display: flex;
          justify-content: center;
        }

        .speech-container {
          max-width: 1111px;
          width: 100%;
        }

        .speech-title {
          font-size: 40px;
          font-weight: 600;
          color: #1f4e79;
          margin-bottom: 20px;
          letter-spacing: 2px;
        }

        .speech-description {
          font-size: 20px;
          line-height: 1.8;
          color: #4a4a4a;
          max-width: 900px;
          margin-bottom: 30px;
        }

        .speech-subtitle {
          font-size: 28px;
          font-weight: 500;
          color: #1f4e79;
          margin-bottom: 25px;
          margin-top: 10px;
        }

        .speech-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .speech-list-item {
          font-size: 18px;
          line-height: 1.8;
          color: #4a4a4a;
          margin-bottom: 12px;
          padding-left: 25px;
          position: relative;
        }

        .speech-list-item:before {
          content: "•";
          color: #1f4e79;
          font-size: 24px;
          position: absolute;
          left: 0;
          top: -2px;
        }

        /* Responsive Styles */
        @media (max-width: 768px) {
          .speech-wrapper {
            padding: 40px 15px;
          }

          .speech-title {
            font-size: 36px;
          }

          .speech-subtitle {
            font-size: 24px;
          }

          .speech-description {
            font-size: 18px;
            line-height: 1.6;
          }

          .speech-list-item {
            font-size: 16px;
            line-height: 1.6;
            padding-left: 22px;
          }
        }

        @media (max-width: 480px) {
          .speech-title {
            font-size: 28px;
          }

          .speech-subtitle {
            font-size: 20px;
          }

          .speech-description {
            font-size: 16px;
          }

          .speech-list-item {
            font-size: 15px;
          }
        }
      `}</style>
    </div>
  );
}