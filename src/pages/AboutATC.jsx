// import Objectives from "./Objectives";

// function AboutATC() {
//   return (
//     <>
//       <div>
//         <Objectives />
//       </div>
//     </>
//   );
// }
// export default AboutATC;

import { Link } from "react-router-dom";
import Objectives from "./Objectives";

function AboutATC() {
  return (
    <>
      <div>
        {/* <h1>About ATC</h1> */}

        {/* This is the correct way to give a path */}
        <Link to="/objectives"></Link>

        {/* This only renders it inside the same page (NOT a path) */}
        <Objectives />
      </div>
    </>
  );
}

export default AboutATC;
