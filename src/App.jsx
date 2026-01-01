import React from 'react'
import "./App.css"
import Navbar from "../src/components/Navbar.jsx"
import MiddleContent from "../src/components/MiddleContent.jsx"

const App = () => {
  return (
    <div>
      <Navbar />
      <MiddleContent />
    </div>
  )
}

export default App