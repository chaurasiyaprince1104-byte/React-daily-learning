import React, { useState } from 'react'
import Prev from './prev'

const App = () => {
  const[num, setnum] = useState({user:"prince",age:18})

  const btnClick =() =>{
  const Newnum = {...num}
  Newnum.user = "mantu"
  Newnum.age = 22
  setnum(Newnum)
  }
  return (
    <div>
      <Prev/>
  //     <h1>{num.user},{num.age}</h1> */}
  {/* //     <button onClick={btnClick}>click here</button>
    </div>
  )
}

export default App
