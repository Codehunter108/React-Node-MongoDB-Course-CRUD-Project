import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate, useParams } from 'react-router-dom'

const Display_course = () => {

  const { id } = useParams()
  const navigate = useNavigate()

  const [course, setCourse] = useState({})

  useEffect(() => {
    axios.get(`http://localhost:5000/api/courses/${id}`)
      .then((res) => setCourse(res.data))
      .catch((err) => console.log(err))
  }, [])

  const handleDelete = () => {
    axios.delete(`http://localhost:5000/api/courses/${id}`)
      .then(() => navigate('/'))
      .catch((err) => console.log(err))
  }

  return (
    <div className="container mt-3">

      <div className="card">

        <img
          src={course.thumbnail}
          className="card-img-top"
          alt=""
        />

        <div className="card-body">

          <h4>{course.course_name}</h4>

          <p>{course.instructor}</p>
          <p>{course.category}</p>
          <p>{course.duration}</p>
          <p>{course.level}</p>

          <NavLink
            className="btn btn-secondary me-2"
            to="/"
          >
            Back
          </NavLink>

          <NavLink
            className="btn btn-warning me-2"
            to={`/edit/${course._id}`}
          >
            Edit
          </NavLink>

          <button
            className="btn btn-danger"
            onClick={handleDelete}
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  )
}

export default Display_course