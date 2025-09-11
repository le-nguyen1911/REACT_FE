import React, { useState, useEffect } from 'react'

const UEF = () => {

 const getcount=()=> {
     const r = Math.random()
     console.log("FDang randomre");
     return r
 }
  const [count, setCount] = useState(()=>getcount())   //lazy initializer
  const [count1, setCount1] = useState(()=>getcount()) //lazy initializer
useEffect(()=>{
    console.log("rerender");
    
},[count])

  return (
    <div>
      <p>count: {count}</p>
      <p>count2: {count1}</p>
      <button onClick={() => setCount(count + 1)}>Change count</button>
      <button onClick={() => setCount1(count1 + 1)}>Change count1</button>
    </div>
  )
}

export default UEF
