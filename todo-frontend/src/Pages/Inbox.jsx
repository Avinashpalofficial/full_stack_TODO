import { useState } from "react";
import { Component } from "../component/Component"
import { GetTodo } from "../component/GetTodo"
import { UpdateTodo } from "../component/UpdateTodo"
export function Inbox(){
    const [todos, setTodos] = useState([]);
     return(
        <div>
                  <h1>Inbox</h1>
                  <Component todos={todos} setTodos={setTodos}/>
                  <GetTodo todos={todos} setTodos={setTodos}/>
                  <UpdateTodo todos={todos} setTodos={setTodos}/>
        </div>
     )
}