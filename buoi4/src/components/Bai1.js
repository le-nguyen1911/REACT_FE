import React, { useState } from 'react'
import './Bai1.css'

const Bai1 = () => {
  const [btchane, setBtchane] = useState(false)

  const handler_bt = () => {
    setBtchane(!btchane) 
  }

  return (
    <div>
      <button className='btnb1' onClick={handler_bt}>
        <div id="circle" className={btchane ? 'active' : ''}></div>
      </button>
    </div>
  )
}

export default Bai1
