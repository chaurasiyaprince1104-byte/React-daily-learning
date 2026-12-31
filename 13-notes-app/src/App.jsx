import React, { useState } from 'react'

const App = () => {
  const [Title, setTitle] = useState('')
  const [Detail, setDetail] = useState('')
   const [task, settask] = useState([])
  const Btnhandler = (e) => {
    e.preventDefault()
   const copytask = [...task];
   copytask.push({Title,Detail})
   settask(copytask)
   console.log(copytask);
   
    setTitle('')
    setDetail('')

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
        <h1 className='tex-xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap gap-5 items-start justify-st mt-5 overflow-auto h-full'>
          {task.map(function (elem,idx){
           
           return <div key={idx} className='h-52 w-40 rounded-2xl text-black p-4 bg-white'>
              <h3 className='leading-tight text-xl font-bold'>{elem.Title}</h3> 
              <p className=' mt-2 leading-tight font-medium text-gray-500'>{elem.Detail}</p></div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App
