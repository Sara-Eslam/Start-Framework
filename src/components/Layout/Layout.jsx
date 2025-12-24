import React from 'react'
import AppNavbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import {Outlet} from 'react-router-dom'
import './Layout.css'
export default function Layout() {
  return <>
       <div className="page-container">
      <AppNavbar />
      <main className="content">
        <Outlet />
      </main>
      <Footer />
    </div>
    </>
  
}
