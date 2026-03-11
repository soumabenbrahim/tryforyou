import React from 'react'
import NavBar from '../components/NavBar'
import DashBar from '../components/DashBar'
import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'

function HomeP() {
  return (
    <div className='wrapper'>
      <DashBar/>
      <NavBar/>
      <div className='content-page'>
        <Outlet/>
      </div>
      
      <Footer/>
    </div>
  )
}

export default HomeP
