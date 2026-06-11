import React, { useState } from 'react'

const Login = ({HandleLogin}) => {
    const submitHandler =(e)=>{
e.preventDefault();
HandleLogin(email,password);
SetEmail("")
SetPassword("")
 }
 const [email,SetEmail]= useState('')
 const [password,SetPassword]= useState('')
  return (
    <div>
    <div className='h-screen w-screen bg-gray-800 text-2xl text-white flex  flex-col justify-center items-center'>
             <h1 className='text-4xl font-bold font-stretch-100% m-5'> WELCOME!!!</h1>
      <div className='h-80  w-106 bg-white rounded-2xl  text-black px-2 py-4 flex flex-col justify-center text-center '>
<h1 className='font-bold text-4xl text-gray-800'>Login</h1>
<form onSubmit={(e)=>{
    submitHandler(e);
}}
 className='flex flex-col justify-center p-5 items-center '> 
    <input 
    value={email}
    onChange={(e)=>{
 SetEmail(e.target.value);
    }} required type="email" className='border-2 border-blue-300 py-2 rounded-3xl px-4 font-sans' placeholder='Enter Your Email'/>
    <input value={password}
    onChange={(e)=>{
    SetPassword(e.target.value)
    }}
    required type="password" className='border-2 border-blue-300 m-5 rounded-3xl px-4 py-2 font-sans' placeholder='Enter Your Password' />
  <button className='bg-gray-800 text-amber-50 w-80 py-2 rounded-3xl  cursor-pointer active:scale-95'>Log in</button>
</form>
      </div>

    </div>
    </div>
  )
}

export default Login
