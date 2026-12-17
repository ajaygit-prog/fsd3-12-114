import React, { useState } from 'react'

const MyButton = () => {
        //let click = 0
        const [count , setCount] = useState(100)

        const handleClick = ()=>{
            //alert("button clicked")
            // click++ ;
            setCount(count-1)
            console.log("button clicked :",count)
        }


  return (
    <div>
        <p>click on the button</p>
        <h2>button clicked : {count}</h2>
        <button onClick={handleClick}>Click me</button>
    </div>
  )
}

export default MyButton