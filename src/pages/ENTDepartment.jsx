import React from "react";

export default function ENTDepartment() {
  return (
    <div className="ent-wrapper">
      <div className="ent-container">
        <h1 className="ent-title">E.N.T</h1>
        <p className="ent-description">
          Ayodhya Trusts ENT hospital is one of the most advanced speciality ENT Hospital in Pune. It has Out Patient Department (OPD) which caters to patients with Ear, Nose & Throat complaints and has a fully equipped operation theatre for Ear, Nose & Throat surgeries. It has facilities to all the necessary investigations related to ear nose and throat.
        </p>
      </div>

      <style>{`
        .ent-wrapper {
          // background-color: #f2f2f2;
          padding: 60px 20px;
          display: flex;
          justify-content: center;
        }

        .ent-container {
          max-width: 1000px;
          width: 100%;
        }

        .ent-title {
          font-size: 48px;
          font-weight: 600;
          color: #1f4e79;
          margin-bottom: 20px;
          letter-spacing: 2px;
        }

        .ent-description {
          font-size: 20px;
          line-height: 1.8;
          color: #4a4a4a;
          max-width: 900px;
        }

        /* Responsive Styles */
        @media (max-width: 768px) {
          .ent-wrapper {
            padding: 40px 15px;
          }

          .ent-title {
            font-size: 36px;
          }

          .ent-description {
            font-size: 18px;
            line-height: 1.6;
          }
        }

        @media (max-width: 480px) {
          .ent-title {
            font-size: 28px;
          }

          .ent-description {
            font-size: 16px;
          }
        }
      `}</style>
    </div>
  );
}
// export default ENTDepartment;