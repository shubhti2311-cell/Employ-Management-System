import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Login from '../Auth/login'
import EmployDashboar from '../dashboard/employDashboar'
import AdminDashboard from '../dashboard/AdminDashboard'
import TaskContext from '../context/TaskContext'
import { getData, setData } from './LocalStorage'
import { useEffect } from 'react'
function App() {
// useEffect(() => {
//   // setData()
//   getData()

// })
const [User, setUser] = useState('')
const HandleLogin=(email,password)=>{
   if(email=='admin@gmail.com'&& password=='123'){
    setUser('admin');

  }else if(email=='user@gmail.com'&& password=='123'){
    setUser('user');

  }else{
    alert('Invalid Cradential')
  }
}


  return (
    <>
    {!User ? <Login HandleLogin={HandleLogin}/>:''};
    {User=='admin'? <AdminDashboard/>:''};
    {User=='user'?<EmployDashboar/>:''}
    
    </>
    
  )
}

export default App
