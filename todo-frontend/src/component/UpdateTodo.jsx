 import toast, { Toaster } from "react-hot-toast";
 import axios from "axios";
 
export function UpdateTodo({todos,setTodos}){
           const  MarkAsCompletedTodo =  async (id)=>{
                   const res= await  axios.put(`http://localhost:3000/api/todo/${id}`,
                    {complete:true}
                   )
                  //  console.log(res.data);
                   console.log("hari");
                   
                 // state upgrade
                   setTodos(
                    todos.map((t)=>(
                          t._id === id ? { ...t, completed: true } : t
                    ))
                   )
                      toast.success("Task marked as completed ✅");

           }
           const delTodo=  async (id)=>{
                      const res= await axios.delete(`http://localhost:3000/api/todo/${id}`)
        //    console.log(delTodo);
                 console.log(res.data);
                 
                        setTodos(
                       todos.filter((t)=>(
                        t._id !== id 
                       ))
                  )
                  toast.success('deleted successfully')
                 }
     return (
    <div className="">
      

      {todos && todos.map((t) => (
        <div key={t._id} className="flex justify-end bg-gray-100 p-2 rounded mt-2">
          <span className={t.completed ? "line-through text-gray-500" : ""}>
            {t.text}
          </span>

          {!t.completed && (
            <button
              onClick={() => MarkAsCompletedTodo(t._id)}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Mark Completed
            </button>
           
          )}
          <button className="bg-green-600 text-white px-3 py-1 rounded"
      onClick={() => delTodo(t._id)}
    >
      delete
    </button >

          
        </div>
      ))}

      <Toaster position="top-right" />
    </div>
  );
}