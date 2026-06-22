import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

const Home = () => {

  const [courses, setCourses] = useState([])

  useEffect(() => {
    axios.get('http://localhost:5000/api/courses')
      .then((res) => setCourses(res.data))
      .catch((err) => console.log(err))
  }, [])

  return (
    <div className="container mt-3">

      {
        courses.map((course) => (
          <div className="card mb-3" key={course._id}>

            <img
              src={course.thumbnail}
              className="card-img-top"
              alt=""
            />

            <div className="card-body">

              <h4>{course.course_name}</h4>

              <p>Instructor : {course.instructor}</p>

              <p>Category : {course.category}</p>

              <p>Duration : {course.duration}</p>

              <p>Level : {course.level}</p>

              <NavLink
                className="btn btn-primary"
                to={`/course/${course._id}`}
              >
                View Details
              </NavLink>

            </div>

          </div>
        ))
      }

    </div>
  )
}

export default Home