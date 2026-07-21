import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Nav from './Nav.jsx'
import App from './App.jsx'
import Api from './Api.jsx'
import Navbar from './Nav.jsx'
import Home from './Home.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
   <Navbar/>
   <Routes>
    <Route path='/' element={<Home/>}/>

  </Routes>
  </BrowserRouter>
  </StrictMode>,
);
