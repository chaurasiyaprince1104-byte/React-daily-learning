import React from 'react'
import Pagecontent from './Pagecontent'
import Navbar from './Navbar'

const Section1 = (props) => {
  console.log(props);
  
  return (
    <div>
      <Navbar/>
      <Pagecontent users={props.users}/>
      
    </div>
  )
}

export default Section1
