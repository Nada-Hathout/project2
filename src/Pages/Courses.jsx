import { useState } from "react";
import { CoursesArray } from "../Data/Courses.js";

import '../styles/Courses.css'
import CourseCard from "../components/CouerseCard.jsx";
const Courses = () => {
  const [courses] = useState(CoursesArray);

  return (
    <>
      <div className="main-container container-fluid py-5">
        <h2 className="text-center mb-5 title">💻 Our Courses</h2>

        <div className="row row-cols-1 row-cols-md-3 g-4">
          {courses.map((course) => (
            <div className="col" key={course.id}>
              <CourseCard cardInfo={course} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Courses;
