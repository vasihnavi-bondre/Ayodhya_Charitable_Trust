

// import React from "react";
// import logo from "../assets/logo.png"; // use your actual logo

// const Header = () => {
//   return (
//     <header>
//       {/* ========== TOP INFO BAR ========== */}
//       <div className="top-bar">
//         <span>📞 020 26855460 / 26856141</span>
//         <span>📧 ayodhyatrust@gmail.com</span>
//         <span>
//           📍 51/2 Vikas Nagar, Near SRPF Gate No-2, Wanwadi, Pune 411040
//         </span>
//       </div>

//       {/* ========== MAIN HEADER (LOGO + TITLE) ========== */}
//       <div className="main-header">
//         <div className="logo-section">
//           <img
//             src={logo}
//             alt="Ayodhya Charitable Trust Logo"
//             className="logo"
//           />
//           <h1>Ayodhya Charitable Trust</h1>
//         </div>
//       </div>

//       {/* ========== TABLE-LIKE NAVBAR ========== */}
//       <nav className="table-nav">
//         <div className="nav-row">
//           <div className="nav-cell active">Home</div>

//           {/* ABOUT ACT DROPDOWN (EXACT STYLE LIKE IMAGE) */}
//           <div className="nav-cell dropdown-container">
//             About ACT ▾

//             <div className="dropdown-menu">
//               <div className="dropdown-item">Chairman Message</div>
//               <div className="dropdown-item">Objectives</div>
//               <div className="dropdown-item">Recognition & Affiliation</div>
//               <div className="dropdown-item">
//                 Management Committee Members
//               </div>
//               <div className="dropdown-item">Awards and Achievement</div>
//               <div className="dropdown-item">Career</div>
//             </div>
//           </div>

//           {/* PLACEHOLDERS FOR YOUR OTHER MENUS */}
//           <div className="nav-cell dropdown-container">
//             Hospital ▾
//              <div className="dropdown-menu">
//               <div className="dropdown-item">General Hospital</div>
//               <div className="dropdown-item">E.N.T</div>
//               <div className="dropdown-item">Audiology and speech Thearapy</div>
//               <div className="dropdown-item">
//                 Orthopadic
//               </div>
//               <div className="dropdown-item">Physiotherapy</div>
//               <div className="dropdown-item">opthalmologist</div>
//               <div className="dropdown-item">Speech and  language theraphy</div>
//               <div className="dropdown-item">other special clinic/Units</div>
//             </div>
//             </div>



//           <div className="nav-cell">School's ▾</div>
//           <div className="nav-cell">Courses ▾</div>
//           <div className="nav-cell">ACT ADMISSION ▾</div>
//           <div className="nav-cell">Project ▾</div>
//           <div className="nav-cell">Schemes ▾</div>
//           <div className="nav-cell">Staff ▾</div>
//           <div className="nav-cell">Annual Report ▾</div>
//           <div className="nav-cell">Events</div>
//           <div className="nav-cell">Donate ▾</div>
//           <div className="nav-cell">Contact</div>
//         </div>
//       </nav>

//       {/* ========== INTERNAL CSS ========== */}
//       <style>
//         {`
//         /* -------- TOP BAR -------- */
//         .top-bar {
//           background: #1f3b4d;
//           color: white;
//           display: flex;
//           justify-content: space-between;
//           padding: 8px 20px;
//           font-size: 14px;
//         }

//         /* -------- MAIN HEADER -------- */
//         .main-header {
//           padding: 10px 20px;
//           background: white;
//         }

//         .logo-section {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//         }

//         .logo {
//           width: 55px;
//           height: 55px;
//         }

//         h1 {
//           font-size: 22px;
//           margin: 0;
//           color: #000;
//         }

//         /* -------- TABLE-LIKE NAVBAR -------- */
//         .table-nav {
//           background: #1f3b4d;
//         }

//         .nav-row {
//           display: table;
//           width: 100%;
//           border-collapse: collapse;
//         }

//         .nav-cell {
//           display: table-cell;
//           position: relative; /* IMPORTANT for dropdown positioning */
//           text-align: center;
//           padding: 12px 8px;
//           color: white;
//           font-size: 14px;
//           cursor: pointer;
//           border-right: 1px solid rgba(255,255,255,0.2);
//         }

//         .nav-cell:last-child {
//           border-right: none;
//         }

//         .nav-cell.active {
//           background: #28a745; /* green like your image */
//           font-weight: bold;
//         }

//         /* Hover only for non-dropdown items */
//         .nav-cell:not(.dropdown-container):hover {
//           background: #25465c;
//         }

//         /* -------- DROPDOWN (EXACT MATCH) -------- */
//         .dropdown-container {
//           position: relative;
//         }

//         .dropdown-menu {
//           position: absolute;
//           top: 100%;
//           left: 0;
//           background: #1f3b4d;
//           width: 240px; /* matches your image closely */
//           display: none;
//           z-index: 1000;
//         }

//         .dropdown-container:hover .dropdown-menu {
//           display: block;
//         }

//         .dropdown-item {
//           padding: 10px 12px;
//           color: white;
//           font-size: 14px;
//           border-bottom: 1px solid rgba(255,255,255,0.2);
//           cursor: pointer;
//         }

//         .dropdown-item:last-child {
//           border-bottom: none;
//         }

//         .dropdown-item:hover {
//           background: #25465c;
//         }
//         `}
//       </style>
//     </header>
//   );
// };

// export default Header;

import React from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

