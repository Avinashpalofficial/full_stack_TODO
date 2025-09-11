//apply crud operation

const Todo = require("../models/todo")

const getTodos =  async (req,res)=>{
              const todo =   await  Todo.find()
              res.send(todo)
}

//create Todo

const createTodo = async (req,res)=>{
             const newTodo = await new Todo({
                text: req.body.text

             })
             const saved = newTodo.save()
             res.send(saved)
}
const updateTodo =   async(req,res)=>{
              const todo= await Todo.find(t =>t._id === parseInt(req.params._id))
              todo.text = req.body.text
              todo.completed= true
              if(!todo){
                 return res.status(404).json({mesg: "todo is not available"})
              }
              res.send(todo)
}

const deleteTodo =  async (req,res)=>{
              const  delTodo =   await Todo.filter(t=>t._id !== parseInt(req.params._id))
               Todo = delTodo
               if(!delTodo){
                return res.status(404).json({mesg: "todo is not here"})
               }
               res.send(Todo)
}

module.exports = {getTodos,createTodo,updateTodo,deleteTodo}