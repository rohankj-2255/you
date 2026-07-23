import React from 'react'
import Navbar from './Nav'
import Home from './Home'
import Menu from './Menu'
import Pages from './Page'
import Reservation from './Reservation'
import Contact from './Contact'
import BookTable from './Booktable'

const App = () => {
  return (
    <div>
      <Home/>
      <Menu/>
      |<Pages/>
      <Reservation/>
      <Contact/>
      <BookTable/>

    </div>
  )
}

export default App
