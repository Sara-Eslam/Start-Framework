import React from 'react'
import './Home.css'
import avatar from '../../assets/avataaars.svg'
import Star from '../Star/Star'
export default function Home() {
  return (
    <div className='home-sec d-flex flex-column py-5'>
      <div className='home-img'>
        <img src={avatar} alt="avatar" className=' w-100'/>
      </div>
      <div>
        <Star color="white" text="START FRAMEWORK"/>
        <p>Graphic Artist - Web Designer - Illustrator</p>

      </div>
    </div>
  )
}
