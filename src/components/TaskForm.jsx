import { useState } from 'react'
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Stack,
} from '@mui/material'

function TaskForm({ onClose, onSave }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const [tags, setTags] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [error, setError] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()

    if (!title.trim()) {
      setError(true)
      return
    }

    const task = {
      title: title.trim(),
      description: description.trim(),
      priority,
      tags: tags
        .split(',')
        .map((tag) => tag.trim())
        .filter((tag, index, list) => tag && list.indexOf(tag) === index),
      dueDate,
    }

    onSave(task)
  }

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Add Task</DialogTitle>

      <DialogContent>
        <Stack
          component="form"
          id="task-form"
          spacing={2}
          sx={{ pt: 1 }}
          onSubmit={handleSubmit}
        >
          <TextField
            label="Title"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value)
              setError(false)
            }}
            error={error}
            helperText={error ? 'Title is required' : ''}
            required
            fullWidth
            autoFocus
          />

          <TextField
            label="Description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            multiline
            rows={3}
            fullWidth
          />

          <TextField
            select
            label="Priority"
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
            fullWidth
          >
            <MenuItem value="low">Low</MenuItem>
            <MenuItem value="medium">Medium</MenuItem>
            <MenuItem value="high">High</MenuItem>
          </TextField>

          <TextField
            label="Tags"
            value={tags}
            onChange={(event) => setTags(event.target.value)}
            helperText="Separate tags with commas"
            fullWidth
          />

          <TextField
            label="Due date"
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
            fullWidth
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>
          Cancel
        </Button>

        <Button
          type="submit"
          form="task-form"
          variant="contained"
        >
          Add Task
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default TaskForm