import React from 'react'
import './Portfolio.css'
import Star from '../Star/Star'
import img1 from '../../assets/poert1.png'
import img2 from '../../assets/port2.png'
import img3 from '../../assets/port3.png'
export default function Portfolio() {
  return (
      <div className="py-5">
      <Star color="dark" text="PORTFOLIO COMPONENT" />

      <div className="container">
        <div className="row g-5">

          {[img1, img2, img3, img1, img2, img3].map((img, index) => (
            <div className="col-md-4 col-12" key={index}>
              <div className="img-box position-relative overflow-hidden rounded-3">
                <img src={img} alt="" className="w-100" />
                <div className="overlay d-flex justify-content-center align-items-center">
                  <i className="fa-solid fa-plus fa-3x text-white"></i>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
  
}
