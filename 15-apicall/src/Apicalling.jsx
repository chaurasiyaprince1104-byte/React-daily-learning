import axios from 'axios'
import React, { useState } from 'react'

const Apicalling = () => {
 const [data, setdata] = useState([])
const getdata = async () =>{
   const response = await axios.get('https://jsonplaceholder.typicode.com/posts/')

   setdata(response.data)
   
}
  return (
    <div>
      <button onClick={getdata}>click here</button>
      {data.map(function (elem,idx){
        
        return <h3>hello, {idx} {elem.data}</h3>
      })}

    </div>
  )
}

export default Apicalling
