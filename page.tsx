"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

type Todo = {
  text: string
  completed: boolean
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [inputText, setInputText] = useState("")
  const inputCharCount = inputText.length

  const addTodo = () => {
    if (inputText.trim() !== "") {
      setTodos([...todos, { text: inputText, completed: false }])
      setInputText("")
    }
  }

  const toggleComplete = (indexToToggle: number) => {
    setTodos(todos.map((todo, index) => 
      index === indexToToggle 
        ? { ...todo, completed: !todo.completed }
        : todo
    ))
  }

  const deleteTodo = (indexToDelete: number) => {
    setTodos(todos.filter((_, index) => index !== indexToDelete))
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      addTodo()
    }
  }

  const completedCount = todos.filter(todo => todo.completed).length
  const activeCount = todos.length - completedCount

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900">My Todo App</h1>
          <p className="text-gray-600 mt-2">Keep track of your tasks</p>
        </div>

        {/* Add Todo Card */}
        <Card>
          <CardHeader>
            <CardTitle>Add New Task</CardTitle>
            <CardDescription>
              What do you need to do today?
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input 
                placeholder="Enter a new task..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1"
              />
              <Button onClick={addTodo}>
                Add Task
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Todo List Card */}
        <Card>
          <CardHeader>
            <CardTitle>Your Tasks</CardTitle>
            <CardDescription>
              {todos.length === 0 
                ? "No tasks yet. Add one above!" 
                : `${activeCount} active, ${completedCount} completed`
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            {todos.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <p className="text-lg">Your todo list is empty</p>
                <p className="text-sm">Add your first task to get started!</p>
              </div>
            ) : (
              <div className="space-y-2">
                {todos.map((todo, index) => (
                  <div 
                    key={index}
                    className={`flex items-center justify-between p-4 border rounded-lg transition-all ${
                      todo.completed 
                        ? 'bg-gray-100 border-gray-300' 
                        : 'bg-white border-gray-200 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => toggleComplete(index)}
                        className="w-5 h-5 cursor-pointer"
                      />
                      <span className={`text-gray-800 ${
                        todo.completed ? 'line-through text-gray-500' : ''
                      }`}>
                        {todo.text}
                      </span>
                    </div>
                    <Button 
                      onClick={() => deleteTodo(index)}
                      variant="destructive"
                      size="sm"
                    >
                      Delete
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Stats Card */}
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-gray-900">{todos.length}</p>
                <p className="text-sm text-gray-600">Total</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-600">{activeCount}</p>
                <p className="text-sm text-gray-600">Active</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">{completedCount}</p>
                <p className="text-sm text-gray-600">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Clear Completed Tasks Button */}
        <div className="flex w-full justify-center mt-4">
          <Button
            variant="destructive"
            disabled={completedCount === 0}
            onClick={() => setTodos(todos.filter(todo => !todo.completed))}
            className="w-full md:w-1/3"
          >
            Clear Completed Tasks
          </Button>
        </div>

      </div>
    </div>
  )
}