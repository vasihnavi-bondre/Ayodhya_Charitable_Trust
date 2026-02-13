import React from "react";

function ManpowerDevelopment() {
  return (
    <div className="wrapper">
      <div className="container">

        <h1 className="mainTitle">Manpower Development</h1>
        <p className="subTitle">
          AYODHYA CHARITABLE TRUST'S COLLEGE OF SPECIAL EDUCATION – PUNE
        </p>
        <p className="programTitle">
          MANPOWER DEVELOPMENT PROGRAMME IN SPECIAL EDUCATION & REHABILITATION
        </p>

        <div className="tableWrapper">
          <table>
            <thead>
              <tr>
                <th>S. No.</th>
                <th>Type of Course</th>
                <th>Duration of Course</th>
                <th>No. of Batches conducted</th>
                <th>No. of Trainees Trained by March 2016</th>
              </tr>
            </thead>

            <tbody>
              <tr className="sectionRow">
                <td colSpan="5">*College of Special Education</td>
              </tr>

              <tr>
                <td>1</td>
                <td>Bachelor of Education -Spl.Ed. B.Ed. (Hearing Impairment) Regular</td>
                <td>1 year</td>
                <td>6</td>
                <td>98</td>
              </tr>

              <tr>
                <td>2</td>
                <td>Diploma in Education Spl.Ed. (Hearing Impaired)</td>
                <td>2 years</td>
                <td>17</td>
                <td>328</td>
              </tr>

              <tr>
                <td>3</td>
                <td>Diploma in Hearing Language & Speech – DHLS</td>
                <td>1 year</td>
                <td>12</td>
                <td>203</td>
              </tr>

              <tr>
                <td>4</td>
                <td>B.Ed.-SE-DE – (HI)- Bachelor of Education Special Education-Distance Education HI</td>
                <td>2 years</td>
                <td>12</td>
                <td>367</td>
              </tr>

              <tr>
                <td>5</td>
                <td>Post Graduate Professional Diploma in Special Education (P.G.P.D.(SE-DE)(HI))</td>
                <td>1 year</td>
                <td>5</td>
                <td>70</td>
              </tr>

              <tr>
                <td>6</td>
                <td>Foundation Course on Education of children with Disabilities</td>
                <td>3 months</td>
                <td>21</td>
                <td>741</td>
              </tr>

              <tr>
                <td>7</td>
                <td>P.G.D.M.D. – Post Graduate Diploma in Disability Management</td>
                <td>1 year</td>
                <td>2</td>
                <td>4</td>
              </tr>

              <tr>
                <td>8</td>
                <td>Continue Rehabilitation Education Programme – C.R.E. / Workshop</td>
                <td>5 days</td>
                <td>59</td>
                <td>1688</td>
              </tr>

              <tr>
                <td>9</td>
                <td>30 days Training Programme on ‘Cross Disability’ Inclusive Education for Mobile teachers-SSA</td>
                <td>30 days</td>
                <td>2</td>
                <td>68</td>
              </tr>

              <tr>
                <td>10</td>
                <td>Foundation Course on Education of children with Disabilities (FC-SE) online</td>
                <td>3 months</td>
                <td>1</td>
                <td>9</td>
              </tr>

              <tr>
                <td>11</td>
                <td>6 Days Training Programme for In-service Resource Teacher on Cross (Multi) Disability in inclusive Education – in SSA</td>
                <td>6 days</td>
                <td>2</td>
                <td>81</td>
              </tr>

              <tr className="sectionRow">
                <td colSpan="5">* Previous Programme</td>
              </tr>

              <tr>
                <td>12</td>
                <td>National Bridge Course in the field of Hearing Impairment & Associated Disabilities</td>
                <td>1 month</td>
                <td>9</td>
                <td>208</td>
              </tr>

              <tr>
                <td>13</td>
                <td>Massive National Programme for P.H.C Medical Officers on ‘Disability Management Health Centers’</td>
                <td>3 days</td>
                <td>38</td>
                <td>772</td>
              </tr>

              <tr>
                <td>14</td>
                <td>National Orientation Course on ‘Disability Management for Health Administrators’</td>
                <td>1 day</td>
                <td>2</td>
                <td>80</td>
              </tr>

              <tr>
                <td>15</td>
                <td>Foundation Course for IED Teachers in DPEP/SSA – 45 days programme</td>
                <td>45 days</td>
                <td>9</td>
                <td>216</td>
              </tr>

              <tr>
                <td>16</td>
                <td>Bachelor of Audiology & Speech Language Pathology (BASLP)</td>
                <td>4 years</td>
                <td>2</td>
                <td>14</td>
              </tr>

              <tr className="totalRow">
                <td colSpan="4">TOTAL</td>
                <td>4,947</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>

      <style>{`
        .wrapper{
          background:#f2f2f2;
          padding:30px 40px;
          font-family: Arial, Helvetica, sans-serif;
          color:#333;
        }

        .container{
          max-width:1200px;
          margin:auto;
        }

        .mainTitle{
          font-size:26px;
          color:#2b4c7e;
          margin-bottom:6px;
        }

        .subTitle{
          font-size:14px;
          font-weight:700;
          color:#1a7f37;
          margin-bottom:8px;
        }

        .programTitle{
          font-size:13px;
          font-weight:600;
          margin-bottom:20px;
        }

        .tableWrapper{
          overflow-x:auto;
          background:#fff;
          border:1px solid #ccc;
        }

        table{
          width:100%;
          border-collapse:collapse;
          min-width:1100px;
        }

        th, td{
          border:1px solid #ccc;
          padding:10px;
          font-size:13px;
          text-align:center;
          vertical-align:top;
        }

        th{
          background:#e6e6e6;
          font-weight:600;
        }

        td:nth-child(2){
          text-align:left;
        }

        .sectionRow td{
          background:#f9f9f9;
          font-weight:600;
          text-align:left;
        }

        .totalRow{
          font-weight:700;
          background:#f5f5f5;
          font-size:15px;
        }

        .totalRow td{
          text-align:center;
        }

        @media(max-width:768px){
          .wrapper{
            padding:20px;
          }
          .mainTitle{
            font-size:20px;
          }
        }

      `}</style>
    </div>
  );
}

export default ManpowerDevelopment;
