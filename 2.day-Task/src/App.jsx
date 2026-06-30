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

// import { useState } from "react";

// const App = () => {
//   const [light, setLight] = useState(true);
//   return (
//     <div
//       className={
//         light
//           ? " w-full h-screen text-black bg-red-50"
//           : "  w-full h-screen text-gray-400 bg-black"
//       }
//     >
//       <h1>
//         Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque ex in
//         autem, voluptas ullam assumenda quas facere eum culpa magni neque quis
//         quidem quam suscipit deserunt officiis nemo cupiditate velit est ut
//         pariatur deleniti cum? Voluptatem error similique optio, doloribus
//         nostrum ullam officia. Fuga id voluptas optio veritatis sequi! Sunt?
//       </h1>
//       <button  className="border px-2 m-3 rounded-2xl" onClick={() => setLight(!light)}>{light ? "🔆" : "☀"}</button>
//     </div>
//   );
// };

// export default App;

import  { useState } from "react";

const options = ["Apple", "Banana", "Mango", "Orange", "Grapes", "Papaya"];
const App = () => {
  const [search, setSearch] = useState('')
  const [show, setShow] = useState(false)

  let filtered = options.filter((item)=>{
  return  item.toLowerCase().includes(search.toLowerCase())
  })
  return <div className=" h-screen  flex  flex-col items-center justify-center">
    <form onSubmit={(e)=>e.preventDefault()}>
      <input   className="border"  type="text" placeholder="Enter value" value={search}  onChange={(e) => setSearch(e.target.value)} onFocus={()=>setShow(true)}/>
    </form>

    <div className="text-black bg-gray-200 w-45  flex items-center flex-col  justify-center rounded">
      {show && 
      filtered.map((items)=>{
       return <div className="border border-gray-400 w-full flex items-center justify-center" onClick={()=>{
          setSearch(items);
          setShow(false)

        }} key={items}>{items}</div>
      })
    }
    </div>
  </div>;
};

export default App;
