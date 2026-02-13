
// import React, { useState } from "react";
// import { NavLink } from "react-router-dom";
// import logo from "../assets/logo.png";

// const Header = () => {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(null);

//   const toggleMobileMenu = () => {
//     setMobileMenuOpen(!mobileMenuOpen);
//     setOpenDropdown(null);
//   };

//   const toggleDropdown = (menuName) => {
//     if (openDropdown === menuName) {
//       setOpenDropdown(null);
//     } else {
//       setOpenDropdown(menuName);
//     }
//   };

//   const closeMenus = () => {
//     setMobileMenuOpen(false);
//     setOpenDropdown(null);
//   };

//   return (
//     <header>
//       {/* ========== TOP INFO BAR ========== */}
//       <div className="top-bar">
//         <span>📞 020 26855460 / 26856141</span>
//         <span className="top-email">📧 ayodhyatrust@gmail.com</span>
//         <span className="top-address">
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

//         {/* ========== MOBILE MENU BUTTON ========== */}
//         <button className="mobile-menu-button" onClick={toggleMobileMenu}>
//           ☰
//         </button>
//       </div>

//       {/* ========== NAVBAR WITH ROUTES ========== */}
//       <nav className={`table-nav ${mobileMenuOpen ? "mobile-open" : ""}`}>
//         <div className="nav-row">
//           <NavLink
//             to="/"
//             className={({ isActive }) =>
//               isActive ? "nav-cell active" : "nav-cell"
//             }
//             onClick={closeMenus}
//           >
//             Home
//           </NavLink>

//           {/* ABOUT ACT DROPDOWN */}
//           <div className="nav-cell dropdown-container">
//             <div
//               className="dropdown-trigger"
//               onClick={() => toggleDropdown("about")}
//             >
//               About ACT ▾
//             </div>
//             <div
//               className={`dropdown-menu ${openDropdown === "about" ? "open" : ""}`}
//             >
//               <NavLink
//                 to="/chairman-message"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 Chairman Message
//               </NavLink>
//               <NavLink
//                 to="/objectives"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 Objectives
//               </NavLink>
//               <NavLink
//                 to="/recognition"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 Recognition & Affiliation
//               </NavLink>
//               <NavLink
//                 to="/management-committee"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 Management Committee Members
//               </NavLink>
//               <NavLink
//                 to="/awards"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 Awards and Achievement
//               </NavLink>
//               <NavLink
//                 to="/career"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 Career
//               </NavLink>
//             </div>
//           </div>

//           {/* HOSPITAL DROPDOWN */}
//           <div className="nav-cell dropdown-container">
//             <div
//               className="dropdown-trigger"
//               onClick={() => toggleDropdown("hospital")}
//             >
//               Hospital ▾
//             </div>
//             <div
//               className={`dropdown-menu ${openDropdown === "hospital" ? "open" : ""}`}
//             >
//               <NavLink
//                 to="/hospital/general"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 General Hospital
//               </NavLink>
//               <NavLink
//                 to="/hospital/ent"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 E.N.T
//               </NavLink>
//               <NavLink
//                 to="/hospital/audiology"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 Audiology and Speech Therapy
//               </NavLink>
//               <NavLink
//                 to="/hospital/orthopedic"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 Orthopedic
//               </NavLink>
//               <NavLink
//                 to="/hospital/physiotherapy"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 Physiotherapy
//               </NavLink>
//               <NavLink
//                 to="/hospital/ophthalmology"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 Ophthalmologist
//               </NavLink>
//               <NavLink
//                 to="/hospital/speech-therapy"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 Speech and Language Therapy
//               </NavLink>
//               <NavLink
//                 to="/hospital/other-clinics"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 Other Special Clinics/Units
//               </NavLink>
//             </div>
//           </div>

//           <NavLink
//             to="/schools"
//             className={({ isActive }) =>
//               isActive ? "nav-cell active" : "nav-cell"
//             }
//             onClick={closeMenus}
//           >
//             School's ▾
//           </NavLink>

