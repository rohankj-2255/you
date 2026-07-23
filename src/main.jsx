import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Api from './Api.jsx'
import Navbar from './Nav.jsx'
import Home from './Home.jsx'
import Menu from './Menu.jsx'
import Pages from './Page.jsx' 
import Reservation from './Reservation.jsx'
import Contact from './Contact.jsx'
import Booktable from './Booktable.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
createRoot(document.getElementById('root')).render(
  <StrictMode>
 <BrowserRouter>
  <Navbar/>
 <Routes>
 
<Route path ="/"  element={<Home/>}/>
<Route path="/Menu" element={<Api/>}/>
<Route path="/pages" element={<Pages/>}/>
<Route path="/Reservation" element={<Reservation/>}/>
<Route path="/Contact" element={<Contact/>}/>
<Route path="/Booktable" element={<Booktable/>}/>

 </Routes>
 </BrowserRouter>
   
   
  </StrictMode>,
);
