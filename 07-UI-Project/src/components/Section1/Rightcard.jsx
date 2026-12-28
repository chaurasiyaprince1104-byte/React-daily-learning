import React from 'react'
import Rightcardcontent from './Rightcardcontent'

const Rightcard = (props) => {
    return (
        <div className='h-full shrink-0 overflow-hidden w-80 rounded-4xl relative'>
            <img className='h-full w-full px-4 object-cover' src={props.img} ></img>
            <Rightcardcontent id={props.id} tag={props.tag}/>
        </div>
    )
}

export default Rightcard
