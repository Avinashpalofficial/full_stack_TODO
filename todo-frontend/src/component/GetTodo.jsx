import axios from "axios"
import { useEffect } from "react"

export  function GetTodo({setTodos,todos}){
        //get todos from backend
            const fetchTodo =  async ()=>{
                 const res = await axios.get('http://localhost:3000/api/todo')
                 setTodos(res.data)
                //   console.log(res.data);
                 
            }
            useEffect(()=>{
                fetchTodo()
            },[])
   return(
    <div>
            <ul>
                {todos && todos.map((todo) => (
                  <p key={todo.id}>{todo.text}</p>
))}

            </ul>
    </div>
   )
}