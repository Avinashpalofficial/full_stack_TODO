import { useState } from "react"
import axios from 'axios'
import { GetTodo } from "./GetTodo"
import { UpdateTodo } from "./UpdateTodo"

 export function Component(){

            const[todo,setTodo]= useState('')
            const[todos,setTodos]= useState([])
            const TodoAdd= async ()=>{
                 const response = await axios.post('http://localhost:3000/api/todo',{
                    text:todo
                 })
                 setTodos([...todos,response.data])
               setTodo('')
            }
            
    return(
        <div className=" ">
            <input className=" m-4 " type="text" value={todo} placeholder="enter r text" onChange={(e)=> setTodo(e.target.value)}/>
         <button className="bg-blue-700 rounded-md" onClick={TodoAdd}>button</button>
         <GetTodo setTodos={setTodos} todos={todos} />
         <UpdateTodo setTodos={setTodos} todos={todos}/>
        
        </div>
    )
}