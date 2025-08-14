import React from 'react'
import "./Signup.css"

export const Signup = () => {
  return (
    <div className='signup'>
      <div className='signup-container'>
        <h1>Sign up</h1>
        <div className='signup-fields'>
          <input type ="text" placeholder='enter you name'/>
          <input type="email" placeholder='enter your email'/>
          <input type="password" placeholder='enetr your password'/>
          
        </div>
        <button>continue</button>
        <p className='signup-login'>Already have an account? <span>Login here</span></p>
           <div className='signup-agree'>
            <input type="checkbox" name="" id=""/>
            <p>By continuing, i agree to the terms & condition </p>
           </div>
      
      </div>

    </div>
 )
}
