import React from 'react'
import TopBar from '../components/TopBar'
import DashBar from '../components/DashBar'
import Footer from '../components/Footer'
import NavBar from '../components/NavBar'
import { Outlet } from 'react-router-dom'

function HomeF() {
  return (
    <div>
  <main>
   <TopBar/>
    {/*start the project*/}
    <div id="main-wrapper" className="flex p-5 xl:pr-0">
    <DashBar/>
      <div className=" w-full page-wrapper xl:px-6 px-0">
        {/* Main Content */}
        <main className="h-full  max-w-full">
          <div className="container full-container p-0 flex flex-col gap-6">
            {/*  Header Start */}
    <NavBar/>
            {/*  Header End */}
    <Outlet/>
    <Footer/>
          </div>
        </main>
        {/* Main Content End */}
      </div>
    </div>
    {/*end of project*/}
  </main>
</div>

  )
}

export default HomeF
