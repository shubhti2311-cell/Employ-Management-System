import React, { useContext, useState } from 'react'
import { getData } from './LocalStorage'
import { AuthData } from '../AuthContext/AuthProvider'
const Header = () => {
  const data= useContext(AuthData)
const [Name, setName] = useState('')
useEffect((data) => {
  setName(data.employees.name)


}, [data])

  return (
    <div>
      <div className='flex flex-row'>
        <div >
 <h2 className='text-3xl font-bold px-2 py-4'>Hello,</h2>
      <h1 className='text-4xl font-bold px-2' >{Name}</h1>
        </div>
        <button className='px-2 py-2 rounded-2xl bg-red-500 text-amber-50 font-bold text-xl absolute right-5 top-3 cursor-pointer active:bg-yellow-300 active:scale-95'> Log out</button>
     </div>
    </div>
  )
}

export default Header
