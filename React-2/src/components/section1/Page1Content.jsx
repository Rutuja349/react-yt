import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {
  return (
    <div className='pb-15 pt-5 px-18 h-[90vh] items-center gap-5 flex justify-between'>
      <LeftContent/>
      <RightContent users = {props.users}/>
    </div>
  )
}

export default Page1Content
