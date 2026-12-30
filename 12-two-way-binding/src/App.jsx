import React, { useState } from 'react'

const App = () => {

  const [Title, setTitle] = useState('prince')
  const submithandler = (e)=> {
    e.preventDefault()
    console.log('form is submitting',Title);

    setTitle('')
  }
  return (
    <div>
      <form onSubmit={(e)=>{
        submithandler(e)
      }}>
        <input type='text'value={Title} placeholder='enter a name' onChange={(e)=>{
          console.log(e.target.value);
           setTitle(e.target.value)
        }}></input>
        <button>submit</button>
      </form>
    </div>
  )
}

export default App;
