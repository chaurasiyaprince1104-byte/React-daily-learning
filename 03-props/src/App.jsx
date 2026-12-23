import React from 'react'
// import card from '/component/Card.jax'
import Card from './component/card'

const App = () => {
  return (
    <div className='parent'>
   <Card user="prince" age={20} /> <Card />
   <Card user="raj" age={20}/>
   <Card />
    </div>
  )
}

export default App
