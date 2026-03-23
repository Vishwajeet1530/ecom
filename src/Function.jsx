import { useState } from "react";

function Function(){
    const[count,setCount]=useState(0);
    const zero =()=>{
        if(count>0){
            setCount(count-1);
        }
    }
    return(
        <>
            <h1>React Counter</h1>
            <h2>{count}</h2>
            <button onClick={()=>setCount(count + 1)}>Increment</button>
            <button onClick={()=>setCount(count - 1)}>Deccrement</button>
            <button onClick={()=>setCount(count + 2)}>Increment+2</button>
            <button onClick={()=>setCount(count - 2)}>Deccrement-2</button>
            <button onClick={()=>setCount(0)}>Reset</button>
        </>
    )
}
export default Function;