import React from 'react'
import "./NewsLetter.css"

export const NewsLetter = () => {
  return (
    <div className='NewsLetter'>
        <h1> exclusive offers on your Email</h1>
        <p>subcribe to our newsletter and stay updated</p>

        <div>
        <input type="text" placeholder='enter your email'/>
        <button>Subscribe</button>
   </div>
   </div>
  )
}
