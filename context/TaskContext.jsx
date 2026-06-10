import { createContext, useContext } from 'react'
export const TaskContext=createContext()
const TaskProvider = ({children}) => {
  return (

    <TaskContext.Provider>
      {children}
      </TaskContext.Provider>
  )
}

export default TaskContext