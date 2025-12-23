import React from "react";
import { useForm } from "react-hook-form";
export default function ReactHookForm(){
    const {register,handleSubmit}=useForm();
    
    const onsubmit=(data)=>{
        console.log(data);
    };
    return(
        <div>
            <h1>Hook Form</h1>
            <input {...register("name")} placeholder="enter"/>
            <button onClick={handleSubmit(onsubmit)}>submit</button>
        </div>
    );
}