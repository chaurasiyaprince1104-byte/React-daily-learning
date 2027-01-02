import React, { useEffect, useState } from 'react'
import Useeffect from './Useeffect'

const App = () => {
  const [num1, setnum1] = useState(0)
   const [num2, setnum2] = useState(0)

  useEffect(function(){
    console.log("effect is running...");
    
  },[num1])

  return (
    <div>
      <Useeffect/>
      <h1>value of num1 is {num1}</h1>
       <h1>value of num1 is {num2}</h1>
      <button onMouseEnter={()=>{
      setnum1(num1+3)
      }}
    onmouseleave={()=>{
         setnum2(num2+1)
    }}
      >click here</button>
    </div>
  )
}

export default App
