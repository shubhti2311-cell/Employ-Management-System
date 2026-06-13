import React from 'react';
import Header from '../component/header';
import Tasklist from '../component/Tasklist';


const EmployDashboar = () => {
  return (
    <div className='bg-black/85 h-screen w-screen text-gray-200 overflow-auto'>
      <div className='flex flex-row'>
        <div >
 <h2 className='text-3xl font-bold px-2 py-4'>Hello,</h2>
      <h1 className='text-4xl font-bold px-2' >Shubh </h1>
        </div>
        <button className='px-2 py-2 rounded-2xl bg-red-500 text-amber-50 font-bold text-xl absolute right-5 top-3 cursor-pointer active:bg-yellow-300 active:scale-95'> Log out</button>
     </div>
     <div className='flex flex-wrap flex-row align-middle justify-centre items-centerpx-3 py-4 gap-13 '>
        <div className=' bg-red-500 rounded-2xl h-100px w-100px  px-20 py-14 m-5  flex flex-col font-bold justify-center items-center cursor-pointer active:scale-95'>
       <h1 className='text-4xl font-bold'>0</h1>
       <h2 className='text-2xl font-bold'>remain task</h2>
       </div>
       <div className=' bg-yellow-300 rounded-2xl h-100px w-100px  px-20 py-14 m-5  flex flex-col font-bold justify-center items-center cursor-pointer active:scale-95'>
<h1 className='text-4xl font-bold'>3</h1>
       <h2 className='text-2xl font-bold'>Compeleted</h2>
       </div>
       <div className=' bg-blue-300 rounded-2xl h-100px w-100px  px-20 py-14 m-5  flex flex-col font-bold justify-center items-center cursor-pointer active:scale-95'>
<h1 className='text-4xl font-bold'>1</h1>
       <h2 className='text-2xl font-bold'>Accepted</h2>
       </div>
       <div className=' bg-red-300 rounded-2xl h-100px w-100px  px-20 py-14 m-5  flex flex-col font-bold justify-center items-center cursor-pointer active:scale-95'>
<h1 className='text-4xl font-bold'>0</h1>
       <h2 className='text-2xl font-bold'> Task Failed </h2>
       
       </div>
         
        
     </div>
     <Tasklist/>
    </div>
  )
}

export default EmployDashboar;
