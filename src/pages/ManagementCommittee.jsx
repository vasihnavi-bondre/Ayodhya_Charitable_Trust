// import React from "react";

// const ManagementCommittee = () => {
//   return (
//     <>
//       <style>
//         {`
//         .mc-wrapper {
//           width: 85%;
//           display: flex;
//           justify-content: center;
//         }

//         .mc-container {
//           width: 90%;
//           max-width: 900px;
//           margin-top: 20px;
//         }

//         .mc-title {
//           color: #1f3c88;
//           font-size: 26px;
//           font-weight: bold;
//           margin-bottom: 20px;
//         }

//         .member-card {
//           margin-bottom: 20px;
//         }

//         .member-name {
//           font-size: 18px;
//           font-weight: bold;
//         }

//         .member-role {
//           font-size: 15px;
//           color: #555;
//           margin-bottom: 5px;
//         }

//         .address {
//           font-size: 15px;
//           line-height: 1.6;
//         }

//         /* Responsive */
//         @media (max-width: 768px) {
//           .mc-container {
//             width: 95%;
//           }

//           .mc-title {
//             font-size: 22px;
//           }

//           .member-name {
//             font-size: 16px;
//           }

//           .address {
//             font-size: 14px;
//           }
//         }
//         `}
//       </style>

//       <div className="mc-wrapper">
//         <div className="mc-container">
//           <h2 className="mc-title">Management Committee Members</h2>

//           <div className="member-card">
//             <div className="member-name">Mr. Sudhir S. Sable</div>
//             <div className="member-role">(Chairman)</div>
//             <div className="address">
//               Address : <br />
//               4 Cross Road, Near CDA Office, Next to Parvati Villa, Pune Cantonment, <br />
//               Pune Haveli, G.T. Road, Pune Camp 411 001 <br />
//               Res.: 24264327 Off: Bhawani Peth 26386971 <br />
//               Off. Swargate: 24263928 Mob.: 9822029190
//             </div>
//           </div>

//           <div className="member-card">
//             <div className="member-name">Mr. Rajendra S. Dhere</div>
//             <div className="member-role">(Secretary)</div>
//             <div className="address">
//               Address : <br />
//               B35/36/3 Meera Hsg. Society, Shankarsheth Road, Pune 411037 <br />
//               Res: 26453081 / 26454421 Factory: 26970032 / 33 <br />
//               Off: 24475891 / 24473084 / 24455373 Mob.: 9822055299
//             </div>
//           </div>

//           <div className="member-card">
//             <div className="member-name">Mr. Dilip S. Sable</div>
//             <div className="member-role">(Managing Trustee)</div>
//             <div className="address">
//               Address : <br />
//               1182, Shukrawar Peth, Subhash nagar colony, Pune 411 002 <br />
//               Off. Bhawani Peth: 26386971/2/3 <br />
//               Mob.: 9822029188
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default ManagementCommittee;

import React from "react";

