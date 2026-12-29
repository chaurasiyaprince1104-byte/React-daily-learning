import React from 'react'
import Apps from './apps';


// export default App
function App() {
  <Apps/>
//   function handleClick() {
//     console.log('button clicked');
//     console.error('test error');
//   }
// function mousehandle(){
//   console.log("mouse is click")
// }
//  function inputchanging (val){
//   console.log('val');
  
//  }

const pagescroll = (elem) =>{
  console.log("speed of scrolling....is",elem.speedY);
  
}

  return (
    <div>

      <Apps/>
      {/* <button onClick={function(){
        console.log('hello gyus');
        
      }}>Click here</button> */}
      {/* <input onChange={function (elem){
        inputchanging(elem.target.value)
      }} type="text" placeholder='enter 
       your name'></input> */}
       <div onWheel={(elem)=>{
        pagescroll(elem.deltaY)
       }}
       >
        <div className='page1'></div>
        <div className='page2'></div>
        <div className='page3'></div>
       </div>
       
    </div>
  );
}

export default App;
// onmousemove