import { Typography, Alert } from '@mui/material'
import TaskStatistics from '../components/TaskStatistics'

function Overview({ tasks }) {
  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        Overview
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        View your tasks and completion progress.
      </Typography>

      {tasks.length === 0 && (
        <Alert severity="info" sx={{ mb: 3 }}>
          No tasks yet. Add tasks to track your progress.
        </Alert>
      )}

      <TaskStatistics
        tasks={tasks}
        showDistribution
      />
    </>
  )
}

export default Overview