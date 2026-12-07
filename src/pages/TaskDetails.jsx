import { Link, useParams } from 'react-router'
import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Chip,
  Button,
  Divider,
  Alert,
} from '@mui/material'
import { ArrowBack } from '@mui/icons-material'

const statuses = {
  todo: { label: 'Todo', color: '#849AB1' },
  'in-progress': { label: 'In Progress', color: '#D5A862' },
  done: { label: 'Done', color: '#50BAAA' },
}

const priorities = {
  low: { label: 'Low', color: 'success' },
  medium: { label: 'Medium', color: 'warning' },
  high: { label: 'High', color: 'error' },
}

function TaskDetails({ tasks }) {
  const { id } = useParams()

  // Cautarea sarcinii
  const task = tasks.find((task) => task.id === id)

  if (!task) {
    return (
      <>
        <Typography variant="h4" component="h1" gutterBottom>
          Task Details
        </Typography>

        <Alert severity="warning" sx={{ mb: 3 }}>
          Task not found. It may have been deleted or does not exist.
        </Alert>

        <Button
          component={Link}
          to="/"
          variant="contained"
          startIcon={<ArrowBack />}
        >
          Back to Board
        </Button>
      </>
    )
  }

  return (
    <Box sx={{ maxWidth: 760 }}>
      <Typography variant="h4" component="h1" sx={{ mb: 3 }}>
        Task Details
      </Typography>

      <Card
        sx={{
          backgroundColor: '#2A323B',
          borderTop: `4px solid ${statuses[task.status].color}`,
          mb: 3,
        }}
      >
        <CardContent>
          <Stack spacing={3}>
            <Typography
              variant="h5"
              component="h2"
              sx={{ overflowWrap: 'anywhere' }}
            >
              {task.title}
            </Typography>

            <Stack
              direction="row"
              spacing={1}
              useFlexGap
              sx={{ flexWrap: 'wrap' }}
            >
              <Chip
                label={statuses[task.status].label}
                variant="outlined"
                sx={{
                  color: statuses[task.status].color,
                  borderColor: statuses[task.status].color,
                }}
              />

              <Chip
                label={priorities[task.priority].label}
                color={priorities[task.priority].color}
              />
            </Stack>

            <Divider />

            <Box>
              <Typography variant="h6" component="h3" gutterBottom>
                Description
              </Typography>

              <Typography
                color="text.secondary"
                sx={{
                  whiteSpace: 'pre-wrap',
                  overflowWrap: 'anywhere',
                }}
              >
                {task.description || 'No description provided'}
              </Typography>
            </Box>

            <Box>
              <Typography variant="h6" component="h3" gutterBottom>
                Tags
              </Typography>

              {task.tags.length > 0 ? (
                <Stack
                  direction="row"
                  spacing={1}
                  useFlexGap
                  sx={{ flexWrap: 'wrap' }}
                >
                  {task.tags.map((tag, index) => (
                    <Chip
                      key={`${tag}-${index}`}
                      label={tag}
                      variant="outlined"
                      size="small"
                      sx={{ maxWidth: '100%' }}
                    />
                  ))}
                </Stack>
              ) : (
                <Typography color="text.secondary">
                  No tags
                </Typography>
              )}
            </Box>

            <Box>
              <Typography variant="h6" component="h3" gutterBottom>
                Due date
              </Typography>

              <Typography color="text.secondary">
                {task.dueDate || 'No due date'}
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      <Button
        component={Link}
        to="/"
        variant="contained"
        startIcon={<ArrowBack />}
      >
        Back to Board
      </Button>
    </Box>
  )
}

export default TaskDetails