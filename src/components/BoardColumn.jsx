import { Card, CardContent, Typography, Stack } from '@mui/material'
import TaskCard from './TaskCard'

function BoardColumn({ title, color, tasks, onEdit, onDelete }) {
  return (
    <Card
      sx={{
        backgroundColor: '#20262D',
        borderTop: `4px solid ${color}`,
        minHeight: 250,
        height: '100%',
      }}
    >
      <CardContent>
        <Typography variant="h6" component="h2" sx={{ color }} gutterBottom>
          {title} ({tasks.length})
        </Typography>

        {tasks.length === 0 ? (
          <Typography color="text.secondary">
            No tasks
          </Typography>
        ) : (
          <Stack spacing={2}>
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </Stack>
        )}
      </CardContent>
    </Card>
  )
}

export default BoardColumn