

import React from "react";
import chairmanImg from "../assets/Chairman.jpg";

const ChairmanMessage = () => {
  return (
    <div className="page-wrapper">
      <style>
        {`
        .page-wrapper{
          width:100%;
          max-width:1200px;
          padding:40px 60px;
          // font-family: Arial, Helvetica, sans-serif;
          font-family: 'Open Sans', sans-serif;
          box-sizing:border-box;
          margin:0 auto;
        }
        .heading{
          font-size:28px;
          font-weight:bold;
          color:#0b4f9c;
          margin-bottom:6px;
        }
        .sub-heading{
          font-size:20px;
          color:#0f8a3c;
          margin-bottom:20px;
        }
        .content-row{
          display:flex;
          align-items:flex-start;
          gap:30px;
        }
        .left-image{
          width:220px;
          min-width:220px;
        }
        .left-image img{
          width:100%;
          height:auto;
          border-radius:2px;
          display:block;
        }
        .img-text{
          text-align:left;
          font-size:14px;
          margin-top:6px;
          color:#000;
        }
        .text-content{
          font-size:18px;
          line-height:1.6;
          color:#000;
        }
        .text-content p{
          margin:0 0 12px 0;
        }
        .full-width-below{
          margin-top:15px;
          font-size:15px;
          line-height:1.6;
        }
        .aims-list{
          margin-top:10px;
          padding-left:18px;
        }
        .aims-list li{
          margin-bottom:6px;
        }
        @media (max-width:768px){
          .content-row{
            flex-direction:column;
          }
          .left-image{
            width:180px;
          }
        }
        `}
      </style>

      <div className="heading">Chairman Message</div>
      <div className="sub-heading">Mr. Sudhir S. Sable</div>

      <div className="content-row">
        <div className="left-image">
          <img src={chairmanImg} alt="Chairman" />
          <div className="img-text">Chairman, Ayodhya Charitable Trust</div>
        </div>

        <div className="text-content">
          <p>
            With total world population of 650 million, persons with disabilities constitute the largest majority. As per united nation report 10 percent of population in underdeveloped countries is facing disabilities of one or the other type. If we include family members, advocates and all those affected by the problem of disabilities this is a high as 25 percent of population. Moreover this number is constantly increasing through population growth, medical advances and aging process. As we know education is not a privilege, but the basic right of mankind and it has a major role in every individual's life including persons with disabilities. The available programmes due to various micro and macro factors are not effectively reached and or dispersed across the country for persons with disabilities.
          </p>

          <p>
            Apart from Disability sector institute provides Health & Medical services to Rural & Urban population to overcome the diseases by providing treatment & surgical correction.
          </p>
        </div>
      </div>

      {/* TEXT + LIST STARTING FROM LEFT UNDER IMAGE */}
      <div className="full-width-below">
        <p>
          Therefore, Ayodhya Charitable Trust is a medium for providing health – Medical services, Social services, Special Education & Training and Rehabilitation services to general population and persons with Hearing Impairment and Associated Disabilities since 1977 under one umbrella with the aims of :-
        </p>

        <ol className="aims-list">
          <li>To provide health and medical services in Rural & Urban area</li>
          <li>To provide social services</li>
          <li>To help in Prevention, Detection, Treatment and Intervention of Persons with Disabilities</li>
          <li>To provide Rehabilitation services to Person with Disabilities</li>
          <li>To provide special education services to Children with Hearing Impairment</li>
          <li>Manpower Development in the field of Special Education & Rehabilitation</li>
        </ol>
      </div>
    </div>
  );
};

export default ChairmanMessage;
