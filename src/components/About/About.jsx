import React from 'react'
import Star from '../Star/Star'
import './About.css'
export default function About() {
  return (
    <div className=' py-5 con'>
      <div className='about-sec d-flex flex-column py-5 px-5'>
      <h2 className=''></h2>
      <Star color="white" text="ABOUT COMPONENT"/>
      <div className='para d-flex flex-md-row flex-column py-5 px-5'>
        <p className=' text-start col-md-6 col-12'>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
        <p className=' text-start col-md-6 col-12'>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
      </div>
      
    </div>
    </div>
  )
}
