import React, { useState } from "react";
import Food from "./Food";
function Counter(){
    const[count]=useState(1)
    return(
        <div>
        <h1>Counter - {count}</h1>
        <Food></Food>
        </div>
    )
}
export default Counter
 