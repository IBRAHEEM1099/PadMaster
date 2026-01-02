import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import Createnotes from './Pages/CreateNotes.jsx'
import Notedetail from './Pages/NoteDetail.jsx'
import Aboutme from './Pages/Aboutme.jsx'


const App = () => {
  return (
    <div className="relative min-h-screen w-full">
              <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(125%_125%_at_50%_10%,#000_60%,#00FF9D40_100%)]" />
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/create' element={<Createnotes />}/>
        <Route path='/note/:id' element={<Notedetail />}/>
        <Route path='/about' element={<Aboutme />} />
      </Routes>
  
    </div>
  )
}

export default App