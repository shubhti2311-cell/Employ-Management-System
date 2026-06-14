import React from 'react'
import Completed from './Completed'
import NewTask from './NewTask'
import Failed from './Failed'
import { Import } from 'lucide-react'


const Task = () => {
  return (
    <div className='flex flex-row m-2'>
        <NewTask/>
        <Failed/>
        {/* <Accepted/> */}
        <Completed/>

        
    </div>
  )
}

export default Task