import React from 'react'
import {Bookmark} from 'lucide-react'
const Cards = () => {
  return (
    <div className="card">
     <div>
       <div className="top">
        <img src='data:image/png;base64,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' alt=''></img>
        <button>save <Bookmark /> </button>
      </div>
      <div className="center">
        <h3>Amazon <span>5 days ago</span></h3>
        <h2>Senior UI/UX Designer</h2>
        <span className='level'>
          <h4>Part Time</h4>
          <h4>Senior Level</h4>
        </span>
      </div>
     </div>
      <div className="bottom">
        <div>
        <h3>$120/hr</h3>
        <p>Mumbai,India</p>
        </div>
         <button>Apply Now</button>
      </div>
    </div>
  )
}

export default Cards
