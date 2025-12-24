import React from 'react';
import './Star.css';

export default function Star({ color,text }) {

  return (
    
    <div>
      <div className={`star-container ${color}`}>
      <h2>{text}</h2>
      <div className="shape">
      <div className="line"></div>
      <i className="fa-solid fa-star h4"></i>
      <div className="line"></div>
      </div>
    </div>
    </div>
  );
}