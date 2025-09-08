import React from 'react'

const Bai5 = () => {
    localStorage.setItem("index_active",1)

    const handler = (index) => {
        localStorage.setItem("index_active", index)
    }
  return (
    <div>
      <button onClick={()=>handler(3)}> CHASKD</button>
    </div>
  )
}

export default Bai5
