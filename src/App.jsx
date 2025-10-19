
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'

import "bootstrap/dist/css/bootstrap.min.css";
import  Courses  from "./Pages/Courses";
import CourseDetails from "./Pages/CourseDetails";

function App() {
 
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Courses />} />
      <Route path="/courses/:id" element={<CourseDetails />} />
      <Route path="*" element={<h1 className="text-center mt-5">404 Not Found</h1>} />

    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
