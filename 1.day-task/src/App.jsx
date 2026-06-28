// import  { useState } from 'react'

// const App = () => {
//   const [Count, setCount] = useState(0)
//   return (
//     <div>
//       <h1>{Count}</h1>
//       <button onClick={()=>setCount(Count+1)}>Increment</button>  
//       <button onClick={()=>setCount(Count-1)}>Decrement</button>
//       <button onClick={()=>setCount(0)}>Reset</button>
//     </div>
//   )
// }

// export default App

// import React from 'react'
// import  { useState } from 'react'
// const App = () => {
//   const [name , setName] = useState('')
//   console.log(name);
  
//   return (
//     <div>
//       <form onSubmit={ (e) => e.preventDefault()}>
//         <input value={name} onChange={(e)=>setName(e.target.value)} type="text"  placeholder='Enter Name'/>
//       </form>
//       <h1>{name}</h1>
//       <h1>Hello {name}</h1>
//     </div>
//   )
// }

// export default App



// import  { useState } from 'react'

// const App = () => {
//   const [color, setColor] = useState(true)
  
//   return (
//     <div  onClick={() =>setColor(!color)} className=  {color ? 'bg-red-500  w-full h-screen' : 'bg-pink-200 w-full h-screen'}>
//       <button >click</button>
//     </div>
//   )
// }

// export default App


// import  { useState } from 'react'

// const App = () => {
//   const [color, setColor] = useState("red")
  
//   const onClick = ()=>{
//     if(color === "red"){
//       setColor("blue");
//     }else if(color==='blue'){
//       setColor("green");
//     }else{
//       setColor("red");
//     }
//   }
  
//   return (
//     <div className={`h-screen w-full ${color=='red' ? "bg-red-500": color==='blue' ? "bg-blue-500":"bg-green-500"}` }>
//       <button onClick={onClick}>Click</button>
//       {/* <h1>Hello</h1> */}

//     </div>
//   )
// }

// export default App


// import  { useState } from 'react'

// const App = () => {
//   const [show, setShow] = useState(true)
//   return (
//     <div >
//       <form  onSubmit={ (e) => e.preventDefault()}>
//         <input  className='border' type={show ? 'password' :'text'} placeholder='password'/>
//         <button  type='submit' onClick={()=>setShow(!show)}>{show ? "👁️" :"😒"}</button>
//       </form>
//     </div>
//   )
// }

// export default App



// import { useState } from 'react'

// const App = () => {
//   const [Count, setCount] = useState('')
//   return (
//     <div>
//       <form  onSubmit={ (e) => e.preventDefault()}>
//         <input onChange={(e)=> setCount(e.target.value)} className='border' type="text" placeholder='Enter Name' />
//         <h1>Character:{Count.length}</h1>
//       </form>
//     </div>
//   )
// }

// export default App