const ManagementCommittee = () => {
  return (
    <>
      <style>
        {`
        .mc-wrapper {
          width: 100%;
          display: flex;
          justify-content: center;
          background-color: #efefef;
          padding: 60px 20px;
            font-family: 'Open Sans', sans-serif;

        }

        .mc-container {
          width: 100%;
          max-width: 1100px;
        }

        .mc-title {
          color: #1f3c88;
          font-size: 28px;
          font-weight: bold;
          margin-bottom: 30px;
        }

        .member-card {
          display: flex;
          gap: 20px;
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 1px solid #ccc;
        }

        .member-image img {
          width: 120px;
          height: 120px;
          object-fit: cover;
          border-radius: 4px;
          background: #ddd;
        }

        .member-details {
          flex: 1;
        }

        .member-name {
          font-size: 18px;
          font-weight: bold;
        }

        .member-role {
          font-size: 15px;
          margin-bottom: 6px;
        }

        .address {
          font-size: 15px;
          line-height: 1.6;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .member-card {
            flex-direction: column;
          }

          .member-image img {
            width: 100px;
            height: 100px;
          }

          .mc-title {
            font-size: 22px;
          }

          .member-name {
            font-size: 16px;
          }

          .address {
            font-size: 14px;
          }
        }
        `}
      </style>

      <div className="mc-wrapper">
        <div className="mc-container">
          <h2 className="mc-title">Management Committee Members</h2>

          {/* Existing Members */}
          <div className="member-card">
            <div className="member-details">
              <div className="member-name">Mr. Sudhir S. Sable</div>
              <div className="member-role">(Chairman)</div>
              <div className="address">
                Address : <br />
                4 Cross Road, Near CDA Office, Next to Parvati Villa, Pune
                Cantonment, Pune Haveli, G.T. Road, Pune Camp 411 001 <br />
                Res.: 24264327 Off: Bhawani Peth 26386971 <br />
                Off. Swargate: 24263928 Mob.: 9822029190
              </div>
            </div>
          </div>

          <div className="member-card">
            <div className="member-details">
              <div className="member-name">Mr. Rajendra S. Dhere</div>
              <div className="member-role">(Secretary)</div>
              <div className="address">
                Address : <br />
                B35/36/3 Meera Hsg. Society, Shankarsheth Road, Pune 411037{" "}
                <br />
                Res: 26453081 / 26454421 Factory: 26970032 / 33 <br />
                Off: 24475891 / 24473084 / 24455373 Mob.: 9822055299
              </div>
            </div>
          </div>

          <div className="member-card">
            <div className="member-details">
              <div className="member-name">Mr. Dilip S. Sable</div>
              <div className="member-role">(Managing Trustee)</div>
              <div className="address">
                Address : <br />
                1182, Shukrawar Peth, Subhash nagar colony, Pune 411 002 <br />
                Off. Bhawani Peth: 26386971/2/3 <br />
                Mob.: 9822029188
              </div>
            </div>
          </div>

          {/* ===== Newly Added Members ===== */}

          <div className="member-card">
            <div className="member-details">
              <div className="member-name">Dr. Shyam B. Rajore</div>
              <div className="member-role">(Trustee)</div>
              <div className="address">
                Address : <br />
                B 653 Gita Society, Sachapir Street, Pune 411 001 <br />
                Res: 26334421 Clinic 65212143 <br />
                Mob: 9822028948
              </div>
            </div>
          </div>

          <div className="member-card">
            <div className="member-details">
              <div className="member-name">Mr. Sanjay S. Sable</div>
              <div className="member-role">(Trustee)</div>
              <div className="address">
                Address : <br />
                1182, Shukrawar Peth, Subhash nagar colony, Pune 411 002 <br />
                Res: 24472136 / 24473424 Off: 26386971 / 3 <br />
                Mob.: 9822029189
              </div>
            </div>
          </div>

          <div className="member-card">
            <div className="member-details">
              <div className="member-name">Mr. Arun S. Sable</div>
              <div className="member-role">(Trustee)</div>
              <div className="address">
                Address : <br />
                1182, Shukrawar Peth, Subhash nagar colony, Pune 411 002 <br />
                Off: 26386971 / 2 / 3 <br />
                Mob.: 9822010088
              </div>
            </div>
          </div>

          <div className="member-card">
            <div className="member-image">
              <img src="/director-image.jpg" alt="Mr. L E Kagne" />
            </div>
            <div className="member-details">
              <div className="member-name">Mr. L. E. Kagne</div>
              <div className="member-role">(Director)</div>
              <div className="address">
                Address : <br />
                A3, Maple Tower, Jambhulkar chowk, Wanwadi, Pune 411040 <br />
                Off: 26855460 / 26856141 <br />
                Fax: 26856809 Mob: 9423252940 / 8888858988
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ManagementCommittee;
