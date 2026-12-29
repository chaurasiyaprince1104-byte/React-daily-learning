import React, { useState } from 'react'

const Project = () => {
    const [number, setnumber] = useState(0)
    function increaseNum (){
         setnumber(number+1)
    }
     function decreseNum (){
        setnumber(number-1)
    }
    function jumpby5 (){
        setnumber(number+5)
    }
  return (
    <div>
      <h1>{number}</h1>
      <button onClick={increaseNum}>Increase</button>
      <button onClick={decreseNum}>Decerase</button>
      <button onClick={jumpby5}>Jumb by 5</button>
    </div>
  )
}

export default Project
