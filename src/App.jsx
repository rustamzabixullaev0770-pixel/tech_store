import React from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from './Modules/NavBar'
import Footer from './Modules/Footer'

export default function App() {
  return (
    <div>
      <NavBar/>
      <Outlet />
      <Footer/>
    </div>
  )
}
