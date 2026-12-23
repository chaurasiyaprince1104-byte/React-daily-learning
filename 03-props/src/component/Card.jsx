import React from 'react'

const Card = (props) => {
  
  return (
      <div className="first">
      <img src='/assets/girls.png'></img>
      <h1>{props.user},{props.age}</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.id repellat explicabo, vel alias necessitatibus distinctio. Totam, aut.</p>
      <button>view profile</button>
    </div>
  )
}

export default Card
