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

function TaskForm({ task, onClose, onSave }) {
  const [title, setTitle] = useState(task ? task.title : '')
  const [description, setDescription] = useState(task ? task.description : '')
  const [priority, setPriority] = useState(task ? task.priority : 'medium')
  const [tags, setTags] = useState(task ? task.tags.join(', ') : '')
  const [dueDate, setDueDate] = useState(task ? task.dueDate : '')
  const [error, setError] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()

    if (!title.trim()) {
      setError(true)
      return
    }

    const updatedTask = {
      title: title.trim(),
      description: description.trim(),
      priority,
      tags: tags
        .split(',')
        .map((tag) => tag.trim())
        .filter((tag, index, list) => tag && list.indexOf(tag) === index),
      dueDate,
    }

    onSave(updatedTask)
  }

  return (
    <Dialog
      open
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      aria-labelledby="task-form-title"
      slotProps={{
        paper: {
          sx: {
            backgroundColor: '#2A323B',
            backgroundImage: 'none',
          },
        },
      }}
    >
      <DialogTitle id="task-form-title">
        {task ? 'Edit Task' : 'Add Task'}
      </DialogTitle>

      <DialogContent>
        <Stack
          component="form"
          id="task-form"
          spacing={2}
          sx={{ pt: 1 }}
          onSubmit={handleSubmit}
        >
          <TextField
            id="task-title"
            name="title"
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
            id="task-description"
            name="description"
            label="Description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            multiline
            rows={3}
            fullWidth
          />

          <TextField
            id="task-priority"
            name="priority"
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
            id="task-tags"
            name="tags"
            label="Tags"
            value={tags}
            onChange={(event) => setTags(event.target.value)}
            helperText="Separate tags with commas"
            fullWidth
          />

          <TextField
            id="task-due-date"
            name="dueDate"
            label="Due date"
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
            sx={{ colorScheme: 'dark' }}
            fullWidth
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>

        <Button
          type="submit"
          form="task-form"
          variant="contained"
        >
          {task ? 'Save Changes' : 'Add Task'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default TaskForm