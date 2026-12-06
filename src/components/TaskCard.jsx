import { Card, CardContent, Typography, Chip, Stack, Button } from '@mui/material'
import { Link } from 'react-router'

function TaskCard({ task }) {
  const priorityColors = {
    low: 'success',
    medium: 'warning',
    high: 'error',
  }

  return (
    <Card sx={{ backgroundColor: '#2A323B' }}>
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

        <Button
          component={Link}
          to={`/tasks/${task.id}`}
          size="small"
          sx={{ mt: 2 }}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  )
}

export default TaskCard