import React from 'react'
import axios from 'axios'
import Apicalling from './Apicalling';
const App = () => {

  // async function Getdata (){
  //   const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
  //   const data = await response.json()
  //   console.log(data);
  // }
  const Getdata = async () =>{
     const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1');
     console.log(response.data);
         
  }
  
  return (
    <div>
      <Apicalling/>
      {/* <button onClick={Getdata}>click here</button> */}
    </div>
  )
}

export default App
