import './Simple Clock.css';
import React, { useEffect } from 'react';

export function SimpleClock () {

  useEffect(() => {
    const timer = setInterval(Action , 1000);
    return () => clearInterval(timer);
  }, []);
  

  return (
    <div className="clock">
       
        <div className="hourHand" ></div>
        <div className="minuteHand"></div>
        <div className="secondHand"></div>
        <div className="center"></div>
        <div className="time"></div>
        <ul>
            <li><span>1</span></li>
            <li><span>2</span></li>
            <li><span>3</span></li>
            <li><span>4</span></li>
            <li><span>5</span></li>
            <li><span>6</span></li>
            <li><span>7</span></li>
            <li><span>8</span></li>
            <li><span>9</span></li>
            <li><span>10</span></li>
            <li><span>11</span></li>
            <li><span>12</span></li>
        </ul>
      
</div>
  );

 
   function Action() {
    const hourHand = document.querySelector('.hourHand');
    const minuteHand = document.querySelector('.minuteHand');
    const secondHand = document.querySelector('.secondHand');
    const time = document.querySelector('.time');
    const clock = document.querySelector('.clock');

    const today = new Date();

    const second = today.getSeconds();
    const minute = today.getMinutes();
    const hour = today.getHours();

    const secondDeg = ((second / 60) * 360) + 360;
    const minuteDeg = ((minute / 60) * 360) + 360;
    const hourDeg = ((hour / 12) * 360) + 360;
            
    secondHand.style.transform = `rotate(${secondDeg}deg)`;
    minuteHand.style.transform = `rotate(${minuteDeg}deg)`;
    hourHand.style.transform = `rotate(${hourDeg}deg)`;

    time.innerHTML = `<span><strong>${hour}</strong> : ${minute} : <small>${second}</small></span>`;
    
  }
}