//           {/* COURSES DROPDOWN */}
//           <div className="nav-cell dropdown-container">
//             <div
//               className="dropdown-trigger"
//               onClick={() => toggleDropdown("courses")}
//             >
//               Courses ▾
//             </div>
//             <div
//               className={`dropdown-menu ${openDropdown === "courses" ? "open" : ""}`}
//             >
//               <NavLink
//                 to="/courses/dhls"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 Diploma in hearing language and speech (D.H.L.S)
//               </NavLink>
//               <NavLink
//                 to="/courses/d-ed-spl-ed-hi"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 Diploma in Special education (Hearing impairment) D.Ed.Spl.Ed.HI
//               </NavLink>
//             </div>
//           </div>

//           {/* ACT ADMISSION DROPDOWN */}
//           {/* <div className="nav-cell dropdown-container">
//             <div 
//               className="dropdown-trigger"
//               onClick={() => toggleDropdown('admission')}
//             >
//               ACT ADMISSION ▾
//             </div>
//             <div className={`dropdown-menu ${openDropdown === 'admission' ? 'open' : ''}`}>
//               <NavLink 
//                 to="/admission/online-cre" 
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 ACT Organizing RCI recognized 3 days Online CRE Programme
//               </NavLink>
//               <NavLink 
//                 to="/admission/started" 
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 ADMISSION STARTED FOR D.Ed.Spl.Ed.(H.I) & DHLS 2020-2021
//               </NavLink>
//             </div>
//           </div> */}
//           {/* ACT ADMISSION DROPDOWN */}
//           <div className="nav-cell dropdown-container">
//             <div
//               className="dropdown-trigger"
//               onClick={() => toggleDropdown("admission")}
//             >
//               ACT ADMISSION ▾
//             </div>
//             <div
//               className={`dropdown-menu ${openDropdown === "admission" ? "open" : ""}`}
//             >
//               <NavLink
//                 to="/admission/cre-programme"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 ACT Organizing RCI recognized 3 days Online CRE Programme
//               </NavLink>
//               <NavLink
//                 to="/admission/d-ed-dhls-2020-21"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 ADMISSION STARTED FOR D.Ed.Spl.Ed.(H.I) & DHLS 2020-2021
//               </NavLink>
//             </div>
//           </div>

//           {/* PROJECT DROPDOWN */}
//           <div className="nav-cell dropdown-container">
//             <div
//               className="dropdown-trigger"
//               onClick={() => toggleDropdown("project")}
//             >
//               Project ▾
//             </div>
//             <div
//               className={`dropdown-menu ${openDropdown === "project" ? "open" : ""}`}
//             >
//               <NavLink
//                 to="/projects/central-govt"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 Central Govt. Project
//               </NavLink>
//             </div>
//           </div>

//           {/* SCHEMES DROPDOWN */}
//           <div className="nav-cell dropdown-container">
//             <div
//               className="dropdown-trigger"
//               onClick={() => toggleDropdown("schemes")}
//             >
//               Schemes ▾
//             </div>
//             <div
//               className={`dropdown-menu ${openDropdown === "schemes" ? "open" : ""}`}
//             >
//               <NavLink
//                 to="/schemes/adip"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 (ADIP) 2020-21
//               </NavLink>
//             </div>
//           </div>

//           {/* STAFF DROPDOWN */}
//           <div className="nav-cell dropdown-container">
//             <div
//               className="dropdown-trigger"
//               onClick={() => toggleDropdown("staff")}
//             >
//               Staff ▾
//             </div>
//             <div
//               className={`dropdown-menu ${openDropdown === "staff" ? "open" : ""}`}
//             >
//               <NavLink
//                 to="/staff/college-special-education"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 College of Special Education
//               </NavLink>
//               <NavLink
//                 to="/staff/manpower-development"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 Manpower Development
//               </NavLink>
//             </div>
//           </div>

//           {/* ANNUAL REPORT DROPDOWN */}
//           <div className="nav-cell dropdown-container">
//             <div
//               className="dropdown-trigger"
//               onClick={() => toggleDropdown("annual")}
//             >
//               Annual Report ▾
//             </div>
//             <div
//               className={`dropdown-menu ${openDropdown === "annual" ? "open" : ""}`}
//             >
//               <NavLink
//                 to="/annual-report/last-four-years"
//                 className="dropdown-item"
//                 onClick={closeMenus}
//               >
//                 Annual Reports of Last Four Year
//               </NavLink>
//             </div>
//           </div>

