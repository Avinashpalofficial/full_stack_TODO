// import axios from "axios"
//  import toast, { Toaster } from "react-hot-toast";

//  export  function DeleteTodo({todos,setTodos}){
//                  const delTodo=  async (id)=>{
//                       const res= await axios.delete(`http://localhost:3000/api/todo/${id}`)
//         //    console.log(delTodo);
//                  console.log(res.data);
                 
//                         setTodos(
//                        todos.filter((t)=>(
//                         t._id !== id 
//                        ))
//                   )
//                   toast.success('deleted successfully')
//                  }
                

//     return(
//         <div className="p-4">
//                  {todos &&todos.map((t) => (
//   <div key={t._id} >
    
//     <button className="bg-green-600 text-white px-3 py-1 rounded"
//       onClick={() => delTodo(t._id)}
//     >
//       delete
//     </button >
//   </div>
// ))}
//  <Toaster position="top-right" />
//         </div>
//     )
//  }




//  className=" flex justify-end  p-4 "