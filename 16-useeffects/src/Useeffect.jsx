import React, { useEffect, useState } from 'react'

const Useeffect = () => {
      const [a, seta] = useState(0)
    const [b, setb] = useState(0)

    function aChanging (){
        console.log("hello wrold from a");   
    } 
     function bChanging (){
        console.log("hello wrold from a");   
    } 
    Useeffect(function(){
        console.log('effect runs');
    })
  return (
    <div>
      <h1>a is {a}</h1>
     <h1>b is {b}</h1>
     <button onClick={()=>{
        seta(a+1)
     }}>A</button>
     <button
     onClick={()=>{
        setb(a-1)
     }}>B</button>
    </div>
  )
}

export default Useeffect
