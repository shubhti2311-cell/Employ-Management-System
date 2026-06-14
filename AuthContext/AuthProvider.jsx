import React, { createContext, useState ,useEffect} from 'react'
import { getData } from '../src/LocalStorage'

 export const AuthData= createContext()
const AuthProvider = ({children}) => {
    const [UserData, setUserData] = useState('')
    const Data=getData();
   useEffect(() => {
     const {employees,admin}=getData();
     setUserData({employees,admin})
   }, [])
   
    
  return (
    <div>
        <AuthData.Provider value={UserData}>
            {children}
        </AuthData.Provider>
    </div>
  )
}

export default AuthProvider