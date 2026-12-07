import { useState } from 'react'
import {
  Grid,
  Typography,
  Stack,
  Button,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material'
import { Add } from '@mui/icons-material'
import BoardColumn from '../components/BoardColumn'
import TaskForm from '../components/TaskForm'

const columns = [
  { title: 'Todo', status: 'todo', color: '#849AB1' },
  { title: 'In Progress', status: 'in-progress', color: '#D5A862' },
  { title: 'Done', status: 'done', color: '#50BAAA' },
]

function Board({ tasks, onAddTask, onEditTask, onDeleteTask, onMoveTask }) {
  const [formOpen, setFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [deletingTask, setDeletingTask] = useState(null)
  const [message, setMessage] = useState('')
  const [notificationOpen, setNotificationOpen] = useState(false)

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

      <Stack direction="row" sx={{ justifyContent: 'flex-end', mb: 3 }}>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={openAddForm}
        >
          Add Task
        </Button>
      </Stack>

      <Grid container spacing={3}>
        {columns.map((column) => (
          <Grid key={column.status} size={{ xs: 12, md: 4 }}>
            <BoardColumn
              title={column.title}
              color={column.color}
              tasks={tasks.filter((task) => task.status === column.status)}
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