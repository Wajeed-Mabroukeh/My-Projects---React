import './App.css';
import { useState } from 'react';
import React, { Component } from 'react';
import { RotateImage } from './3D/Rotate Image';
import { SimpleClock } from './Simple Analog Clock/Simple Clock';
import { Interaction_lamp } from './Interaction Lamp/interaction_lamp';



  function App() {
  const [count , setcount] = useState(0);
  return (
    <div className="App">
      <header className="App-header">
        {/* <RotateImage></RotateImage> */}
        {/* <SimpleClock></SimpleClock> */}
         <Interaction_lamp/>

        {/* <img src={logo} className="App-logo" alt="logo" />
    
        <label for="username">{count}</label>
        <input type='text' placeholder='Enter Username' id='username'></input>
        <input type='submit' value="submit" className='' onClick={()=>{setcount(count +1);}}></input>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a> */}


      </header>
    </div>
  );
}

export default App;
