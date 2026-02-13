// // import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
// import { useEffect } from "react";
// // import Home from "./pages/Home";
// import Contact from "./pages/Contact";
// import Header from "./pages/Header";
// import Donation from "../src/pages/Donation";
// import Events from "./pages/Events";
// // import AnnualMainPage from "./pages/AnnualMainPage";
// // import AnnualReportImage from "./pages/AnnualReportImage";
// import ChairmanMessage from "./Components/ChairmanMessage";
// import CollegeOfSpecialEducation from "./Components/CollegeOfSpecialEducation";
// import TenderPage from "./pages/TenderPage";
// import AboutATC from "./pages/AboutATC";
// import School from "./pages/School";
// import RecognitionAffiliation from "./pages/RecognitionAffiliation";
// import ManagementCommittee from "./pages/ManagementCommittee";
// import AwardsReceived from "./pages/AwardsReceived";
// import Career from "./pages/Career";
// import GeneralHospital from "./pages/GeneralHospital";
// import ENTDepartment from "./pages/ENTDepartment";
// import AudiologyDepartment from "./pages/AudiologyDepartment";
// import Orthopedic from "./pages/Orthopedic";
// import Physiotherapy from "./pages/Physiotherapy";
// // import Orthopedic from "./pages/Orthopedic";
// import Opthalmologist  from "./pages/Opthalmologist";
// import SpeechLanguageDepartment from "./pages/SpeechLanguageDepartment";
// import Other from "./pages/Other";
// // import School from "./pages/School";
// // import CREProgramme from "./pages/CREProgramme";
// import CREPage from "./pages/CREPage";
// import ADMISSION from "./pages/ADMISSION";
// import CentralGovtProject from "./pages/CentralGovtProject";
// import Archives from "./Components/Archives";
// import WelcomeSection from "./Components/WelcomeSection";
// import Diploma from "./pages/Diploma";
// import DiplomaHearing from "./pages/DiplomaHearing";
// import ADIP202021 from "./pages/ADIP202021";
// import ManpowerDevelopment from "./pages/ManpowerDevelopment";
// import AnnualReports from "./pages/AnnualReports";
// // import CollegeOfSpecialEducation from "./pages/CollegeOfSpecialjsx";
// // import CollegeOfSpecial from "./pages/CollegeOfSpecialjsx";
// import CollegeOfSpecial from "./pages/CollegeOfSpecial.jsx";


// function ScrollToTop() {
//   const { pathname } = useLocation();

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, [pathname]);

//   return null;
// }

// function App() {
//   return (
//     <Router>
//       <Header />
//       <CollegeOfSpecialEducation />
//       <Routes>
//         <Route path="/" element={<WelcomeSection />} />
//         <Route path="/contact" element={<Contact />} />

//         <Route path="/donate" element={<Donation />} />

//         <Route path="/events" element={<Events />} />
//         <Route path="/objectives" element={<AboutATC />} />
//         <Route path="/schools" element={<School />} />
//         <Route path="/chairman-message" element={<ChairmanMessage />} />
//         <Route path="/annual-report" element={<TenderPage />} />
//         <Route path="/recognition" element={<RecognitionAffiliation />} />
//         <Route path="/management-committee" element={<ManagementCommittee/>}/>
//         <Route path="/awards" element={< AwardsReceived/>}/>
//         <Route path="/career" element={<Career/>}/>
//         <Route path="/hospital/general" element={<GeneralHospital/>}/>
//         <Route path="/hospital/ent" element={<ENTDepartment/>}/>
//         <Route path="/hospital/audiology" element={<AudiologyDepartment/>}/>
//         <Route path="/hospital/orthopedic" element={<Orthopedic/>}/>
//         <Route path="/hospital/physiotherapy" element={<Physiotherapy/>}/>
//         <Route path="/hospital/ophthalmology" element={<Opthalmologist/>}/>
//         <Route path="/hospital/speech-therapy" element={<SpeechLanguageDepartment/>}/>
//         <Route path="/hospital/other-clinics" element={<Other/>}/>
//         {/* <Route path="/schools" element={<School/>}/> */}
//         {/* <Route path="/admission/d-ed-dhls-2020-21" element={<CREProgramme/>}/> */}
//         <Route path="/admission/cre-programme" element={<CREPage/>}/>
//         <Route path="/admission/d-ed-dhls-2020-21" element={<ADMISSION/>}/>
//         <Route path="/projects/central-govt" element={<CentralGovtProject/>}/>
//         <Route path="/courses/dhls" element={<Diploma/>}/>
//         <Route path="/courses/d-ed-spl-ed-hi" element={<DiplomaHearing/>}/>
//         <Route path="/schemes/adip" element={<ADIP202021/>}/>
//         <Route path="/staff/manpower-development" element={<ManpowerDevelopment/>}/>
//         <Route path="/annual-report/last-four-years" element={<AnnualReports/>}/>
//         <Route path="/staff/college-special-education" element={< CollegeOfSpecial/>}/>

