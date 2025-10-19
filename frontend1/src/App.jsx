import React from 'react';
import Login from './component/login.jsx';
import Signup from './component/Signup.jsx';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Home from './component/home.jsx';
function App() {
  

  return (
    <div>
      <BrowserRouter>
        <Routes>
        <Route path='/home' element={<Home/>}/>
          <Route path='/' element={<Login/>}/>
          <Route path="/login" element={<Login />} />
          <Route path='/Signup' element={<Signup/>}/>
        </Routes>
      </BrowserRouter>


    </div>
  )
}

export default App
