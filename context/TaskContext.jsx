import { createContext, useContext } from 'react'
export const TaskContext=createContext()
const TaskProvider = ({children}) => {
  return (

    <TaskContext.Provider value={"task"}>
      {children}
      </TaskContext.Provider>
  )
}

export default TaskContext