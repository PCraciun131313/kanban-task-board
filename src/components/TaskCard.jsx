import { Card, CardContent, Typography, Chip, Stack, Button } from '@mui/material'
import { Link } from 'react-router'

function TaskCard({ task, onEdit, onDelete }) {
  const priorityColors = {
    low: 'success',
    medium: 'warning',
    high: 'error',
  }

  return (
    <Card sx={{ backgroundColor: '#2A323B', overflowWrap: 'anywhere' }}>
      <CardContent>
        <Typography variant="h6" component="h3" gutterBottom>
          {task.title}
        </Typography>

        <Typography color="text.secondary" sx={{ mb: 2 }}>
          {task.description}
        </Typography>

        <Chip
          label={task.priority}
          color={priorityColors[task.priority]}
          size="small"
          sx={{ textTransform: 'capitalize' }}
        />

        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', mt: 2 }}>
          {task.tags.map((tag) => (
            <Chip key={tag} label={tag} size="small" variant="outlined" />
          ))}
        </Stack>

        {task.dueDate && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Due: {task.dueDate}
          </Typography>
        )}

        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{ flexWrap: 'wrap', mt: 2 }}
        >
          <Button
            component={Link}
            to={`/tasks/${task.id}`}
            size="small"
            sx={{ color: '#50BAAA' }}
          >
            View Details
          </Button>

          <Button
            size="small"
            color="inherit"
            onClick={() => onEdit(task)}
          >
            Edit
          </Button>

          <Button
            size="small"
            color="error"
            onClick={() => onDelete(task)}
          >
            Delete
          </Button>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default TaskCard