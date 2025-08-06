import React,{useState} from 'react';
import './index.css';
const Counter = () =>{
    const [count,setCount] =  useState(0);
    // let incrementEvent = () => {
    //     count++;
    //     console.log(count);
    // }
    const Inc = () => setCount(count+1);
    const Dec = () => {
        setCount((prevState)=>prevState-1);
    }
    return(
        <React.Fragment>
            
            <button onClick={Inc}>+</button>
            <div id="res">{count}</div>
            <button onClick={Dec}>-</button>
        </React.Fragment>
    )

}
export default Counter