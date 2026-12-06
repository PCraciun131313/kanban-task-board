import { useState } from 'react'
import {
  Grid,
  Typography,
  Stack,
  Button,
  Snackbar,
  Alert,
} from '@mui/material'
import { Add } from '@mui/icons-material'
import BoardColumn from '../components/BoardColumn'
import TaskForm from '../components/TaskForm'

const columns = [
  { title: 'Todo', status: 'todo', color: '#849AB1' },
  { title: 'In Progress', status: 'in-progress', color: '#D5A862' },
  { title: 'Done', status: 'done', color: '#50BAAA' },
]

function Board({ tasks, onAddTask }) {
  const [formOpen, setFormOpen] = useState(false)
  const [saved, setSaved] = useState(false)

  function handleAddTask(task) {
    onAddTask(task)
    setFormOpen(false)
    setSaved(true)
  }

  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        Kanban Task Board
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Organize your tasks and track your progress.
      </Typography>

      <Stack direction="row" justifyContent="flex-end" sx={{ mb: 3 }}>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setFormOpen(true)}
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
            />
          </Grid>
        ))}
      </Grid>

      {formOpen && (
        <TaskForm
          onClose={() => setFormOpen(false)}
          onSave={handleAddTask}
        />
      )}

      <Snackbar
        open={saved}
        autoHideDuration={4000}
        onClose={() => setSaved(false)}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setSaved(false)}
        >
          Task added successfully
        </Alert>
      </Snackbar>
    </>
  )
}

export default Board