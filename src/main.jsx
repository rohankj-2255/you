import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Api from './Api.jsx'
import Navbar from './Nav.jsx'
import Home from './Home.jsx'
import Menu from './Menu.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
createRoot(document.getElementById('root')).render(
  <StrictMode>
 <BrowserRouter>
  <Navbar/>
 <Routes>
 
<Route path ="/"  element={<Home/>}/>
<Route path="/Menu" element={<Menu/>}/>


 </Routes>
 </BrowserRouter>
  
   
  </StrictMode>,
);
