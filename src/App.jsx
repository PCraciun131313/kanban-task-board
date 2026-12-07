import { useState, useReducer } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router'
import { Container, Alert } from '@mui/material'
import Navbar from './components/Navbar'
import Board from './pages/Board'
import Overview from './pages/Overview'
import TaskDetails from './pages/TaskDetails'
import NotFound from './pages/NotFound'
import taskReducer from './reducers/taskReducer'
import {
  readStorage,
  saveStorage,
  useLocalStorage,
} from './hooks/useLocalStorage'

const TASKS_KEY = 'kanban-tasks'
const FILTERS_KEY = 'kanban-filters'

const initialFilters = {
  search: '',
  priority: '',
  tag: '',
}

function validateTasks(value) {
  return Array.isArray(value) && value.every((task) =>
    task &&
    typeof task.id === 'string' &&
    typeof task.title === 'string' &&
    task.title.trim() !== '' &&
    typeof task.description === 'string' &&
    ['todo', 'in-progress', 'done'].includes(task.status) &&
    ['low', 'medium', 'high'].includes(task.priority) &&
    Array.isArray(task.tags) &&
    task.tags.every((tag) => typeof tag === 'string') &&
    typeof task.dueDate === 'string'
  )
}

function validateFilters(value) {
  return value !== null &&
    typeof value === 'object' &&
    typeof value.search === 'string' &&
    ['', 'low', 'medium', 'high'].includes(value.priority) &&
    typeof value.tag === 'string'
}

function App() {
  const [initialTasks] = useState(() =>
    readStorage(TASKS_KEY, [], validateTasks)
  )

  const [tasks, dispatch] = useReducer(
    taskReducer,
    initialTasks.value
  )

  const [taskStorageError, setTaskStorageError] = useState(
    initialTasks.error
  )

  const [filters, setFilters, filterStorageError] = useLocalStorage(
    FILTERS_KEY,
    initialFilters,
    validateFilters
  )

  function updateTasks(action) {
    const updatedTasks = taskReducer(tasks, action)

    dispatch(action)

    setTaskStorageError(
      saveStorage(
        TASKS_KEY,
        updatedTasks,
        'Tasks could not be saved in the browser.'
      )
    )
  }

  function addTask(task) {
    updateTasks({
      type: 'ADD_TASK',
      payload: {
        ...task,
        id: crypto.randomUUID(),
        status: 'todo',
      },
    })
  }

  function editTask(id, task) {
    updateTasks({
      type: 'EDIT_TASK',
      payload: {
        ...task,
        id,
      },
    })
  }

  function deleteTask(id) {
    updateTasks({
      type: 'DELETE_TASK',
      payload: id,
    })
  }

  function moveTask(id, status) {
    updateTasks({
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
        {taskStorageError && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            {taskStorageError}
          </Alert>
        )}

        {filterStorageError && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            {filterStorageError}
          </Alert>
        )}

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

          <Route
            path="/overview"
            element={<Overview tasks={tasks} />}
          />

          <Route
            path="/tasks/:id"
            element={<TaskDetails tasks={tasks} />}
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Container>
    </BrowserRouter>
  )
}

export default App