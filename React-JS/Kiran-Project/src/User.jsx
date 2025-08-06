 import React from 'react'
import {useEffect,useState} from 'react'
import { useParams } from 'react-router-dom'
 const User = () => {
    const {id} = useParams({});
    const [data,setData] = useState(false);
    useEffect(() =>{
        const fetchData = async ()=>{
        const res = await fetch(`https://fakestoreapi.com/products/${id}`) ;
        const data = await res.json();
        setData(data)      
      };
      fetchData();
    },[id]);    
    return (
      <div>
        <p>{data.id}</p>
        <img src={data.image} />
        <h2>{data.title}</h2>
        <p>{data.description}</p>
      </div>
    )


  }


export default User


