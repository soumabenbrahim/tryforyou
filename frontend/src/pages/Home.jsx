import React from 'react'
import Topbar from '../components/Topbar'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Outlet } from 'react-router-dom'

function Home() {
  return (
   <div>
  {/* Topbar Start */}
  <Topbar/>
  {/* Topbar End */}
  {/* Navbar Start */}
  <Navbar/>
  {/* Navbar End */}
  <Outlet/>
  {/* Footer Start */}
  <Footer/>
  {/* Footer End */}
  {/* Back to Top */}
  <a href="#" className="btn btn-primary back-to-top"><i className="fa fa-angle-double-up" /></a>
</div>

  )
}

export default Home
