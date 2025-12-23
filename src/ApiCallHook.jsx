 import React, { useEffect, useState } from "react";
 function ApiCallHook(){
    const [data,setdata]=useState([]);
    const apicall=async()=>{
        let api=await fetch("https://fakestoreapi.com/products");
        let data=await api.json();
        setdata(data);
        
    }
    useEffect(()=>{
        apicall();
    },[])
    return(
        <div>

            
            {data.map((a)=>(
                <div>
                <h1>{a.title}</h1>
                <h2>{a.price}</h2>
                </div>
            ))}
        </div>
    )
 }
 export default ApiCallHook