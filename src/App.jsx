import { useState, useReducer } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import { Container } from '@mui/material'
import Navbar from './components/Navbar'
import Board from './pages/Board'
import Overview from './pages/Overview'
import TaskDetails from './pages/TaskDetails'
import NotFound from './pages/NotFound'
import taskReducer from './reducers/taskReducer'

function App() {
  const [tasks, dispatch] = useReducer(taskReducer, [])

  const [filters, setFilters] = useState({
    search: '',
    priority: '',
    tag: '',
  })

  function addTask(task) {
    dispatch({
      type: 'ADD_TASK',
      payload: {
        ...task,
        id: crypto.randomUUID(),
        status: 'todo',
      },
    })
  }

  function editTask(id, task) {
    dispatch({
      type: 'EDIT_TASK',
      payload: {
        ...task,
        id,
      },
    })
  }

  function deleteTask(id) {
    dispatch({
      type: 'DELETE_TASK',
      payload: id,
    })
  }

  function moveTask(id, status) {
    dispatch({
      type: 'MOVE_TASK',
      payload: {
        id,
        status,
      },
    })
  }

  return (
    <BrowserRouter>
      <Navbar />

      <Container component="main" maxWidth="lg" sx={{ py: 4 }}>
        <Routes>
          <Route
            path="/"
            element={
              <Board
                tasks={tasks}
                filters={filters}
                onFiltersChange={setFilters}
                onAddTask={addTask}
                onEditTask={editTask}
                onDeleteTask={deleteTask}
                onMoveTask={moveTask}
              />
            }
          />
          <Route path="/overview" element={<Overview />} />
          <Route path="/tasks/:id" element={<TaskDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Container>
    </BrowserRouter>
  )
}

export default App