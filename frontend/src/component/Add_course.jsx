import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Add_course = () => {

  const [course, setCourse] = useState({
    course_name: '',
    instructor: '',
    category: '',
    duration: '',
    level: '',
    thumbnail: ''
  })

  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    axios.post('http://localhost:5000/api/courses', course)
      .then(() => navigate('/'))
      .catch((err) => console.log(err))
  }

  return (
    <div className="container mt-3">

      <div className="card">
        <div className="card-body">

          <h4 className="text-center">Add Course</h4>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Course Name"
              onChange={(e) =>
                setCourse({ ...course, course_name: e.target.value })
              }
            />

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Instructor"
              onChange={(e) =>
                setCourse({ ...course, instructor: e.target.value })
              }
            />

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Category"
              onChange={(e) =>
                setCourse({ ...course, category: e.target.value })
              }
            />

            <input
              type="number"
              className="form-control mb-3"
              placeholder="Duration"
              onChange={(e) =>
                setCourse({ ...course, duration: e.target.value })
              }
            />

            <select
              className="form-select mb-3"
              onChange={(e) =>
                setCourse({ ...course, level: e.target.value })
              }
            >
              <option>Select Level</option>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Thumbnail URL"
              onChange={(e) =>
                setCourse({ ...course, thumbnail: e.target.value })
              }
            />

            <button className="btn btn-dark">
              Add Course
            </button>

          </form>

        </div>
      </div>

    </div>
  )
}

export default Add_course