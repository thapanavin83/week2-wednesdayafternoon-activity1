import React from 'react'





function random(props) {
//   console.log(Math.random());
    function getRandomInt(min, max) {
        min = Math.ceil(min);
        max = Math.floor(max);
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    const randomNumber = getRandomInt(props.min, props.max);
    console.log(randomNumber);
    return (
    <div className="random-container">
     <p className="random">Random value between {props.min} and {props.max} is {randomNumber}</p> 
      </div>
  )
}

export default random