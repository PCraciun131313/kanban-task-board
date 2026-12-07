import { useState } from 'react'
import {
  Grid,
  Typography,
  Button,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material'
import BoardColumn from '../components/BoardColumn'
import TaskForm from '../components/TaskForm'
import TaskFilters from '../components/TaskFilters'
import TaskStatistics from '../components/TaskStatistics'

const columns = [
  { title: 'Todo', status: 'todo', color: '#849AB1' },
  { title: 'In Progress', status: 'in-progress', color: '#D5A862' },
  { title: 'Done', status: 'done', color: '#50BAAA' },
]

function Board({
  tasks,
  filters,
  onFiltersChange,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onMoveTask,
}) {
  const [formOpen, setFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [deletingTask, setDeletingTask] = useState(null)
  const [message, setMessage] = useState('')
  const [notificationOpen, setNotificationOpen] = useState(false)

  const tags = []

  tasks.forEach((task) => {
    task.tags.forEach((tag) => {
      if (!tags.includes(tag)) {
        tags.push(tag)
      }
    })
  })

  if (filters.tag && !tags.includes(filters.tag)) {
    tags.push(filters.tag)
  }

  const search = filters.search.trim().toLowerCase()

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search) ||
      task.description.toLowerCase().includes(search)

    const matchesPriority =
      filters.priority === '' || task.priority === filters.priority

    const matchesTag =
      filters.tag === '' || task.tags.includes(filters.tag)

    return matchesSearch && matchesPriority && matchesTag
  })

  function openAddForm() {
    setEditingTask(null)
    setFormOpen(true)
  }

  function openEditForm(task) {
    setEditingTask(task)
    setFormOpen(true)
  }

  function closeForm() {
    setFormOpen(false)
    setEditingTask(null)
  }

  function handleSaveTask(task) {
    if (editingTask) {
      onEditTask(editingTask.id, task)
      setMessage('Task updated successfully')
    } else {
      onAddTask(task)
      setMessage('Task added successfully')
    }

    closeForm()
    setNotificationOpen(true)
  }

  function handleDeleteTask() {
    onDeleteTask(deletingTask.id)
    setDeletingTask(null)
    setMessage('Task deleted successfully')
    setNotificationOpen(true)
  }

  function handleMoveTask(id, status) {
    onMoveTask(id, status)

    const column = columns.find((column) => column.status === status)

    setMessage(`Task moved to ${column.title}`)
    setNotificationOpen(true)
  }

  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        Kanban Task Board
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Organize your tasks and track your progress.
      </Typography>

      <TaskStatistics tasks={tasks} />

      <TaskFilters
        filters={filters}
        tags={tags}
        onChange={onFiltersChange}
        onAddTask={openAddForm}
      />

      {tasks.length > 0 && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 2 }}
        >
          Showing {filteredTasks.length} of {tasks.length} tasks
        </Typography>
      )}

      <Grid container spacing={3}>
        {columns.map((column) => (
          <Grid key={column.status} size={{ xs: 12, md: 4 }}>
            <BoardColumn
              title={column.title}
              color={column.color}
              tasks={filteredTasks.filter(
                (task) => task.status === column.status
              )}
              totalCount={tasks.filter(
                (task) => task.status === column.status
              ).length}
              onEdit={openEditForm}
              onDelete={setDeletingTask}
              onMove={handleMoveTask}
            />
          </Grid>
        ))}
      </Grid>

      {formOpen && (
        <TaskForm
          task={editingTask}
          onClose={closeForm}
          onSave={handleSaveTask}
        />
      )}

      {deletingTask && (
        <Dialog
          open
          onClose={() => setDeletingTask(null)}
          fullWidth
          maxWidth="xs"
          aria-labelledby="delete-task-title"
          aria-describedby="delete-task-description"
          slotProps={{
            paper: {
              sx: {
                backgroundColor: '#2A323B',
                backgroundImage: 'none',
              },
            },
          }}
        >
          <DialogTitle id="delete-task-title">
            Delete Task
          </DialogTitle>

          <DialogContent>
            <Typography
              id="delete-task-description"
              sx={{ overflowWrap: 'anywhere' }}
            >
              Are you sure you want to delete "{deletingTask.title}"?
            </Typography>
          </DialogContent>

          <DialogActions>
            <Button
              color="inherit"
              onClick={() => setDeletingTask(null)}
              autoFocus
            >
              Cancel
            </Button>

            <Button
              variant="contained"
              color="error"
              onClick={handleDeleteTask}
            >
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      )}

      <Snackbar
        key={message}
        open={notificationOpen}
        autoHideDuration={4000}
        onClose={() => setNotificationOpen(false)}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setNotificationOpen(false)}
        >
          {message}
        </Alert>
      </Snackbar>
    </>
  )
}

export default Board