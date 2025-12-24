import React from 'react'
import { NavLink } from 'react-router-dom'
import "./Navbar.css";
export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg">
  <div className="container py-4">
    <NavLink className="navbar-brand text-white ms-2" to="/">START FRAMEWORK</NavLink>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse me-0" id="navbarSupportedContent">
      <ul className="navbar-nav me-0 ms-auto mb-2 mb-lg-0 ">
        <li className="nav-item ">
          <NavLink className="nav-link  text-white" aria-current="page" to="about">ABOUT</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link  text-white" aria-current="page"to="portfolio">PORTFOLIO</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link  text-white" aria-current="page" to="contact">CONTACT</NavLink>
        </li>
      </ul>
      
    </div>
  </div>
</nav>
  )
}
