import React, { useState } from 'react'

const Bai3 = () => {
  const arr = [
    "chúc bạn may mắn lần sau",
    "chúc 1 cọng dây chun",
    "chung 1 chiếc xe"
  ]

  const [gift, setGift] = useState("")

  const han_gift =()=> {
    const phanthuong = Math.floor(Math.random() *  arr.length)
    setGift(arr[phanthuong])
  }
  

  return (
    <div>
      <h1>{gift || "........"}</h1>
      <button onClick={han_gift} > Bấm để nhận quà</button>
    </div>
  )
}

export default Bai3
