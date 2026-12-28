import React from 'react'
import Rightcontent from './Rightcontent'
import Leftcontent from './Leftcontent'

const Pagecontent = (props) => {
  return (
    <div className='pb-16 pt-6 flex gap-10 items-center justify-between px-18  h-[90vh]'>
    <Leftcontent/>
    <Rightcontent users={props.users}/>
    </div>
  )
}

export default Pagecontent
