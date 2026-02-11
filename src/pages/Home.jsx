import { useState } from 'react'
// import Header from './pages/Header'
import Header from "./Header";
// import CollegeOfSpecialEducation from '../Components/CollegeOfSpecialEducation'
import WelcomeSection from '../Components/WelcomeSection';
import Archives from '../Components/Archives';
import ChairmanMessage from '../Components/ChairmanMessage';


function Home() {
  

  return (
    <>
      {/* <Header/> */}
      {/* <CollegeOfSpecialEducation/> */}
      <WelcomeSection/>
      
      <Archives/>
      <ChairmanMessage/>

     
    </>
  )
}

export default Home
