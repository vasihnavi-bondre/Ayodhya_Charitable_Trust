import React, { useState } from "react";

/* ---- Import PDFs ---- */
import report2020 from "../assets/report.pdf";
import report2019 from "../assets/report1.pdf";
import report2018 from "../assets/report2016-1.pdf";
import report2017 from "../assets/report2017.pdf";

function AnnualReports() {
  const [selectedPDF, setSelectedPDF] = useState(null);

  return (
    <div className="wrapper">
      <div className="container">
        <h1 className="title">Annual Reports of Last Four Year</h1>

        <div className="links">
          <span onClick={() => setSelectedPDF(report2020)}>
            Annual Report of 2020–21
          </span>

          <span onClick={() => setSelectedPDF(report2019)}>
            Annual Report of 2019–20
          </span>

          <span onClick={() => setSelectedPDF(report2018)}>
            Annual Report of 2018–19
          </span>

          <span onClick={() => setSelectedPDF(report2017)}>
            Annual Report of 2017–18
          </span>
        </div>

        {selectedPDF && (
          <div className="pdfContainer">
            <iframe
              src={selectedPDF}
              title="Annual Report PDF"
              width="100%"
              height="600px"
            />
          </div>
        )}
      </div>

      <style>{`
        .wrapper {
          background-color: #f3f3f3;
          min-height: 60vh;
          padding: 50px 60px;
          font-family: Arial, Helvetica, sans-serif;
        }

        .container {
          max-width: 1200px;
          margin: auto;
        }

        .title {
          font-size: 35px;
          color: #2b4c7e;
          margin-bottom: 30px;
        }

        .links {
          display: flex;
          flex-direction: column;
          gap: 25px;
          margin-bottom: 40px;
        }

        .links span {
          font-size: 24px;
          color: blue;
          cursor: pointer;
        }

        .links span:hover {
          text-decoration: underline;
        }

        .pdfContainer {
          background: #fff;
          padding: 20px;
          border-radius: 6px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.1);
        }

        iframe {
          border: none;
          width: 100%;
          height: 80vh;
        }

        @media (max-width: 768px) {
          .wrapper {
            padding: 30px 20px;
          }

          .title {
            font-size: 28px;
          }

          .links span {
            font-size: 18px;
          }

          iframe {
            height: 60vh;
          }
        }
      `}</style>
    </div>
  );
}

export default AnnualReports;
