import React from 'react'

const user = (props) => {
    console.log(props.name);
    
  return (
    <div style={{color:'white'}}>
        {props.name}
    </div>
  )
}

export default user
