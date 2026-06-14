import React from 'react';
// import Accpetedtask from '../component/Tasklist';
import AcceptedTask from '../component/Tasklist';
import NewTask from '../component/NewTask';
import Failed from '../component/Failed';
import Completed from '../component/Completed';
import Task from '../component/Task';



const EmployDashboar = ({ data, onLogout }) => {
  const tasks = data?.tasks || [];

  

  
  return (
    <div className='bg-black/85 min-h-screen w-screen text-gray-200 overflow-auto'>
      <div className='relative flex flex-row items-start px-2 py-4'>
        <div>
          <h2 className='text-3xl font-bold px-2 py-1'>Hello,</h2>
          <h1 className='text-4xl font-bold px-2'>{data?.name || 'Loading...'}</h1>
        </div>
        <button
          className='absolute right-5 top-3 px-4 py-2 rounded-2xl bg-red-500 text-amber-50 font-bold text-xl cursor-pointer active:bg-yellow-300 active:scale-95'
        >
          Log out
        </button>
      </div>
      <div className='flex  gap-8 overflow-x-auto scrollbar-none justify-center'>
<div className='bg-red-500 h-60 w-80 rounded-2xl text-white text-2xl mt-4 flex flex-col justify-center align-middle text-center cursor-pointer mb-7 active:scale-90   '><h1 className='text-3xl font-bold'>completed</h1>
<h2 className='text-3xl font-semibold'>{data.taskCounts.completedTask}</h2></div>
<div className='bg-blue-500 h-60 w-80 rounded-2xl text-white text-2xl mt-4 flex flex-col justify-center align-middle text-center cursor-pointer mb-7 active:scale-90 '><h1 className='text-3xl font-bold'>New Tasks</h1>
<h2 className='text-3xl font-semibold'>{data.taskCounts.newTask}</h2></div>
<div className='bg-yellow-500 h-60 w-80 rounded-2xl text-white text-2xl mt-4 flex flex-col justify-center align-middle text-center cursor-pointer mb-7 active:scale-90  '><h1 className='text-3xl font-bold'> Accepted Task</h1>
<h2 className='text-3xl font-semibold'>{data.taskCounts.acceptedTask}</h2></div>
<div className='bg-green-500 h-60 w-80 rounded-2xl text-white text-2xl mt-4 flex flex-col justify-center align-middle text-center cursor-pointer mb-7 active:scale-90 '><h1 className='text-3xl font-bold'>Failed Task</h1>
<h2 className='text-3xl font-semibold'>{data.taskCounts.failedTask}</h2></div>
</div>
<div className=''>
      <Task/>
    </div>
    </div>
  );
};

export default EmployDashboar;
// import React from 'react';
// import Tasklist from '../component/Tasklist';

// const EmployDashboar = ({ data }) => {
//   return (
//     <div className='bg-black/85 h-screen w-screen text-gray-200 overflow-auto bg-cover'>
//       <div className='flex flex-row'>
//         <div>
//           <h2 className='text-3xl font-bold px-2 py-4'>Hello,</h2>
//           <h1 className='text-4xl font-bold px-2'>{data?.name || "Loading..."}</h1>
//         </div>
//         <button className='px-2 py-2 rounded-2xl bg-red-500 text-amber-50 font-bold text-xl absolute right-5 top-3 cursor-pointer active:bg-yellow-300 active:scale-95'>
//           Log out
//         </button>
//       </div>
//     <Tasklist />
//     </div>
//   )
// }

// export default EmployDashboar;
