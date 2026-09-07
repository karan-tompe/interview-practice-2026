import React from 'react';
import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  const newObj= {
  name:'Karan',
  address: "Pune",
}

   const [array, setArray] = useState([])
  const [object, setObject] = useState(Object.keys(newObj))
  
  const styles = {
    main: {
      padding: '20px',
    },
    title: {
      color: '#5C6AC4'
    },
  };

 const handleClick=(val,ind)=>{
    setArray(prev=>[...prev, val])
    let newVal= object.filter((val,i)=> i!==ind)
    console.log(newVal)
    setObject(newVal)
  }

  return (
    <div style={styles.main}>
      <h1 style={styles.title}>Hello, World!</h1>
      <div>
         <ul>
               {object.map((val,i)=>{
                return <li key={i} onClick={()=>handleClick(val,i)}> {val}
            </li>
               })}
            
         </ul>
       <div style={{display:'flex' , gap:'20px'}}>
         {
         array.length>0 && array.map((val,i)=>{
            return <p key={i}>{val}</p>
          })
         }
       </div>
      </div>
    </div>
  )
}

export default App


