 import React, { useEffect, useState } from 'react'
import { MdEditSquare, MdDelete } from "react-icons/md";
import "./TodoList.css";
import axios from 'axios';

export default function TodoList() {
    const [inputTodo, setInputTodo] = useState("");
    const [apidata, setApidata] = useState([]);

    const handleInput = (e) => {
        setInputTodo(e.target.value);
    };

    useEffect(() => {
        handleApiGet();
    }, []);

    const handleApiGet = async () => {
        let todolist = await axios.get("http://localhost:3000/todoList");
        setApidata(todolist.data);
    };

    const handleadd = async () => {
        let body = {
            task: inputTodo
        }
        await axios.post("http://localhost:3000/todoList", body)
        setInputTodo("");
        handleApiGet()
    };

    const handledelete = async (id) =>{
        await axios.delete("http://localhost:3000/todoList/" + id)
        handleApiGet()
    }

    const handleedit = (data) => {
        setInputTodo(data.task)
    }

    return (
        <div>
            <h1>Todo List</h1>

            <input
                placeholder='Enter your Todo'
                value={inputTodo}
                onChange={handleInput}
            />
            <button className='btn btn-primary ms-3 mb-2' onClick={handleadd}>Submit</button>

            <div>
                <ol>
                    {apidata.map((da) => (
                        <li key={da.id}>
                            {da.task}
                            <button className='btn btn-danger mt-3 ms-4' onClick={()=>handledelete(da.id)}>Delete</button>
                            <button className='btn btn-info mt-3 ms-4' onClick={()=>handleedit(da)}>Edit</button>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    );
}
