import React from "react";

const GeneralHospital = () => {
  return (
    <>
      <style>
        {`
        .gh-wrapper {
          width: 100%;
          display: flex;
          justify-content: center;
        }

        .gh-container {
          width: 90%;
          max-width: 1000px;
          margin-top: 20px;
        }

        .gh-title {
          color: #1f3c88;
          font-size: 26px;
          font-weight: bold;
          margin-bottom: 10px;
        }

        .section {
          margin-bottom: 15px;
        }

        .section p {
          margin: 5px 0;
        }

        .fees {
          font-weight: bold;
          margin-top: 10px;
        }

        .table-wrapper {
          overflow-x: auto;
          margin-top: 15px;
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        th, td {
          border: 1px solid #ddd;
          padding: 8px;
          text-align: left;
        }

        th {
          background-color: #f2f2f2;
          font-weight: bold;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .gh-container {
            width: 95%;
          }

          .gh-title {
            font-size: 22px;
          }

          th, td {
            font-size: 14px;
            padding: 6px;
          }
        }
          .section b {
  font-size: 16px;
}

.section p {
  margin: 6px 0;
}
  .section {
  margin-bottom: 15px;
}

.section b {
  font-size: 16px;
}


        `}
      </style>

      <div className="gh-wrapper">
        <div className="gh-container">
          <h2 className="gh-title">General Hospital</h2>

          <div className="section">
            <p><b>A) O.P.D. – Out Patient Department:</b></p>
            <p>• Free General O.P.D. for all patients</p>
            <p>• Free Consultation of Specialist doctors – E.N.T., Eye & Orthopaedic</p>
            <p>• Free First Aid medicines</p>
            <p>• Homeopathy medicines in Concessional Rates</p>
          </div>

          <div className="fees">
            <p>Registration Fees : New Rs. 30/-</p>
            <p>Follow up Rs. 10/-</p>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Sr.No.</th>
                  <th>Department</th>
                  <th>Doctor’s Name</th>
                  <th>Days</th>
                  <th>Timing</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>Ear-Nose-Throat (ENT)</td>
                  <td>
                    Dr. P.K. Bhagat <br />
                    Dr. Robert Lobo
                  </td>
                  <td>
                    Mon to Sat <br />
                    Tue & Thurs
                  </td>
                  <td>
                    09.00 a.m. to 1.00 p.m. <br />
                    11.00 a.m. to 1.00 p.m.
                  </td>
                </tr>

                <tr>
                  <td>2</td>
                  <td>Ophthalmology</td>
                  <td>Dr. Jayita Ganguli</td>
                  <td>Mon & Fri</td>
                  <td>11.00 a.m. to 1.00 p.m.</td>
                </tr>

                <tr>
                  <td>3</td>
                  <td>Orthopedic</td>
                  <td>Dr. Vinod Rajpure</td>
                  <td>Mon & By Appointment</td>
                  <td>11.00 a.m. to 1.00 p.m.</td>
                </tr>

                <tr>
                  <td>4</td>
                  <td>Physiotherapy</td>
                  <td>Dr. Poonam Agarwal</td>
                  <td>Mon to Sat</td>
                  <td>10.00 a.m. to 1.00 p.m.</td>
                </tr>

                <tr>
                  <td>5</td>
                  <td>Homeopathy</td>
                  <td>Dr. Madhavi Khirsagar</td>
                  <td>Mon, Tues, Fri</td>
                  <td>10.30 a.m. to 12.30 p.m.</td>
                </tr>

                <tr>
                  <td>6</td>
                  <td>General OPD</td>
                  <td>Dr. Sunita Padale</td>
                  <td>Mon. to Sat</td>
                  <td>09.00 a.m. to 5.00 p.m.</td>
                </tr>
              </tbody>
            </table>
          </div>
                    {/* IPD Section */}
          <div className="section" style={{ marginTop: "20px" }}>
            <p><b>2) I.P.D. – Indoor Patient Department:</b></p>
            <p>• 10 bedded well furnished department</p>
          </div>

          {/* OT Section */}
          <div className="section">
            <p><b>3) O.T. – Operation Theatre:</b></p>
            <p>• Well equipped O.T. with trained staff</p>
            <p>• All surgeries in concessional rates</p>
          </div>

          {/* Types of Surgeries */}
          <div className="section">
            <p style={{ color: "orange", fontWeight: "bold" }}>
              Types of Surgeries:
            </p>

            <p><b>A) Nose : Septoplasty :</b></p>
            <p>• Fess for nasal polyp</p>
            <p>• Young’s op. and treatment for Atrophic Rhinitis</p>
            <p>• Maxillofacial surgery</p>
            <p>• Rhinoplasty</p>
            <p>• And other’s nose surgery</p>

            <p style={{ marginTop: "10px" }}><b>B) Ear : Tympanoplasty :</b></p>
            <p>• Mastoidectomy</p>
            <p>• Stapedectomy</p>
            <p>• Inner ear surgery</p>

            <p style={{ marginTop: "10px" }}><b>C) Throat : Tonsillectomy</b></p>
            <p>• Oropharyngeal surgery</p>
            <p>• Micro laryngeal surgery for change in voice</p>
            <p>• Surgeries for snoring problems with advanced technologies</p>

            <p style={{ marginTop: "10px" }}><b>D) Head & Neck Cancer operation</b></p>
            <p>• Laryngectomy – Ca Larynx</p>
            <p>• Maxillectomy</p>
            <p>• Parotid surgeries for (Salivary gland Tumor)</p>
            <p>• Thyroid surgeries</p>

            <p style={{ marginTop: "10px" }}><b>E) Cataract & Related surgeries</b></p>

            <p style={{ marginTop: "10px" }}><b>F) Gynecology & Obst. surgical procedures</b></p>
            <p>• ANC Clinic weekly</p>
            <p>• Planned Obstetrics procedures</p>
            <p>• Routine gynecological surgical procedures</p>
          </div>
          {/* Other specialty services */}
