import './App.css'
import Register from './components/Register.jsx';
import {Header, Footer, Nav} from './components/Base.jsx';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import { useState } from 'react';

import Login from './components/Login';
import Dashbaord from './components/Dashboard';


function App() {

  const [response, setResponse] = useState('');


  const handleDataFromChild = (childData) => {
    setResponse(childData);
  };

  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" Component={<Register />} />
          <Route path="/register" Component={<Register />} />
          <Route path="/login" element= {<Login getData={handleDataFromChild} />} />
          <Route path="/dashboard" element={<Dashboard name = "fih da fihs" />} />
        </Routes>
      </BrowserRouter>
  )
}

export default App
