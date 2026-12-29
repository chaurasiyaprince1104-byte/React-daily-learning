import React, { useState } from 'react'

const Prev = () => {

   const [num, setnum] = useState(10)
   const btnclick = () => {
    setnum(prev => (prev +1))
    setnum(prev => (prev +1))
    setnum(prev => (prev+1))
   }
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={btnclick}>click</button>
    </div>
  )
}

export default Prev
