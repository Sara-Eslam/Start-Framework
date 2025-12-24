import React from 'react'
import Star from '../Star/Star'
import './Contact.css'

export default function Contact() {
  return (
    <>
    <div className=' py-5'>
      <Star color="dark" text="CONTACT SECTION"/>
      <div className='container d-flex justify-content-center align-items-center flex-column'>
            <div className="form-floating mb-3 w-50  custom-floating">
                <input type="text" className="form-control" id="username" placeholder="Username"/>
                <label htmlFor="username">userName</label>
                <span className="top-label">userName:</span>
            </div>
            <div className="form-floating w-50 custom-floating">
                <input type="text" className="form-control"  placeholder="Age"/>
                <label>userAge</label>
                <span className="top-label">userAge:</span>
            </div>
            <div className="form-floating w-50 mt-3 custom-floating">
                <input type="email" className="form-control"  placeholder="name@example.com"/>
                <label>userEmail</label>
                <span className="top-label">userEmail:</span>
            </div>
            <div className="form-floating w-50 mt-3 custom-floating">
                <input type="password" className="form-control"  placeholder="Password"/>
                <label>userPassword</label>
                <span className="top-label">userPassword:</span>
            </div>
                <button className='btn mt-4  text-white'>send Message</button>
            
          
            



      </div>
     

    </div>
    
    </>
  )
}
