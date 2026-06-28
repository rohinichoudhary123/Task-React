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


import React from 'react'
import { useState } from 'react'
import { useFormState } from 'react-dom'

const App = () => {
  useFormState
  return (
    <div>App</div>
  )
}
