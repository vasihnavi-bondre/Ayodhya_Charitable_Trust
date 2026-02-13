import React from "react";

export default function AudiologyDepartment() {
  return (
    <div className="audiology-wrapper">
      <div className="audiology-container">
        <h1 className="audiology-title">Audiology and Speech Therapy</h1>
        <p className="audiology-description">
          The Hearing clinic provides hearing assessment, intervention, and rehabilitation.
        </p>
        
        <h2 className="audiology-subtitle">A) Services offered at the Hearing clinic include:</h2>
        
        <ul className="audiology-list">
          <li className="audiology-list-item">Behavioral Observation Audiometry Test (BOA)</li>
          <li className="audiology-list-item">Play and Visual Reinforcement Audiometry Test</li>
          <li className="audiology-list-item">Pure tone Audiometry Test</li>
          <li className="audiology-list-item">Prescription for appropriate hearing aids and assistive listening devices are provided.</li>
          <li className="audiology-list-item">For HAT (Hearing aid trials) Conventional, programmable and digital hearing aids are available.</li>
          <li className="audiology-list-item">Training / counseling regarding use of hearing aid and maintenance along with care of hearing.</li>
          <li className="audiology-list-item">Guidelines for auditory training, Motherese, speech and language stimulation, speech reading and communication strategies.</li>
        </ul>
      </div>

      <style>{`
        .audiology-wrapper {
          padding: 60px 20px;
          display: flex;
          justify-content: center;
        }

        .audiology-container {
          max-width: 1111px;
          width: 100%;
        }

        .audiology-title {
          font-size: 40px;
          font-weight: 600;
          color: #1f4e79;
          margin-bottom: 20px;
          letter-spacing: 2px;
        }

        .audiology-description {
          font-size: 20px;
          line-height: 1.8;
          color: #4a4a4a;
          max-width: 900px;
          margin-bottom: 30px;
        }

        .audiology-subtitle {
          font-size: 28px;
          font-weight: 500;
          color: #1f4e79;
          margin-bottom: 25px;
          margin-top: 10px;
        }

        .audiology-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .audiology-list-item {
          font-size: 18px;
          line-height: 1.8;
          color: #4a4a4a;
          margin-bottom: 12px;
          padding-left: 25px;
          position: relative;
        }

        .audiology-list-item:before {
          content: "•";
          color: #1f4e79;
          font-size: 24px;
          position: absolute;
          left: 0;
          top: -2px;
        }

        /* Responsive Styles */
        @media (max-width: 768px) {
          .audiology-wrapper {
            padding: 40px 15px;
          }

          .audiology-title {
            font-size: 36px;
          }

          .audiology-subtitle {
            font-size: 24px;
          }

          .audiology-description {
            font-size: 18px;
            line-height: 1.6;
          }

          .audiology-list-item {
            font-size: 16px;
            line-height: 1.6;
            padding-left: 22px;
          }
        }

        @media (max-width: 480px) {
          .audiology-title {
            font-size: 28px;
          }

          .audiology-subtitle {
            font-size: 20px;
          }

          .audiology-description {
            font-size: 16px;
          }

          .audiology-list-item {
            font-size: 15px;
          }
        }
      `}</style>
    </div>
  );
}