import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Edit from './Edit'
import Home from './Home'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='edit' element={<Edit/>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App;
