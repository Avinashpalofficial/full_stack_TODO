const express= require('express')
const app = express()
const port=3000

  //create a task 
  //dummy todo
 let todos=  [
     {id:1, topic: "generate a task", complete:false },
     {id:2, topic: "generate a second task", complete:false },
     {id:3, topic: "generate a third task", complete:false },
     {id:4, topic: "generate a fouth task", complete:false },
 ]
 app.use(express.json())
  app.post('/todos', (req,res)=>{
       const newTodo = [
         {
            id: todos.length+1,
            topic:req.body.topic,
            complete:false
         }

       ]
       todos.push(newTodo)
       console.log(todos);
       console.log(newTodo);
       
       
     res.send(todos)
  })
  // get todo
app.get('/todos',(req,res)=>{
    res.send(todos)
})
 //update the todo
 app.put('/todos/:id',(req,res)=>{
    const todo=  todos.find(todos=>todos.id=== parseInt(req.params.id))
    if(!todo){
        res.status(404).json({mesg:"Not found"})
    }
    todo.complete=true
    console.log(todo);
    
    res.send(todo)
 })
 //delete the todo
   app.delete('/todos/:id',(req,res)=>{
     
        let todo = todos.filter(t=>t.id !== parseInt(req.params.id))
        todos = todo
        console.log(todos);
        
        res.send(todos)
   })
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
})