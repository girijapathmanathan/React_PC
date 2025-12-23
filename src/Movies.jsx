 import React from "react";
 function Movies(props){
    return(
        <div>
            <h1>{props.name}</h1>
            <h2>{props.rating}</h2>
        </div>
    )
 }
 export default Movies