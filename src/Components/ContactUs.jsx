

import React from "react";

const ContactUs = () => {
  return (
    <div className="wrapper">
      <div className="container">
        <h2>Contact Us</h2>
        <h3>Ayodhya Charitable Trust</h3>

        <div className="address">
          <p>51/2 Vikas Nagar,</p>
          <p>Near SRPF Gate No - 2,</p>
          <p>Wanwadi, Pune 411040</p>
          <p>Phone: 020 26855460 / 26856141</p>
          <p>Fax: 020 2685609</p>
          <p>Email: ayodhyatrust@gmail.com</p>
        </div>
      </div>

      <style>{`
        .wrapper {
          width: 100%;
          display: flex;
          justify-content: center;
          padding: 30px 0;
        }

        .container {
          width: 90%;
          max-width: 900px;
          text-align: left;
          font-family: Arial, sans-serif;
        }

        h2 {
          color: #0b2b5c;
          margin-bottom: 5px;
          font-size: 24px;
        }

        h3 {
          color: #ff6600;
          font-weight: normal;
          margin-bottom: 10px;
          font-size: 18px;
        }

        .address p {
          margin: 4px 0;
          font-size: 15px;
        }

        /* Responsive */

        @media (max-width: 768px) {
          h2 { font-size: 22px; }
          h3 { font-size: 17px; }
          .address p { font-size: 14px; }
        }

        @media (max-width: 480px) {
          h2 { font-size: 20px; }
          h3 { font-size: 16px; }
          .address p { font-size: 13px; }
        }
      `}</style>
    </div>
  );
};

export default ContactUs;