//           <NavLink
//             to="/events"
//             className={({ isActive }) =>
//               isActive ? "nav-cell active" : "nav-cell"
//             }
//             onClick={closeMenus}
//           >
//             Events
//           </NavLink>

//           <NavLink
//             to="/donate"
//             className={({ isActive }) =>
//               isActive ? "nav-cell active" : "nav-cell"
//             }
//             onClick={closeMenus}
//           >
//             Donate ▾
//           </NavLink>

//           <NavLink
//             to="/contact"
//             className={({ isActive }) =>
//               isActive ? "nav-cell active" : "nav-cell"
//             }
//             onClick={closeMenus}
//           >
//             Contact
//           </NavLink>
//         </div>
//       </nav>

//       {/* ========== INTERNAL CSS ========== */}
//       <style>
//         {`
//         .top-bar {
//           background: #1f3b4d;
//           color: white;
//           display: flex;
//           justify-content: space-between;
//           padding: 8px 20px;
//           font-size: 14px;
//           flex-wrap: wrap;
//         }

//         .main-header {
//           padding: 10px 20px;
//           background: white;
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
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

//         .mobile-menu-button {
//           display: none;
//           background: #1f3b4d;
//           color: white;
//           border: none;
//           font-size: 30px;
//           padding: 5px 15px;
//           border-radius: 5px;
//           cursor: pointer;
//         }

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
//           position: relative;
//           text-align: center;
//           padding: 12px 8px;
//           color: white;
//           font-size: 14px;
//           text-decoration: none;
//           cursor: pointer;
//           border-right: 1px solid rgba(255,255,255,0.2);
//         }

//         .dropdown-trigger {
//           width: 100%;
//           height: 100%;
//           color: white;
//         }

//         .nav-cell:last-child {
//           border-right: none;
//         }

//         .nav-cell.active {
//           background: #28a745;
//           font-weight: bold;
//         }

//         .nav-cell:not(.dropdown-container):hover {
//           background: #25465c;
//         }

//         .dropdown-container {
//           position: relative;
//         }

//         .dropdown-menu {
//           position: absolute;
//           top: 100%;
//           left: 0;
//           background: #1f3b4d;
//           width: 240px;
//           display: none;
//           z-index: 1000;
//         }

//         .dropdown-menu.open {
//           display: block;
//         }

//         .dropdown-item {
//           display: block;
//           padding: 10px 12px;
//           color: white;
//           font-size: 14px;
//           text-decoration: none;
//           border-bottom: 1px solid rgba(255,255,255,0.2);
//           text-align: left;
//         }

//         .dropdown-item:hover {
//           background: #25465c;
//         }

//         .dropdown-item.active {
//           background: #28a745;
//         }

//         /* ========== RESPONSIVE STYLES ========== */
//         @media (max-width: 1200px) {
//           .top-address {
//             display: none;
//           }
          
//           .nav-cell {
//             font-size: 12px;
//             padding: 10px 4px;
//           }
          
//           .dropdown-menu {
//             width: 200px;
//           }
          
//           .dropdown-item {
//             font-size: 12px;
//             padding: 8px 10px;
//           }
//         }

//         @media (max-width: 992px) {
//           .top-email {
//             display: none;
//           }
          
//           h1 {
//             font-size: 18px;
//           }
          
//           .nav-cell {
//             font-size: 11px;
//             padding: 8px 2px;
//           }
          
//           .dropdown-menu {
//             width: 180px;
//           }
//         }

//         @media (max-width: 768px) {
//           .top-bar {
//             flex-direction: column;
//             text-align: center;
//             gap: 5px;
//           }
          
//           .top-address {
//             display: block;
//             font-size: 12px;
//           }
          
//           .mobile-menu-button {
//             display: block;
//           }
          
//           .table-nav {
//             display: none;
//           }
          
//           .table-nav.mobile-open {
//             display: block;
//           }
          
