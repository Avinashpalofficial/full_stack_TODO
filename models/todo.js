const mongoose = require('mongoose')

const todoSchema = new mongoose.Schema({
    text:{
        type :String,
        require:true
    },
    complete:{
        type:Boolean,
        default:false
    }
})
const todo = new mongoose.model('todo',todoSchema)
module.exports =todo