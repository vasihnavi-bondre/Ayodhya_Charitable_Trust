import React from "react";

function CentralGovtProject() {
  return (
    <div className="wrapper">
      <div className="content">

        <h1 className="title">Central Govt. Project</h1>

        <p className="topLink">
          <a href="#">
            CENTRAL GOVT. PROJECTS: Sponsored by Ministry of Social Justice & Empowerment, Department of Disability Affairs, New Delhi.
          </a>
        </p>

        <ol className="projectList">

          <li>
            <span className="linkText">
              Centre for Disabled – Treatment & Rehabilitation:
            </span>{" "}
            Sponsored by Ministry of Social Justice & Empowerment, Govt. of India, New Delhi since 1998-99. Under this project we provide Rehabilitation services and Treatment to Hearing Impairment, Vision Impairment and Locomotors Disabilities. 2,000 to 2,500 patients take benefit every year. In 2020-21: 992 beneficiaries.
          </li>

          <li>
            <span className="linkText">
              Aids / Appliances Distribution Project under A.D.I.P. Scheme:
            </span>{" "}
            Sponsored by Ministry of Social Justice & Empowerment, New Delhi since 1990-91. Under this project we conduct Free Disability Detection Camps in different parts of Maharashtra and other states and fitting of Aids / Appliances to Disabled patients as per their requirements. 500 to 1000 Aids & Appliances are provided every year till date we have conducted 725 camps and examined 2,24,102 patients and distributed 39,111 aids/appliances to poor patients in 2020-21 – patients received aids / appliances.
          </li>

          <li>
            <span className="linkText">
              Man Power Development – Teachers Training Programme:
            </span>{" "}
            Sponsored by Ministry of Social Justice & Empowerment, New Delhi. Under this project we run Diploma in Education – Special Education (Hearing Impairment). 25 students for 1st year and 25 students for 2nd year are admitted every year.
          </li>

        </ol>

        <div className="beneficiaries">
          <p>In 2014-15: &nbsp; 40 &nbsp; beneficiaries</p>
          <p>2015-16: &nbsp;&nbsp;&nbsp;&nbsp; 42 &nbsp; beneficiaries</p>
          <p>2016-17: &nbsp;&nbsp;&nbsp;&nbsp; 42 &nbsp; beneficiaries</p>
          <p>2017-18: &nbsp;&nbsp;&nbsp;&nbsp; 44 beneficiaries</p>
          <p>2018-19: &nbsp;&nbsp;&nbsp;&nbsp; 35 beneficiaries</p>
          <p>2019-20: &nbsp;&nbsp;&nbsp;&nbsp; 32 beneficiaries</p>
          <p>2020-21: &nbsp;&nbsp;&nbsp;&nbsp; 21 beneficiaries</p>
        </div>

      </div>

      {/* INTERNAL CSS */}
      <style>{`

        .wrapper{
          // background:#e9e9e9;
          min-height:100vh;
          padding:40px 60px;
          font-family: Arial, Helvetica, sans-serif;
        }

        .content{
          max-width:1100px;
        }

        .title{
          font-size:32px;
          color:#2f557f;
          margin-bottom:15px;
          font-weight:500;
        }

        .topLink a{
          color:#0033cc;
          text-decoration:underline;
          font-size:15px;
        }

        .projectList{
          margin-top:25px;
          padding-left:20px;
          font-size:15px;
          color:#333;
          line-height:1.7;
        }

        .projectList li{
          margin-bottom:30px;
        }

        .linkText{
          color:#0033cc;
          text-decoration:underline;
          font-weight:500;
        }

        .beneficiaries{
          margin-top:20px;
          font-size:15px;
          color:#333;
        }

        .beneficiaries p{
          margin:12px 0;
        }

        /* RESPONSIVE */
        @media(max-width:992px){
          .wrapper{
            padding:30px 30px;
          }
        }

        @media(max-width:600px){
          .wrapper{
            padding:20px 15px;
          }

          .title{
            font-size:24px;
          }

          .projectList{
            font-size:14px;
          }

          .beneficiaries{
            font-size:14px;
          }
        }

      `}</style>
    </div>
  );
}

export default CentralGovtProject;
