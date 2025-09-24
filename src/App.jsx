import { useState } from 'react'
import TalrnNavbar from './components/Navbar/Navbar'
import TalrnFooter from './components/Footer/Footer'
import { Routes, Route } from 'react-router-dom'
import Home from './components/Home/Home'
import Register from './components/Register/Register'

function App() {
  const [count, setCount] = useState(0)
  // Routes moved to <Routes> below


  return (
    <>


    
      <TalrnNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/join" element={<Register />} />
      </Routes>
      <TalrnFooter />
    </>
  )
}

export default App
