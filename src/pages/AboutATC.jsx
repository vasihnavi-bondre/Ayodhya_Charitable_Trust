
import { Link } from "react-router-dom";
import Objectives from "./Objectives";
import RecognitionAffiliation from "./RecognitionAffiliation";

function AboutATC() {
  return (
    <>
      <div>
        
        <Link to="/objectives"></Link>
        <Objectives />
      {/* <Link to="/recognition"></Link> */}
      {/* <RecognitionAffiliation/> */}
      {/* <Route path="/recognition" element={<RecognitionAffiliation />} /> */}
      </div>
    </>
  );
}

export default AboutATC;
