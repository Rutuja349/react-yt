import React from 'react'
import Style from './display.module.css'

const Display = (props) => {

  return (
    <div>
      <input className={Style.inputText} value={props.calVal} type="text" name="text" placeholder='Enter Value' />
    </div>
  )
}

export default Display
