import React from 'react'
import Header from '../component/header'
import '../src/index.css';
import Createtask from '../component/Createtask';
import AllTask from '../component/AllTask';

const AdminDashboard = () => {
  return (
    <div className='bg-black text-white h-screen w-screen justify-center items-centern overflow-auto  '>
       
      <Header/>
       <Createtask/>
       <AllTask/>
    </div>
  )
}

export default AdminDashboard