//       </Routes>
//       <Archives/>
//     </Router>
//   );
// }

// export default App;

// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
// import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Header from "./pages/Header";
import Donation from "../src/pages/Donation";
import Events from "./pages/Events";
// import AnnualMainPage from "./pages/AnnualMainPage";
// import AnnualReportImage from "./pages/AnnualReportImage";
import ChairmanMessage from "./Components/ChairmanMessage";
import CollegeOfSpecialEducation from "./Components/CollegeOfSpecialEducation";
import TenderPage from "./pages/TenderPage";
import AboutATC from "./pages/AboutATC";
import School from "./pages/School";
import RecognitionAffiliation from "./pages/RecognitionAffiliation";
import ManagementCommittee from "./pages/ManagementCommittee";
import AwardsReceived from "./pages/AwardsReceived";
import Career from "./pages/Career";
import GeneralHospital from "./pages/GeneralHospital";
import ENTDepartment from "./pages/ENTDepartment";
import AudiologyDepartment from "./pages/AudiologyDepartment";
import Orthopedic from "./pages/Orthopedic";
import Physiotherapy from "./pages/Physiotherapy";
// import Orthopedic from "./pages/Orthopedic";
import Opthalmologist  from "./pages/Opthalmologist";
import SpeechLanguageDepartment from "./pages/SpeechLanguageDepartment";
import Other from "./pages/Other";
// import School from "./pages/School";
// import CREProgramme from "./pages/CREProgramme";
import CREPage from "./pages/CREPage";
import ADMISSION from "./pages/ADMISSION";
import CentralGovtProject from "./pages/CentralGovtProject";
import Archives from "./Components/Archives";
import WelcomeSection from "./Components/WelcomeSection";
import Diploma from "./pages/Diploma";
import DiplomaHearing from "./pages/DiplomaHearing";
import ADIP202021 from "./pages/ADIP202021";
import ManpowerDevelopment from "./pages/ManpowerDevelopment";
import AnnualReports from "./pages/AnnualReports";
// import CollegeOfSpecialEducation from "./pages/CollegeOfSpecialjsx";
// import CollegeOfSpecial from "./pages/CollegeOfSpecialjsx";
import CollegeOfSpecial from "./pages/CollegeOfSpecial.jsx";


function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AppContent() {
  return (
    <>
      <Header />
      <CollegeOfSpecialEducation />
      <Routes>
        <Route path="/" element={<WelcomeSection />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/donate" element={<Donation />} />
        <Route path="/events" element={<Events />} />
        <Route path="/objectives" element={<AboutATC />} />
        <Route path="/schools" element={<School />} />
        <Route path="/chairman-message" element={<ChairmanMessage />} />
        <Route path="/annual-report" element={<TenderPage />} />
        <Route path="/recognition" element={<RecognitionAffiliation />} />
        <Route path="/management-committee" element={<ManagementCommittee/>}/>
        <Route path="/awards" element={< AwardsReceived/>}/>
        <Route path="/career" element={<Career/>}/>
        <Route path="/hospital/general" element={<GeneralHospital/>}/>
        <Route path="/hospital/ent" element={<ENTDepartment/>}/>
        <Route path="/hospital/audiology" element={<AudiologyDepartment/>}/>
        <Route path="/hospital/orthopedic" element={<Orthopedic/>}/>
        <Route path="/hospital/physiotherapy" element={<Physiotherapy/>}/>
        <Route path="/hospital/ophthalmology" element={<Opthalmologist/>}/>
        <Route path="/hospital/speech-therapy" element={<SpeechLanguageDepartment/>}/>
        <Route path="/hospital/other-clinics" element={<Other/>}/>
        {/* <Route path="/schools" element={<School/>}/> */}
        {/* <Route path="/admission/d-ed-dhls-2020-21" element={<CREProgramme/>}/> */}
        <Route path="/admission/cre-programme" element={<CREPage/>}/>
        <Route path="/admission/d-ed-dhls-2020-21" element={<ADMISSION/>}/>
        <Route path="/projects/central-govt" element={<CentralGovtProject/>}/>
        <Route path="/courses/dhls" element={<Diploma/>}/>
        <Route path="/courses/d-ed-spl-ed-hi" element={<DiplomaHearing/>}/>
        <Route path="/schemes/adip" element={<ADIP202021/>}/>
        <Route path="/staff/manpower-development" element={<ManpowerDevelopment/>}/>
        <Route path="/annual-report/last-four-years" element={<AnnualReports/>}/>
        <Route path="/staff/college-special-education" element={< CollegeOfSpecial/>}/>
      </Routes>
      <Archives/>
    </>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}

export default App;