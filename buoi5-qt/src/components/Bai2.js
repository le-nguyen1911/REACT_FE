import React, { useEffect, useState } from 'react'

const Bai2 = () => {
  const [showtoggle, setShowtoggle] = useState(false)

  useEffect(() => {
    const handler_toggle = () => {
      const ismobile = window.innerWidth < 768
      setShowtoggle(ismobile)
    }

    // chạy 1 lần khi mount để set trạng thái ban đầu
    handler_toggle()

    // gắn sự kiện resize
    window.addEventListener('resize', handler_toggle)

    // cleanup khi component unmount
    return () => {
      window.removeEventListener('resize', handler_toggle)
    }
  }, [])

  return (
    <div>
      <h1>toggle</h1>
      {showtoggle && (
        <button onClick={() => alert('huuuuuuuuuu')}>toggle</button>
      )}
    </div>
  )
}

export default Bai2
