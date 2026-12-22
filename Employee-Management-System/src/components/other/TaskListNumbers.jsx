import React from 'react'

const TaskListNumbers = ({data}) => {
  return (
    <div className='flex screen justify-between gap-5 mt-10'>
      <div className='w-[45%] bg-pink-400 px-9 py-5 rounded-xl'>
        <h2 className='text-2xl font-semibold'>{data.taskNumbers.newTask}</h2>
        <h3 className='text-xl font-medium'>New Task</h3>
      </div>
      <div className='w-[45%] bg-blue-400 px-9 py-5 rounded-xl'>
        <h2 className='text-2xl font-semibold'>{data.taskNumbers.completed}</h2>
        <h3 className='text-xl font-medium'>Completed Task</h3>
      </div>
      <div className='w-[45%] bg-green-400 px-9 py-5 rounded-xl'>
        <h2 className='text-2xl font-semibold'>{data.taskNumbers.active}</h2>
        <h3 className='text-xl font-medium'>Accepted Task</h3>
      </div>
      <div className='w-[45%] bg-red-400 px-9 py-5 rounded-xl'>
        <h2 className='text-2xl font-semibold'>{data.taskNumbers.failed}</h2>
        <h3 className='text-xl font-medium'>Failed Task</h3>
      </div>
    </div>
  )
}

export default TaskListNumbers
