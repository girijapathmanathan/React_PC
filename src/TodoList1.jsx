import React, { useEffect, useState } from 'react'
import { MdEditSquare, MdDelete } from "react-icons/md";
import "./TodoList.css";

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
        let data = await fetch("http://localhost:3000/todoList");
        let todoData = await data.json();
        setApidata(todoData);
    };

    return (
        <div>
            <h1>Todo List</h1>

            <input
                placeholder='Enter your Todo'
                value={inputTodo}
                onChange={handleInput}
            />
            <button className='btn btn-primary ms-3 mb-2'>Submit</button>

            <div>
                <ol>
                    {apidata.map((da) => (
                        <li key={da.id}>
                            {da.task}
                            <button className='btn btn-secondary ms-2'>
                                <MdEditSquare className='editicon' size={15} />
                            </button>
                            <button className='btn btn-danger ms-2'>
                                <MdDelete size={15} />
                            </button>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    );
}
