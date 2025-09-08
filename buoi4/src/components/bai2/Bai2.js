import React, { useState } from 'react'
import './Bai2.css'
const Bai2 = () => {
    const [active, setActive]= useState(false)
    const handler_btn = ()=> {
        setActive(!active)
    }
  return (
    <div className={active? 'btn active' : 'btn'}>
      <button onClick={handler_btn}>Change back</button>
    </div>
  )
}

export default Bai2
