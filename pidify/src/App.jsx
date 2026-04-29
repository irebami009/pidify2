import React from 'react'
import { Toaster } from 'react-hot-toast';
import { UserProvider } from "./context/UserContext";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Homepage from './Pages/Homepage'
import PastQuestions from './Pages/PastQuestions'
import Quiz from './Pages/Quiz'
import Register from './Pages/Register'
import Login from './Pages/Login'
import SoftwarePdf from './Pages/Software/SoftwarePdf';
import SoftwarePdf2 from './Pages/Software/SoftwarePdf2';
import SoftwarePdf3 from './Pages/Software/SoftwarePdf3';
import SoftwarePdf4 from './Pages/Software/SoftwarePdf4';
import CyberPdf from './Pages/Cyber Security/CyberPdf';
import CyberPdf2 from './Pages/Cyber Security/CyberPdf2';
import CyberPdf3 from './Pages/Cyber Security/CyberPdf3';
import CyberPdf4 from './Pages/Cyber Security/CyberPdf4';
import ComputerPq1 from './Pages/Computer/ComputerPq1';
import ComputerPq2 from './Pages/Computer/ComputerPq2';
import ComputerPq3 from './Pages/Computer/ComputerPq3';
import ComputerPq4 from './Pages/Computer/ComputerPq4';
import FpasDashboard from './Pages/Dashboard/Fpas/FpasDashboard';
import FsmsDashboard from './Pages/Dashboard/Fsms/FsmsDashBoard';
import Timetables from './Pages/Timetables';
import AnnouncementFpas from './Pages/AnnouncementFpas';
import AnnouncementFsms from './Pages/AnnouncementFsms';
import Timetables2 from './Pages/Timetables2';

const App = () => {
  return (
    <div>
      
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/past-questions' element={<PastQuestions />} />
        <Route path='/quiz' element={<Quiz />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
      
        {/* fpas */}
         <Route path="/dashboard/fpas" element={<FpasDashboard />} />


         {/* fsms */}
         <Route path="/dashboard/fsms" element={<FsmsDashboard />} />
        
        
      {/* admin */}
      {/* <Route path="/dashboard/admin/*" element={<AdminDashboard />} /> */}

      {/* Course materials */}

      {/* computer Science */}
     <Route path="/computer-science/100level" element={<ComputerPq1 />} />
     <Route path="/computer-science/200level" element={<ComputerPq2 />} />
     <Route path="/computer-science/300level" element={<ComputerPq3 />} />
     <Route path="/computer-science/400level" element={<ComputerPq4 />} />



{/* Software Engineering */}
     <Route path="/software-engineering/100" element={<SoftwarePdf />} />
     <Route path="/software-engineering/200" element={<SoftwarePdf2 />} />
     <Route path="/software-engineering/300" element={<SoftwarePdf3 />} />
     <Route path="/software-engineering/400" element={<SoftwarePdf4 />} />

{/* Cyber Security */}
     <Route path="/cyber-security/100" element={<CyberPdf/>} />
     <Route path="/cyber-security/200" element={<CyberPdf2/>} />
     <Route path="/cyber-security/300" element={<CyberPdf3/>} />
     <Route path="/cyber-security/400" element={<CyberPdf4/>} />

    {/* TIMETABLE */}
     <Route path="/timetablefpas" element={<Timetables />} />
     <Route path="/fsmstimetable" element={<Timetables2 />} />
     



     {/* ANNOUNCEMENT */}
     <Route path="/announcementfpas" element={<AnnouncementFpas />} />
     <Route path="/announcementfsms" element={<AnnouncementFsms />} />

     

      </Routes>
      
    </div>
  )
}

export default App