// import React from 'react'
// import { useEffect } from 'react'
// import { useState } from 'react'

// const App = () => {
//   const [time, setTime] = useState(new Date())

//   useEffect(()=>{
//     const Timer = setInterval(()=>{
//       setTime(new Date())
//     } ,1000)

//     return()=>{
//       clearInterval(Timer)
//     }
//   } ,[])
//   return (
//     <div>{time.toLocaleTimeString()}</div>
//   )
// }

// export default App

import { useState } from "react";

const App = () => {
  const [light, setLight] = useState(true);
  return (
    <div
      className={
        light
          ? " w-full h-screen text-black bg-red-50"
          : "  w-full h-screen text-gray-400 bg-black"
      }
    >
      <h1>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque ex in
        autem, voluptas ullam assumenda quas facere eum culpa magni neque quis
        quidem quam suscipit deserunt officiis nemo cupiditate velit est ut
        pariatur deleniti cum? Voluptatem error similique optio, doloribus
        nostrum ullam officia. Fuga id voluptas optio veritatis sequi! Sunt?
      </h1>
      <button  className="border px-2 m-3 rounded-2xl" onClick={() => setLight(!light)}>{light ? "🔆" : "☀"}</button>
    </div>
  );
};

export default App;
