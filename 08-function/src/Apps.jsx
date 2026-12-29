import React from 'react'

const Apps = () => {
    function Btnclick(){
        console.log("clicking the button");
        
    }
  return (
    <div>
      <button onClick={(elem)=>{
       console.log(elem.type);
       
      }}>click here</button>
    </div>
  )
}

export default Apps