//           .nav-row {
//             display: flex;
//             flex-direction: column;
//           }
          
//           .nav-cell {
//             display: block;
//             width: 100%;
//             text-align: left;
//             padding: 12px 15px;
//             border-right: none;
//             border-bottom: 1px solid rgba(255,255,255,0.2);
//           }
          
//           .dropdown-container {
//             position: relative;
//           }
          
//           .dropdown-trigger {
//             width: 100%;
//             display: block;
//           }
          
//           .dropdown-menu {
//             position: static;
//             width: 100%;
//             display: none;
//             background: #2a4a5e;
//           }
          
//           .dropdown-menu.open {
//             display: block;
//           }
          
//           .dropdown-item {
//             padding-left: 30px;
//           }
          
//           h1 {
//             font-size: 16px;
//           }
//         }

//         @media (max-width: 480px) {
//           .logo-section {
//             gap: 5px;
//           }
          
//           .logo {
//             width: 45px;
//             height: 45px;
//           }
          
//           h1 {
//             font-size: 14px;
//           }
          
//           .top-bar {
//             font-size: 12px;
//           }
          
//           .nav-cell {
//             padding: 10px 12px;
//             font-size: 13px;
//           }
          
//           .dropdown-item {
//             font-size: 12px;
//             padding: 8px 12px 8px 25px;
//           }
//         }
//         `}
//       </style>
//     </header>
//   );
// };

