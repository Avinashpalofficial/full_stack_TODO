import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Component } from './component/Component'
import { GetTodo } from './component/GetTodo'
import { UpdateTodo } from './component/UpdateTodo'

function App() {
  return (
    <div className='h-screen bg-slate-400' >
       <Component></Component>
       <GetTodo></GetTodo>
        <div className="flex justify-end " >
          
          <UpdateTodo></UpdateTodo>
         
        </div>
    </div>
  )
}

export default App
