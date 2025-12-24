import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-sec container-content py-4 px-5">
        <div className="first py-5">
          <h3>LOCATION</h3>
          <p>2215 John Daniel Drive</p>
          <p>Clark, MO 65243</p>
        </div>
        <div className="second py-5">
          <h3>AROUND THE WEB</h3>
          <div className="icons pt-4">
            <span><i className="fa-brands fa-facebook"></i></span>
            <span><i className="fa-brands fa-twitter"></i></span>
            <span><i className="fa-brands fa-linkedin"></i></span>
            <span><i className="fa-solid fa-globe"></i></span>
          </div>
        </div>
        <div className="third py-5">
          <h3>ABOUT FREELANCER</h3>
          <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
        </div>
      </div>

      <div className="copy">
        <p>Copyright © Your Website 2021</p>
      </div>
    </footer>
  );
}