// export default Header;  // do same for this aslo
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    setOpenDropdown(null);
  };

  const toggleDropdown = (menuName) => {
    if (openDropdown === menuName) {
      setOpenDropdown(null);
    } else {
      setOpenDropdown(menuName);
    }
  };

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header>
      {/* ========== TOP INFO BAR ========== */}
      <div className="top-bar">
        <div className="header-container top-bar-container">
          <span>📞 020 26855460 / 26856141</span>
          <span className="top-email">📧 ayodhyatrust@gmail.com</span>
          <span className="top-address">
            📍 51/2 Vikas Nagar, Near SRPF Gate No-2, Wanwadi, Pune 411040
          </span>
        </div>
      </div>

      {/* ========== MAIN HEADER (LOGO + TITLE) ========== */}
      <div className="main-header">
        <div className="header-container main-header-container">
          <div className="logo-section">
            <img
              src={logo}
              alt="Ayodhya Charitable Trust Logo"
              className="logo"
            />
            <h1>Ayodhya Charitable Trust</h1>
          </div>

          {/* ========== MOBILE MENU BUTTON ========== */}
          <button className="mobile-menu-button" onClick={toggleMobileMenu}>
            ☰
          </button>
        </div>
      </div>

      {/* ========== NAVBAR WITH ROUTES ========== */}
      <nav className={`table-nav ${mobileMenuOpen ? "mobile-open" : ""}`}>
        <div className="header-container">
          <div className="nav-row">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "nav-cell active" : "nav-cell"
              }
              onClick={closeMenus}
            >
              Home
            </NavLink>

            {/* ABOUT ACT DROPDOWN */}
            <div className="nav-cell dropdown-container">
              <div
                className="dropdown-trigger"
                onClick={() => toggleDropdown("about")}
              >
                About ACT ▾
              </div>
              <div
                className={`dropdown-menu ${openDropdown === "about" ? "open" : ""}`}
              >
                <NavLink
                  to="/chairman-message"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  Chairman Message
                </NavLink>
                <NavLink
                  to="/objectives"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  Objectives
                </NavLink>
                <NavLink
                  to="/recognition"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  Recognition & Affiliation
                </NavLink>
                <NavLink
                  to="/management-committee"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  Management Committee Members
                </NavLink>
                <NavLink
                  to="/awards"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  Awards and Achievement
                </NavLink>
                <NavLink
                  to="/career"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  Career
                </NavLink>
              </div>
            </div>

            {/* HOSPITAL DROPDOWN */}
            <div className="nav-cell dropdown-container">
              <div
                className="dropdown-trigger"
                onClick={() => toggleDropdown("hospital")}
              >
                Hospital ▾
              </div>
              <div
                className={`dropdown-menu ${openDropdown === "hospital" ? "open" : ""}`}
              >
                <NavLink
                  to="/hospital/general"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  General Hospital
                </NavLink>
                <NavLink
                  to="/hospital/ent"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  E.N.T
                </NavLink>
                <NavLink
                  to="/hospital/audiology"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  Audiology and Speech Therapy
                </NavLink>
                <NavLink
                  to="/hospital/orthopedic"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  Orthopedic
                </NavLink>
                <NavLink
                  to="/hospital/physiotherapy"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  Physiotherapy
                </NavLink>
                <NavLink
                  to="/hospital/ophthalmology"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  Ophthalmologist
                </NavLink>
                <NavLink
                  to="/hospital/speech-therapy"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  Speech and Language Therapy
                </NavLink>
                <NavLink
                  to="/hospital/other-clinics"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  Other Special Clinics/Units
                </NavLink>
              </div>
            </div>

            <NavLink
              to="/schools"
              className={({ isActive }) =>
                isActive ? "nav-cell active" : "nav-cell"
              }
              onClick={closeMenus}
            >
              School's ▾
            </NavLink>

            {/* COURSES DROPDOWN */}
            <div className="nav-cell dropdown-container">
              <div
                className="dropdown-trigger"
                onClick={() => toggleDropdown("courses")}
              >
                Courses ▾
              </div>
              <div
                className={`dropdown-menu ${openDropdown === "courses" ? "open" : ""}`}
              >
                <NavLink
                  to="/courses/dhls"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  Diploma in hearing language and speech (D.H.L.S)
                </NavLink>
                <NavLink
                  to="/courses/d-ed-spl-ed-hi"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  Diploma in Special education (Hearing impairment) D.Ed.Spl.Ed.HI
                </NavLink>
              </div>
            </div>

            {/* ACT ADMISSION DROPDOWN */}
            <div className="nav-cell dropdown-container">
              <div
                className="dropdown-trigger"
                onClick={() => toggleDropdown("admission")}
              >
                ACT ADMISSION ▾
              </div>
              <div
                className={`dropdown-menu ${openDropdown === "admission" ? "open" : ""}`}
              >
                <NavLink
                  to="/admission/cre-programme"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  ACT Organizing RCI recognized 3 days Online CRE Programme
                </NavLink>
                <NavLink
                  to="/admission/d-ed-dhls-2020-21"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  ADMISSION STARTED FOR D.Ed.Spl.Ed.(H.I) & DHLS 2020-2021
                </NavLink>
              </div>
            </div>

            {/* PROJECT DROPDOWN */}
            <div className="nav-cell dropdown-container">
              <div
                className="dropdown-trigger"
                onClick={() => toggleDropdown("project")}
              >
                Project ▾
              </div>
              <div
                className={`dropdown-menu ${openDropdown === "project" ? "open" : ""}`}
              >
                <NavLink
                  to="/projects/central-govt"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  Central Govt. Project
                </NavLink>
              </div>
            </div>

            {/* SCHEMES DROPDOWN */}
            <div className="nav-cell dropdown-container">
              <div
                className="dropdown-trigger"
                onClick={() => toggleDropdown("schemes")}
              >
                Schemes ▾
              </div>
              <div
                className={`dropdown-menu ${openDropdown === "schemes" ? "open" : ""}`}
              >
                <NavLink
                  to="/schemes/adip"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  (ADIP) 2020-21
                </NavLink>
              </div>
            </div>

            {/* STAFF DROPDOWN */}
            <div className="nav-cell dropdown-container">
              <div
                className="dropdown-trigger"
                onClick={() => toggleDropdown("staff")}
              >
                Staff ▾
              </div>
              <div
                className={`dropdown-menu ${openDropdown === "staff" ? "open" : ""}`}
              >
                <NavLink
                  to="/staff/college-special-education"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  College of Special Education
                </NavLink>
                <NavLink
                  to="/staff/manpower-development"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  Manpower Development
                </NavLink>
              </div>
            </div>

            {/* ANNUAL REPORT DROPDOWN */}
            <div className="nav-cell dropdown-container">
              <div
                className="dropdown-trigger"
                onClick={() => toggleDropdown("annual")}
              >
                Annual Report ▾
              </div>
              <div
                className={`dropdown-menu ${openDropdown === "annual" ? "open" : ""}`}
              >
                <NavLink
                  to="/annual-report/last-four-years"
                  className="dropdown-item"
                  onClick={closeMenus}
                >
                  Annual Reports of Last Four Year
                </NavLink>
              </div>
            </div>

            <NavLink
              to="/events"
              className={({ isActive }) =>
                isActive ? "nav-cell active" : "nav-cell"
              }
              onClick={closeMenus}
            >
              Events
            </NavLink>

            <NavLink
              to="/donate"
              className={({ isActive }) =>
                isActive ? "nav-cell active" : "nav-cell"
              }
              onClick={closeMenus}
            >
              Donate
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? "nav-cell active" : "nav-cell"
              }
              onClick={closeMenus}
            >
              Contact
            </NavLink>
          </div>
        </div>
      </nav>

      {/* ========== IMPROVED CSS WITH MAX-WIDTH ========== */}
      <style>
        {`
        /* ========== GLOBAL HEADER CONTAINER ========== */
        .header-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 20px;
        }

        /* ========== TOP BAR ========== */
        .top-bar {
          background: #49688e;
          color: white;
          display: flex;
          justify-content: center;
          width: 100%;
        }

        .top-bar-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 20px;
          font-size: 14px;
          flex-wrap: wrap;
        }

        /* ========== MAIN HEADER ========== */
        .main-header {
          padding: 0;
          background: white;
          display: flex;
          justify-content: center;
          width: 100%;
        }

        .main-header-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 20px;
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
          white-space: nowrap;
        }

        .mobile-menu-button {
          display: none;
          background: #1f3b4d;
          color: white;
          border: none;
          font-size: 30px;
          padding: 5px 15px;
          border-radius: 5px;
          cursor: pointer;
        }

        /* ========== NAVIGATION ========== */
        .table-nav {
          background: #1f3b4d;
          display: flex;
          justify-content: center;
          width: 100%;
        }

        .nav-row {
          display: flex;
          flex-wrap: wrap;
          width: 100%;
          justify-content: space-between;
        }

        .nav-cell {
          position: relative;
          text-align: center;
          padding: 12px 12px;
          color: white;
          font-size: 14px;
          text-decoration: none;
          cursor: pointer;
          border-right: 1px solid rgba(255,255,255,0.2);
          display: inline-block;
          white-space: nowrap;
        }

        .dropdown-trigger {
          width: 100%;
          height: 100%;
          color: white;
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
          min-width: 240px;
          display: none;
          z-index: 1000;
          box-shadow: 0 8px 16px rgba(0,0,0,0.2);
        }

        .dropdown-menu.open {
          display: block;
        }

        .dropdown-item {
          display: block;
          padding: 12px 16px;
          color: white;
          font-size: 14px;
          text-decoration: none;
          border-bottom: 1px solid rgba(255,255,255,0.2);
          text-align: left;
          white-space: nowrap;
        }

        .dropdown-item:hover {
          background: #25465c;
        }

        .dropdown-item.active {
          background: #28a745;
        }

        /* ========== RESPONSIVE BREAKPOINTS ========== */
        
        /* Desktop Large (1200px and above) */
        @media (min-width: 1201px) {
          .nav-cell {
            padding: 12px 16px;
            font-size: 14px;
          }
        }

        /* Desktop Medium (1024px - 1200px) */
        @media (max-width: 1200px) {
          .header-container {
            max-width: 1140px;
            padding: 0 15px;
          }
          
          .top-address {
            display: none;
          }
          
          .nav-cell {
            font-size: 13px;
            padding: 12px 10px;
          }
          
          .dropdown-menu {
            min-width: 220px;
          }
        }

        /* Desktop Small (992px - 1024px) */
        @media (max-width: 1024px) {
          .header-container {
            max-width: 960px;
          }
          
          .nav-cell {
            font-size: 12px;
            padding: 12px 8px;
          }
          
          .dropdown-menu {
            min-width: 200px;
          }
        }

        /* Tablet Landscape (768px - 992px) */
        @media (max-width: 992px) {
          .header-container {
            max-width: 720px;
          }
          
          .top-email {
            display: none;
          }
          
          h1 {
            font-size: 20px;
          }
          
          .nav-cell {
            font-size: 11px;
            padding: 12px 6px;
          }
          
          .dropdown-menu {
            min-width: 200px;
          }
          
          .dropdown-item {
            font-size: 12px;
            padding: 10px 12px;
          }
        }

        /* Tablet Portrait (576px - 768px) */
        @media (max-width: 768px) {
          .header-container {
            max-width: 540px;
            padding: 0 15px;
          }
          
          .top-bar-container {
            flex-direction: column;
            text-align: center;
            gap: 5px;
          }
          
          .top-address {
            display: block;
            font-size: 12px;
            white-space: normal;
          }
          
          .top-email {
            display: block;
          }
          
          .mobile-menu-button {
            display: block;
          }
          
          .table-nav {
            display: none;
          }
          
          .table-nav.mobile-open {
            display: flex;
          }
          
          .nav-row {
            flex-direction: column;
            width: 100%;
          }
          
          .nav-cell {
            display: block;
            width: 100%;
            text-align: left;
            padding: 14px 20px;
            border-right: none;
            border-bottom: 1px solid rgba(255,255,255,0.2);
            white-space: normal;
          }
          
          .dropdown-container {
            position: relative;
          }
          
          .dropdown-trigger {
            width: 100%;
            display: block;
          }
          
          .dropdown-menu {
            position: static;
            width: 100%;
            min-width: 100%;
            display: none;
            background: #2a4a5e;
            box-shadow: none;
          }
          
          .dropdown-menu.open {
            display: block;
          }
          
          .dropdown-item {
            padding: 12px 20px 12px 35px;
            white-space: normal;
            font-size: 13px;
          }
          
          h1 {
            font-size: 18px;
          }
        }

        /* Mobile Large (480px - 576px) */
        @media (max-width: 576px) {
          .header-container {
            max-width: 100%;
            padding: 0 12px;
          }
          
          .logo {
            width: 50px;
            height: 50px;
          }
          
          h1 {
            font-size: 16px;
          }
          
          .nav-cell {
            padding: 12px 16px;
            font-size: 13px;
          }
        }

        /* Mobile Small (below 480px) */
        @media (max-width: 480px) {
          .logo-section {
            gap: 8px;
          }
          
          .logo {
            width: 45px;
            height: 45px;
          }
          
          h1 {
            font-size: 14px;
            white-space: normal;
            line-height: 1.2;
          }
          
          .top-bar-container {
            font-size: 12px;
            padding: 8px 12px;
          }
          
          .nav-cell {
            padding: 12px 16px;
            font-size: 13px;
          }
          
          .dropdown-item {
            padding: 10px 16px 10px 30px;
            font-size: 12px;
          }
          
          .mobile-menu-button {
            font-size: 26px;
            padding: 4px 12px;
          }
        }

        /* Mobile Extra Small (below 360px) */
        @media (max-width: 360px) {
          .logo {
            width: 40px;
            height: 40px;
          }
          
          h1 {
            font-size: 12px;
          }
          
          .nav-cell {
            padding: 10px 14px;
            font-size: 12px;
          }
        }

        /* ========== HOVER EFFECTS FOR DESKTOP ========== */
        @media (min-width: 769px) {
          .dropdown-container:hover .dropdown-menu {
            display: block;
          }
          
          .dropdown-trigger:hover {
            background: #25465c;
          }
        }

        /* ========== ACCESSIBILITY ========== */
        .nav-cell:focus-visible,
        .dropdown-item:focus-visible,
        .mobile-menu-button:focus-visible {
          outline: 2px solid #28a745;
          outline-offset: 2px;
        }

        /* ========== PRINT STYLES ========== */
        @media print {
          .table-nav,
          .mobile-menu-button,
          .top-bar {
            display: none;
          }
          
          .main-header {
            border-bottom: 1px solid #000;
          }
        }
        `}
      </style>
    </header>
  );
};

export default Header;