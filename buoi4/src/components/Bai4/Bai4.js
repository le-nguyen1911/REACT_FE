import React, { useEffect } from 'react'
import { useState } from 'react'
import { assets } from '../../images/access'
import './Bai4.css'
const Bai4 = () => {
  
 const [image, setImage] = useState(() => {
   const savedItem = localStorage.getItem('image');
    return savedItem ? JSON.parse(savedItem) : 'default value';
 })
 useEffect(() => {
    localStorage.setItem('image', JSON.stringify(image));
  }, [image]);

  return (
    <div>
      <div>
        <img src={image} />
      </div>
      <div className='btnbox'>
        <button id='btn1'className='btnitem' onClick={()=>setImage(assets.h1)}></button>
        <button id='btn2'className='btnitem'onClick={()=>setImage(assets.h2)}></button>
        <button id='btn3'className='btnitem'onClick={()=>setImage(assets.h3)}></button>
        <button id='btn4'className='btnitem'onClick={()=>setImage(assets.h4)}></button>
        <button id='btn5'className='btnitem'onClick={()=>setImage(assets.h5)}></button>
        
      </div>
    </div>
  )
}

export default Bai4
