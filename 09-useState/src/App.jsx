import React, { useState } from 'react'
import Project from './Project'

const App = () => {


  // const[num, setnum] = useState(10)

  // const[username, setusername] = useState("king")
  
  // const[array, setarray] = useState([10,20,30])
  // function changeNum (){
  //   setnum(30)
  //   setusername("Prince")
  //   setarray([40,50,60])
  // }

  return (
    <div>
      <Project/>
      {/* y\to run the project folder following code of this file in comment */}
      {/* <h1>value of num is  {num} <br/> Username is {username} <br/> their marks is {array} </h1>
      <button onClick={changeNum}>click here</button> */}
    </div>
  )
}

export default App
