import React from 'react'
import { useParams } from 'react-router-dom'

const CourseDetails = () => {

   const params =  useParams()
   console.log(params);

  return (
    <div>
      <h1 className='flex justify-center capitalize items-center font-bold text-6xl py-10'>{params.id} Cource Details Page</h1>
    </div>
  )
}

export default CourseDetails
