
 import React, { useState } from "react";
 function ApiCall2(){
    const[post,setpost]=useState([])
    const handleapi=async()=>{
        let api=await fetch("https://jsonplaceholder.typicode.com/posts");
        let data=await api.json();
        setpost(data)

    }
    return(
        <div>
            <button onClick={handleapi}>Api Call</button>
            {post.map((a)=>(
                <div>
                <h1>{a.title}</h1>
                <p>{a.body}</p>
                </div>
            ))}
        </div>
    )
 }
 export default ApiCall2