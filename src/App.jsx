import { useContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Login from '../Auth/login'
import EmployDashboar from '../dashboard/employDashboar'
import AdminDashboard from '../dashboard/AdminDashboard'
import { getData, setData } from './LocalStorage'
import { useEffect } from 'react'
import { AuthData } from '../AuthContext/AuthProvider'
import { LocateFixed } from 'lucide-react'
function App() {
useEffect(() => {
  setData()
  getData()

})
const Auth=useContext(AuthData)


const [User, setUser] = useState('')
const HandleLogin=(email,password)=>{
   if(email=='admin@example.com' && password==='admin1234'){
    setUser('admin');
localStorage.setItem('LoggedInUser',JSON.stringify({role:'admin'}))
  }else if(Auth&& Auth.employees.find((e)=>email===e.email && password===e.password)){
    setUser('user')
    localStorage.setItem('LoggedInUser',JSON.stringify({role:'employees'}))
  }
    
  else{
    alert('Invalid Cradential')
  }
}
useEffect((Auth) => {
const loggedInUser= localStorage.getItem('LoggedInUser')
if(loggedInUser){
  setUser(loggedInUser.role)
}
}, [Auth])


  return (
    <>
    {!User ? <Login HandleLogin={HandleLogin}/>:''};
    {User=='admin'? <AdminDashboard/>:''};
    {User=='user'?<EmployDashboar/>:''}
    
    </>
    
  )
}

export default App
