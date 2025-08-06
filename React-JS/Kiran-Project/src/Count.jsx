import React,{useEffect, useState} from 'react';
import './index.css';
const Count = () =>{
    const [count,setCount] =  useState(0);
    const [Number,setNumber] = useState(0);
    useEffect(()=>{
        console.log("React");    
    },[Number]);
    const Inc = () => setCount(count+1);
    const Dec = ()=> setNumber(Number-1)
    return(
        <React.Fragment>
            
            <button onClick={Inc}>+</button>
            <div id="res">{count}</div>
            <button onClick={Dec}>-</button>
            <div id="res">{Number}</div>

            
        </React.Fragment>
    )

}
export default Count