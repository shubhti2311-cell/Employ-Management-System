import { useContext, useState, useEffect } from 'react'
import Login from '../Auth/login'
import EmployDashboar from '../dashboard/employDashboar'
import AdminDashboard from '../dashboard/AdminDashboard'
import { getData, setData } from './LocalStorage'
import { AuthData } from '../AuthContext/AuthProvider'

function App() {
  useEffect(() => {
    setData()
  }, [])

  const Auth = useContext(AuthData)
  const [User, setUser] = useState('')
  const [LoggedEmployee, setLoggedEmployee] = useState(null)

  const HandleLogin = (email, password) => {
    if (email === 'admin@example.com' && password === 'admin1234') {
      setUser('admin')
      localStorage.setItem('LoggedInUser', JSON.stringify({ role: 'admin' }))
    } else {
      const employee = Auth?.employees?.find(
        (e) => email === e.email && password === e.password
      )
      if (employee) {
        setUser('user')
        setLoggedEmployee(employee)
        localStorage.setItem(
          'LoggedInUser',
          JSON.stringify({ role: 'employee', email: employee.email })
        )
      } else {
        alert('Invalid Credential')
      }
    }
  }

  
  useEffect(() => {
    const stored = localStorage.getItem('LoggedInUser')
    if (stored && Auth) {
      const loggedInUser = JSON.parse(stored)
      if (loggedInUser.role === 'admin') {
        setUser('admin')
      } else if (loggedInUser.role === 'employee') {
        const employee = Auth.employees.find((e) => e.email === loggedInUser.email)
        if (employee) {
          setUser('user')
          setLoggedEmployee(employee)
        }
      }
    }
  }, [Auth])

  return (
    <>
      {!User && <Login HandleLogin={HandleLogin} />}
      {User === 'admin' && <AdminDashboard />}
      {User === 'user' && <EmployDashboar data={LoggedEmployee} />}
    </>
  )
}

export default App