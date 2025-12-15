import { Header } from './components/Header/Header'
import { Search } from './components/Search/Search'
import { EmptyState } from './components/EmptyState/EmptyState'
import './global.css'
import { TaskSumary } from './components/TaskSumary/TaskSumary'
import { TaskList } from './components/TaskList/TaskList'
import { useState } from 'react'
import type { Task } from './types/Task'


function App() {
  const [taskDisplayed, setTaskDisplayed] = useState<Task[]>([])

  const handleAddTask = (task: string) => {
    const newTask: Task = { text: task, done: false }
    setTaskDisplayed(prev => [...prev, newTask])
  }

  return (
    <div>
      <Header />
      <Search onAddTask={handleAddTask} />
      <TaskSumary tasks={taskDisplayed} />

      {taskDisplayed.length > 0 ? (
        <TaskList tasks={taskDisplayed} setTasks={setTaskDisplayed} />
      ) : (
        <EmptyState />
      )}
    </div>
  )
}

export default App



// import { Header } from './components/Header/Header.jsx'
// import { Search } from './components/Search/Search.jsx'
// import { EmptyState } from './components/EmptyState/EmptyState.jsx'
// import './global.css'
// import styles from './App.module.css'
// import { TaskSumary } from './components/TaskSumary/TaskSumary.jsx'
// import { TaskList } from './components/TaskList/TaskList.jsx'
// import { useState } from 'react'


// function App() {
//   const [taskDisplayed, setTaskDisplayed] = useState([])

//   const handleAddTask = (task) => {
//     const newTask = { text: task, done: false }
//     setTaskDisplayed(prevTasks => [...prevTasks, newTask])
//   }

//   return (
//     <div>
//       <Header />
//       <Search onAddTask={handleAddTask}/>
//       <TaskSumary tasks={taskDisplayed}/>
//       {
//         taskDisplayed.length > 0 ? (<TaskList tasks={taskDisplayed} setTasks={setTaskDisplayed}/>) : <EmptyState />
//       }
//     </div>
//   )
// }

// export default App


