import React, { useState } from "react";
// ----- IMPORT YOUR LOGO (change path if needed) -----
import logo from "../assets/logo.png"; 

const Navbar = () => {
  // State to handle dropdown open/close
  const [openMenu, setOpenMenu] = useState(null);

  // Function to toggle dropdown
  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <div>
      {/* ========== TOP INFO BAR ========== */}
      <div className="top-bar">
        <span>📞 020 26855460 / 26856141</span>
        <span>📧 ayodhyatrust@gmail.com</span>
        <span>📍 Address: 51/2 Vikas Nagar, Near SRPF Gate No – 2, Wanwadi, Pune 411040</span>
      </div>

      {/* ========== MAIN NAVBAR ========== */}
      <nav className="navbar">
        {/* LOGO SECTION */}
        <div className="logo-container">
          <img src={logo} alt="Ayodhya Trust Logo" className="logo" />
          <h2>Ayodhya Charitable Trust</h2>
        </div>

        {/* MENU ITEMS */}
        <ul className="nav-menu">
          <li className="active">Home</li>

          {/* DROPDOWN EXAMPLE */}
          <li onClick={() => toggleMenu("about")}>
            About ACT ▾
            {openMenu === "about" && (
              <ul className="dropdown">
                <li>Our History</li>
                <li>Mission & Vision</li>
                <li>Trust Members</li>
              </ul>
            )}
          </li>

          <li onClick={() => toggleMenu("hospital")}>
            Hospital ▾
            {openMenu === "hospital" && (
              <ul className="dropdown">
                <li>Departments</li>
                <li>Doctors</li>
                <li>Facilities</li>
              </ul>
            )}
          </li>

          <li onClick={() => toggleMenu("schools")}>
            School's ▾
            {openMenu === "schools" && (
              <ul className="dropdown">
                <li>Primary School</li>
                <li>High School</li>
                <li>Admission</li>
              </ul>
            )}
          </li>

          <li onClick={() => toggleMenu("courses")}>
            Courses ▾
            {openMenu === "courses" && (
              <ul className="dropdown">
                <li>Computer</li>
                <li>Nursing</li>
                <li>Vocational</li>
              </ul>
            )}
          </li>

          <li>ACT ADMISSION ▾</li>
          <li>Project ▾</li>
          <li>Schemes ▾</li>
          <li>Staff ▾</li>
          <li>Annual Report ▾</li>
          <li>Events</li>
          <li>Donate ▾</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* ========== INTERNAL CSS ========== */}
      <style>
        {`
        /* -------- TOP BAR -------- */
        .top-bar {
          background: #2c3e50;
          color: white;
          display: flex;
          justify-content: space-between;
          padding: 8px 20px;
          font-size: 14px;
        }

        /* -------- NAVBAR -------- */
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 20px;
          background: white;
          box-shadow: 0px 2px 5px rgba(0,0,0,0.1);
        }

        /* -------- LOGO SECTION -------- */
        .logo-container {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .logo {
          width: 50px;
          height: 50px;
        }

        /* -------- MENU STYLING -------- */
        .nav-menu {
          list-style: none;
          display: flex;
          gap: 20px;
          background: #1f3b4d;
          padding: 10px 15px;
          border-radius: 5px;
          color: white;
        }

        .nav-menu li {
          position: relative;
          cursor: pointer;
          padding: 8px 10px;
        }

        .nav-menu .active {
          background: #28a745;
          border-radius: 3px;
        }

        /* -------- DROPDOWN MENU -------- */
        .dropdown {
          position: absolute;
          top: 35px;
          left: 0;
          background: white;
          color: black;
          list-style: none;
          padding: 10px;
          box-shadow: 0px 2px 5px rgba(0,0,0,0.2);
          border-radius: 5px;
          min-width: 150px;
        }

        .dropdown li {
          padding: 8px;
          cursor: pointer;
        }

        .dropdown li:hover {
          background: #f1f1f1;
        }
        `}
      </style>
    </div>
  );
};

export default Navbar;
