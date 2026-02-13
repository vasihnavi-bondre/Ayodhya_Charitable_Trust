/**
 * Career Page Component
 * 
 * A responsive React component for displaying job listings with expandable/collapsible sections.
 * 
 * FEATURES:
 * - Fully responsive design (Desktop, Tablet, Mobile)
 * - Expandable/collapsible job listings with smooth animations
 * - Toggle icons (+ / -) that change on click
 * - Internal CSS with no external dependencies
 * - Clean and modern UI
 * - Hover effects on job items
 * 
 * USAGE:
 * 1. Import this component: import Career from './Career';
 * 2. Use it in your app: <Career />
 * 3. Replace the placeholder image with your actual career illustration
 * 
 * TO ADD YOUR IMAGE:
 * - Import your image: import careerImage from './assets/career-illustration.png';
 * - Replace the img src attribute with: src={careerImage}
 */

import React, { useState } from 'react';
import careerImage from '../assets/c1 (1).jpg'

const Career = () => {
  const [expandedItems, setExpandedItems] = useState({});

  const toggleItem = (index) => {
    setExpandedItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  // Job listings data - easily customizable
  const jobListings = [
    {
      id: 1,
      title: "Medical Officer - Full time / Part time",
      qualification: "Qualification: MBBS / BAMS with experience - Retired will be preferred"
    },
    {
      id: 2,
      title: "Medical Social Worker / Public Relation Officer",
      qualification: "Qualification: M.S.W. 2 yrs exp., fluency in Computer knowledge & online proposals, data fill up and work"
    },
    {
      id: 3,
      title: "Optometrist - Fulltime / Part time",
      qualification: "Qualification: Dip. In Optometry - 2 yrs Exp"
    },
    {
      id: 4,
      title: "Aaya / Mavashi",
      qualification: "Qualification: SSC 8th set"
    }
  ];

  // Internal CSS - All styles in one place
  const styles = `
    .career-container {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
      background-color: #fff;
    }

    .career-header {
      font-size: 32px;
      font-weight: 600;
      color: #2c3e50;
      margin-bottom: 30px;
      padding: 0 20px;
    }

    .illustration-container {
      text-align: center;
      margin-bottom: 40px;
      padding: 20px;
    }

    .career-illustration {
      max-width: 100%;
      height: auto;
      width: 600px;
    }

    .divider {
      height: 2px;
      background-color: #e0e0e0;
      margin: 30px 0;
    }

    .section-title {
      font-size: 24px;
      font-weight: 600;
      color: #555;
      text-align: center;
      margin-bottom: 30px;
    }

    .job-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .job-item {
      margin-bottom: 20px;
      border-bottom: 1px solid #e0e0e0;
      padding-bottom: 20px;
    }

    .job-header {
      display: flex;
      align-items: flex-start;
      cursor: pointer;
      padding: 10px 0;
      transition: all 0.3s ease;
      border-radius: 4px;
    }

    .job-header:hover {
      // background-color: #f8f9fa;
      padding-left: 10px;
    }

    .toggle-icon {
      min-width: 30px;
      height: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 15px;
      font-size: 18px;
      font-weight: bold;
      color: #555;
      border: 2px solid #555;
      border-radius: 4px;
      transition: all 0.3s ease;
      flex-shrink: 0;
    }

    .toggle-icon.expanded {
      background-color: #555;
      color: #fff;
      transform: rotate(180deg);
    }

    .job-content {
      flex: 1;
    }

    .job-number {
      font-weight: 600;
      color: #333;
      margin-right: 8px;
    }

    .job-title {
      font-size: 16px;
      font-weight: 500;
      color: #333;
    }

    .qualification-container {
      margin-left: 45px;
      margin-top: 10px;
      padding: 15px;
      background-color: #f8f9fa;
      border-radius: 6px;
      font-size: 15px;
      color: #555;
      line-height: 1.6;
      animation: slideDown 0.3s ease;
      border-left: 3px solid #555;
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .footer {
      margin-top: 40px;
      padding: 20px;
      font-size: 15px;
      line-height: 1.8;
      color: #555;
      background-color: #f8f9fa;
      border-radius: 8px;
    }

    .email-link {
      color: #3498db;
      text-decoration: none;
      font-weight: 500;
    }

    .email-link:hover {
      // text-decoration: underline;
    }

    .address {
      font-weight: 600;
      color: #333;
    }

    /* ===== RESPONSIVE DESIGN ===== */

    /* Tablet Responsive (768px - 968px) */
    @media (max-width: 968px) {
      .career-container {
        padding: 15px;
      }

      .career-header {
        font-size: 28px;
      }

      .career-illustration {
        width: 500px;
      }

      .section-title {
        font-size: 22px;
      }
    }

    /* Mobile Responsive (< 768px) */
    @media (max-width: 768px) {
      .career-container {
        padding: 10px;
      }

      .career-header {
        font-size: 24px;
        padding: 0 10px;
      }

      .illustration-container {
        padding: 10px;
      }

      .career-illustration {
        width: 100%;
      }

      .section-title {
        font-size: 20px;
        padding: 0 10px;
      }

      .job-title {
        font-size: 14px;
      }

      .toggle-icon {
        min-width: 25px;
        height: 25px;
        font-size: 16px;
        margin-right: 10px;
      }

      .qualification-container {
        margin-left: 35px;
        font-size: 14px;
        padding: 12px;
      }

      .footer {
        font-size: 14px;
        padding: 15px;
      }
    }

    /* Small Mobile (< 480px) */
    @media (max-width: 480px) {
      .career-header {
        font-size: 20px;
      }

      .section-title {
        font-size: 18px;
      }

      .job-title {
        font-size: 13px;
      }

      .qualification-container {
        margin-left: 0;
        font-size: 13px;
      }

      .footer {
        font-size: 13px;
      }
    }
  `;

  return (
    <>
      {/* Internal CSS */}
      <style>{styles}</style>
      
      <div className="career-container">
        {/* Header */}
        <h1 className="career-header">Career</h1>
        
        {/* Career Illustration */}
        <div className="illustration-container">
          {/* 
            TO USE YOUR OWN IMAGE:
            1. Import your image at the top: import careerImage from './assets/career-illustration.png';
            2. Replace src below with: src={careerImage}
          */}
          <img 
           src={careerImage}
            alt="Career Illustration" 
            className="career-illustration"
          />
        </div>

        {/* Divider */}
        <div className="divider"></div>

        {/* Section Title */}
        <h2 className="section-title">Appointments for Various Post</h2>

        {/* Job Listings */}
        <ul className="job-list">
          {jobListings.map((job, index) => (
            <li key={job.id} className="job-item">
              {/* Job Header - Clickable to expand/collapse */}
              <div 
                className="job-header"
                onClick={() => toggleItem(index)}
                role="button"
                tabIndex={0}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    toggleItem(index);
                  }
                }}
              >
                {/* Toggle Icon - Changes from + to - */}
                <div className={`toggle-icon ${expandedItems[index] ? 'expanded' : ''}`}>
                  {expandedItems[index] ? '−' : '+'}
                </div>
                
                {/* Job Title */}
                <div className="job-content">
                  <span className="job-number">{job.id}.</span>
                  <span className="job-title">{job.title}</span>
                </div>
              </div>
              
              {/* Qualification Details - Shown only when expanded */}
              {expandedItems[index] && (
                <div className="qualification-container">
                  {job.qualification}
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Footer - Application Information */}
        <div className="footer">
          Application are invited by the Ayodhya Charitable Trust in the priscribed format of the above given posts with qualifications and testimonials. Candidate can also send their resume on{' '}
          <a href="mailto:ayodhyatrust@gmail.com" className="email-link">
            ayodhyatrust@gmail.com
          </a>
          {' '}or send on the following adress by post.{' '}
          <span className="address">
            Director, Ayodhya Charitable Trust, 51/2 Vikas Nagar, Wanwadi, Pune 411040
          </span>
        </div>
      </div>
    </>
  );
};

export default Career;