const Header = () => {
  return (
    <header>
      {/* ========== TOP INFO BAR ========== */}
      <div className="top-bar">
        <span>📞 020 26855460 / 26856141</span>
        <span>📧 ayodhyatrust@gmail.com</span>
        <span>
          📍 51/2 Vikas Nagar, Near SRPF Gate No-2, Wanwadi, Pune 411040
        </span>
      </div>

      {/* ========== MAIN HEADER (LOGO + TITLE) ========== */}
      <div className="main-header">
        <div className="logo-section">
          <img
            src={logo}
            alt="Ayodhya Charitable Trust Logo"
            className="logo"
          />
          <h1>Ayodhya Charitable Trust</h1>
        </div>
      </div>

      {/* ========== NAVBAR WITH ROUTES ========== */}
      <nav className="table-nav">
        <div className="nav-row">
          <NavLink to="/" className="nav-cell">
            Home
          </NavLink>

          {/* ABOUT ACT DROPDOWN */}
          <div className="nav-cell dropdown-container">
            About ACT ▾

            <div className="dropdown-menu">
              <NavLink to="/chairman-message" className="dropdown-item">
                Chairman Message
              </NavLink>
              <NavLink to="/objectives" className="dropdown-item">
                Objectives
              </NavLink>
              <NavLink to="/recognition" className="dropdown-item">
                Recognition & Affiliation
              </NavLink>
              <NavLink to="/management-committee" className="dropdown-item">
                Management Committee Members
              </NavLink>
              <NavLink to="/awards" className="dropdown-item">
                Awards and Achievement
              </NavLink>
              <NavLink to="/career" className="dropdown-item">
                Career
              </NavLink>
            </div>
          </div>

          {/* HOSPITAL DROPDOWN */}
          <div className="nav-cell dropdown-container">
            Hospital ▾
            <div className="dropdown-menu">
              <NavLink to="/hospital/general" className="dropdown-item">
                General Hospital
              </NavLink>
              <NavLink to="/hospital/ent" className="dropdown-item">
                E.N.T
              </NavLink>
              <NavLink to="/hospital/audiology" className="dropdown-item">
                Audiology and Speech Therapy
              </NavLink>
              <NavLink to="/hospital/orthopedic" className="dropdown-item">
                Orthopedic
              </NavLink>
              <NavLink to="/hospital/physiotherapy" className="dropdown-item">
                Physiotherapy
              </NavLink>
              <NavLink to="/hospital/ophthalmology" className="dropdown-item">
                Ophthalmologist
              </NavLink>
              <NavLink to="/hospital/speech-therapy" className="dropdown-item">
                Speech and Language Therapy
              </NavLink>
              <NavLink to="/hospital/other-clinics" className="dropdown-item">
                Other Special Clinics/Units
              </NavLink>
            </div>
          </div>

          <NavLink to="/schools" className="nav-cell">
            School's ▾
          </NavLink>
          <NavLink to="/courses" className="nav-cell">
            Courses ▾
          </NavLink>
          <NavLink to="/admission" className="nav-cell">
            ACT ADMISSION ▾
          </NavLink>
          <NavLink to="/projects" className="nav-cell">
            Project ▾
          </NavLink>
          <NavLink to="/schemes" className="nav-cell">
            Schemes ▾
          </NavLink>
          <NavLink to="/staff" className="nav-cell">
            Staff ▾
          </NavLink>
          <NavLink to="/annual-report" className="nav-cell">
            Annual Report ▾
          </NavLink>
          <NavLink to="/events" className="nav-cell">
            Events
          </NavLink>
          <NavLink to="/donate" className="nav-cell">
            Donate ▾
          </NavLink>
          <NavLink to="/contact" className="nav-cell">
            Contact
          </NavLink>
        </div>
      </nav>

      {/* ========== INTERNAL CSS (UNCHANGED) ========== */}
      <style>
        {`
        .top-bar {
          background: #1f3b4d;
          color: white;
          display: flex;
          justify-content: space-between;
          padding: 8px 20px;
          font-size: 14px;
        }

        .main-header {
          padding: 10px 20px;
          background: white;
        }

        .logo-section {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .logo {
          width: 55px;
          height: 55px;
        }

        h1 {
          font-size: 22px;
          margin: 0;
          color: #000;
        }

        .table-nav {
          background: #1f3b4d;
        }

        .nav-row {
          display: table;
          width: 100%;
          border-collapse: collapse;
        }

        .nav-cell {
          display: table-cell;
          position: relative;
          text-align: center;
          padding: 12px 8px;
          color: white;
          font-size: 14px;
          text-decoration: none;
          cursor: pointer;
          border-right: 1px solid rgba(255,255,255,0.2);
        }

        .nav-cell:last-child {
          border-right: none;
        }

        .nav-cell.active {
          background: #28a745;
          font-weight: bold;
        }

        .nav-cell:not(.dropdown-container):hover {
          background: #25465c;
        }

        .dropdown-container {
          position: relative;
        }

        .dropdown-menu {
          position: absolute;
          top: 100%;
          left: 0;
          background: #1f3b4d;
          width: 240px;
          display: none;
          z-index: 1000;
        }

        .dropdown-container:hover .dropdown-menu {
          display: block;
        }

        .dropdown-item {
          display: block;
          padding: 10px 12px;
          color: white;
          font-size: 14px;
          text-decoration: none;
          border-bottom: 1px solid rgba(255,255,255,0.2);
        }

        .dropdown-item:hover {
          background: #25465c;
        }
        `}
      </style>
    </header>
  );
};

export default Header;
