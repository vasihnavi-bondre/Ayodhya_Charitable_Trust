import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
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

function App() {
  return (
    <Router>
      <Header />
      <CollegeOfSpecialEducation/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/donate" element={<Donation />} />

        <Route path="/events" element={<Events />} />
      <Route path="/objectives" element={<AboutATC/>}/>
        <Route path="/chairman-message" element={<ChairmanMessage/>}/>
        <Route path="/annual-report" element={<TenderPage/>}/>
      </Routes>
    </Router>
  );
}

export default App;
