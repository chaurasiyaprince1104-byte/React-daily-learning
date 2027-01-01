import React, { useState } from 'react'
import { X } from 'lucide-react';
const App = () => {
  const [Title, setTitle] = useState('')
  const [Detail, setDetail] = useState('')
   const [task, settask] = useState([])
  const Btnhandler = (e) => {
    e.preventDefault()
   const copytask = [...task];
   copytask.push({Title,Detail})
   settask(copytask)
   
    setTitle('')
    setDetail('')

  }

  const deleteNote = (idx) => {
    const copytask =[...task];
    copytask.splice(idx,1)
    settask(copytask);
    
  }

  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e) => {
        Btnhandler(e)
      }} className='flex p-10 gap-10 flex-col lg:w-1/2 items-start'>
        <h1 className='font-hard text-2xl'>Add Notes</h1>
        <input className='w-full px-5 py-2 font-medium border-2 outline-none rounded'
          type='text'
          value ={Title}
          onChange={(e) => {
         setTitle(e.target.value); 
          }}
          placeholder='Enter Notes Headings'>
        </input>
        <textarea className='w-full items-start font-medium px-5 py-2 border-2 outline-none rounded'
          type='text'
          vaule={Detail}
          onChange={(e)=>{
            setDetail(e.target.value)
          }}
          placeholder='write Details'>
        </textarea>
        <button className='py-3 active:scale-95 cursor-pointer font-medium text-black bg-white px-15 w-full border-2 outline-none rounded'>Add Notes</button>
      </form>
      <div className=' lg:w1/2 lg:border-l-2 p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap gap-5 items-start justify-st mt-5 overflow-auto h-[90%]'>
          {task.map(function (elem,idx){
           
           return <div key={idx} className='h-52 relative w-40 py-9 px-4 rounded-2xl bg-cover text-black p-4 bg-[url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLF739z4xHNsg_KRIlzZlY01DaomN8-XxIb2_A8251lg&s=10)]'>
            <button onClick={(idx)=>{
              deleteNote(idx)
            }} className='absolute top-5 right-5 cursor-pointer  bg-red-500 p-1 active:scale-95 rounded-full text-xs'><X /></button>
              <h3 className='leading-tight text-xl font-bold'>{elem.Title}</h3> 
              <p className=' mt-2 leading-tight font-medium text-gray-500'>{elem.Detail}</p></div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App