<div className="section">
  <p style={{ marginTop: "10px" }}>
    <b>G) Other specialty services & surgical procedures</b>
  </p>
  <p>• General surgeries</p>
  <p>• Orthopedic</p>
  <p>• Maxillo Facial Surgery</p>
  <p>• Dental services</p>
  <p>• Cancer surgeries</p>

  <p style={{ marginTop: "10px" }}>
    <b>H) Medicine & related branches consultations & treatment</b>
  </p>
</div>

{/* Audiological Services */}
<div className="section">
  <p><b>4) Specialized Audiological Services In Concessional Rates</b></p>
  <p>• Pure tone Audiometry</p>
  <p>• Impedance Audiometry</p>
  <p>• B.E.R.A. Test</p>
  <p>• Speech Audiometry</p>
  <p>• Special tests for ENT Disorders</p>
  <p>• Hearing Aid counseling & guidance</p>
</div>

{/* Hearing Aids */}
<div className="section">
  <p><b>5) Hearing Aids – All types</b></p>
  <p>• Pocket Model</p>
  <p>• Behind The Ear – BTE Available in 10 to 30% Concessional Rate</p>
  <p>• In The Canal – ITC</p>
</div>

{/* Speech Therapy */}
<div className="section">
  <p><b>6) Speech Therapy : In Concessional Rates</b></p>
  <p>• Speech & Language Assessment</p>
  <p>
    • Speech & Language therapy (for Hearing Impaired, Mental Retardation,
    Autism, Cerebral Palsy, Other Speech & Language disorders)
  </p>
  <p>• Articulation Therapy</p>
  <p>• Voice Therapy</p>
  <p>• Fluency Therapy</p>
</div>

{/* Physiotherapy */}
<div className="section">
  <p><b>7) Physiotherapy : In Concessional Rates</b></p>
  <p><b>Electrotherapy Treatment:</b></p>
  <p>• SWD (Short Wave Diathermy)</p>
  <p>• IFT (Interferential therapy)</p>
  <p>• US – Therapeutic Ultrasound</p>
  <p>• TENS</p>
  <p>• Paraffin Wax Bath</p>

  <p style={{ marginTop: "10px" }}><b>Exercise Therapy:</b></p>
  <p>• Muscular pain – Strains</p>
  <p>• Joint pain due to arthritis</p>
  <p>• Joint Replacement</p>
  <p>• Strike (Paralysis)</p>
  <p>• Spondylitis</p>
  <p>• Rheumatoid Arthritis</p>
  <p>• Sprains etc</p>
</div>


        </div>
      </div>
    </>
  );
};

export default GeneralHospital;
