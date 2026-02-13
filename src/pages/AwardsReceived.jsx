import React from "react";

const AwardsReceived = () => {
  return (
    <>
      <style>
        {`
        .awards-wrapper {
          width: 84%;
          display: flex;
          justify-content: center;
          font-family: 'Merriweather Sans', sans-serif;
        }

        .awards-container {
          width: 90%;
          max-width: 900px; /* prevents extreme left/right stretch */
          margin-top: 20px;
        }

        .awards-title {
          color:#3366ff;
          font-size: 26px;
          font-weight: bold;
          margin-bottom: 5px;
          color:#294a70;
        }

        .awards-subtitle {
          color: #3366ff;
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 15px;
        }

        .section-title {
          font-size: 18px;
          font-weight: bold;
          margin-top: 10px;
          margin-bottom: 5px;
          color: #3366ff;
        }

        ol {
          padding-left: 18px;
        }

        li {
          font-size: 16px;
          margin-bottom: 10px;
          line-height: 1.6;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .awards-container {
            width: 95%;
          }

          .awards-title {
            font-size: 22px;
          }

          .awards-subtitle {
            font-size: 16px;
          }

          li {
            font-size: 15px;
          }
        }
        `}
      </style>

      <div className="awards-wrapper">
        <div className="awards-container">
          <h2 className="awards-title">Awards Received</h2>
          <div className="awards-subtitle">AWARDS & ACCREDITATIONS</div>

          <div className="section-title">Awards:</div>
          <ol>
            <li>
              Federation of Indian Chamber of Commerce & Industries New Delhi
              (FICCI’s) National Award in 1992 for <b>‘Placement & Treatment for Disabled’</b> at the hands of Ex. Prime Minister of India.
            </li>

            <li>
              Ministry of Social Justice & Empowerment, Govt. of India, New Delhi
              <b> ‘National Award – 1999 for the Welfare of People with Disabilities’</b> at the hands of President of India.
            </li>

            <li>
              AIBC Foundation New Delhi, National Award for <b>‘Excellent work in Health & Social Activity’</b> in 2006 at the hands of Governor.
            </li>
          </ol>

          <div className="section-title">Accreditations:</div>
          <ol>
            <li>
              “Very Good Performance” Accredited in Training in the field of Hearing Impairment by Rehabilitation Council of India, NOSJ&E, Govt. of India, New Delhi in 2004.
            </li>
          </ol>
        </div>
      </div>
    </>
  );
};

export default AwardsReceived;
