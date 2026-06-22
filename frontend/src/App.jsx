import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './component/Navbar'
import Home from './component/Home'
import Add_course from './component/Add_course'
import Edit_course from './component/Edit_course'
import Display_course from './component/Display_course'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<Add_course />} />
        <Route path="/course/:id" element={<Display_course />} />
        <Route path="/edit/:id" element={<Edit_course />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App