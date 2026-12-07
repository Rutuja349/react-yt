import React from 'react'
import {ArrowUpRight} from 'lucide-react'
import HeroText from './HeroText'

const LeftContent = () => {
  return (
    <div className='h-full w-1/3 flex flex-col justify-between px-5 py-5'>
      <HeroText/>
      <div>
         <ArrowUpRight size={80} color="#000000" />
      </div>
    </div>
  )
}

export default LeftContent
