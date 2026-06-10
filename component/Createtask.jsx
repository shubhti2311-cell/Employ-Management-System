import React from 'react'
import {useState} from 'react'

const Createtask = () => {
    const submitHandler=(e)=>{
        e.preventDefault()
        setTitle('');
        setDescription('');
        setName('');
        setcategory('');
        setDate('')
      
        
    }
     const [Title, setTitle] = useState('')
    const [Description, setDescription] = useState('')
    const [Name, setName] = useState('')
    const [category, setcategory] = useState('')
const [Date, setDate] = useState('')
  return (
   
    
    <div>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='bg-gray-900 h-100 w-320 mx-30 mt-5 rounded-2xl text-white p-5 flex justify-between gap-5 overflow-auto'>
        <div>
        <div>
            <h2 className='text-x font-semibold px-1 '>Task Title</h2>
           <input  required type="text"
            value={Title}
            onChange={(e)=>{
             setTitle(e.target.value);
            }}
             placeholder='Enter Title Task' className='border-2  border-gray-500 rounded m-1 p-2 w-100 ' />
         
         </div>
         <div>
            <h2 className='text-x font-semibold px-1 '>Date</h2>
            <input required 
            value={Date}
            onChange={(e)=>{
              setDate(e.target.value)
            }} type="date"  className='border-2  border-gray-500 rounded m-1 p-2 w-100 ' />
         
         </div>
         <div>
            <h2 className='text-x font-semibold px-1 '>Asign to</h2>
            <input required type="text" 
            value={Name}
            onChange={(e)=>{
              setName(e.target.value)
            }}
            placeholder='Enter Name' className='border-2  border-gray-500 rounded m-1 p-2 w-100 cursor-pointer ' />
         
         </div>
         <div>
            <h2  className='text-x font-semibold px-1 '>Category</h2>
            <input required type="text"
            value={category}
            onChange={(e)=>{
              setcategory(e.target.value)
            }}
            placeholder='design, dev,etc..' className='border-2  border-gray-500 rounded m-1 p-2 w-100 ' />
         
         </div>
         </div>
        <div className='w-1/2 flex flex-col'>
          <h2 className='text-x font-semibold px-1 '>Description</h2>
            <textarea required
            value={Description}
            onChange={(e)=>{
              setDescription(e.target.value)      
                  }}
            name="" id="" className='h-60 w-120 mt-2 border-2 border-gray-400 text-xl font-normal'></textarea>
            <button className='bg-green-800 mt-4 p-3 w-120 text-xl active:bg-gray-900 cursor-pointer'>Create Task</button>
        </div>
      </form>
    </div>
  )
}

export default Createtask
