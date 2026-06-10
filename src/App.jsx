import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Login from '../Auth/login'
import EmployDashboar from '../dashboard/employDashboar'
import AdminDashboard from '../dashboard/AdminDashboard'
import TaskContext from '../context/TaskContext'
function App() {


  return (
    <>
      <Login/>
      {/* {/* <EmployDashboar/>  */}
     {/* <AdminDashboard/> */}
    </>
  )
}

export default App
