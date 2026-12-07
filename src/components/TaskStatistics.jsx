import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
} from '@mui/material'

function ProgressBar({ value, color, label }) {
  return (
    <Box
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      sx={{
        height: 8,
        backgroundColor: '#15191E',
        borderRadius: 4,
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          width: `${value}%`,
          height: '100%',
          backgroundColor: color,
        }}
      />
    </Box>
  )
}

function TaskStatistics({ tasks, showDistribution = false }) {
  const total = tasks.length

  const todo = tasks.filter(
    (task) => task.status === 'todo'
  ).length

  const inProgress = tasks.filter(
    (task) => task.status === 'in-progress'
  ).length

  const done = tasks.filter(
    (task) => task.status === 'done'
  ).length

  function getPercentage(count) {
    return total === 0
      ? 0
      : Math.round((count / total) * 100)
  }

  const completion = getPercentage(done)

  const summary = [
    {
      title: 'Total tasks',
      count: total,
      color: '#E9EEF4',
    },
    {
      title: 'In Progress',
      count: inProgress,
      color: '#D5A862',
    },
    {
      title: 'Completed',
      count: done,
      color: '#50BAAA',
    },
  ]

  const distribution = [
    {
      title: 'Todo',
      count: todo,
      color: '#849AB1',
    },
    {
      title: 'In Progress',
      count: inProgress,
      color: '#D5A862',
    },
    {
      title: 'Done',
      count: done,
      color: '#50BAAA',
    },
  ]

  return (
    <Box sx={{ mb: 3 }}>
      <Grid container spacing={{ xs: 1, sm: 2 }}>
        {summary.map((item) => (
          <Grid key={item.title} size={4}>
            <Card sx={{ height: '100%' }}>
              <CardContent
                sx={{
                  p: { xs: 1, sm: 2 },
                  '&:last-child': {
                    pb: { xs: 1, sm: 2 },
                  },
                }}
              >
                <Typography
                  color="text.secondary"
                  sx={{ fontSize: { xs: 12, sm: 14 } }}
                >
                  {item.title}
                </Typography>

                <Typography
                  variant="h4"
                  sx={{ color: item.color, mt: 1 }}
                >
                  {item.count}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card sx={{ mt: 2 }}>
        <CardContent>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 2,
            }}
          >
            <Typography variant="subtitle1" component="h2">
              Completion progress
            </Typography>

            <Typography sx={{ color: '#50BAAA' }}>
              {completion}%
            </Typography>
          </Box>

          <ProgressBar
            value={completion}
            color="#50BAAA"
            label="Completion progress"
          />

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 1 }}
          >
            {done} of {total} tasks completed
          </Typography>
        </CardContent>
      </Card>

      {showDistribution && (
        <Card sx={{ mt: 3 }}>
          <CardContent>
            <Typography
              variant="h6"
              component="h2"
              sx={{ mb: 3 }}
            >
              Tasks by status
            </Typography>

            {distribution.map((item) => (
              <Box key={item.title} sx={{ mb: 3 }}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    mb: 1,
                  }}
                >
                  <Typography sx={{ color: item.color }}>
                    {item.title}
                  </Typography>

                  <Typography variant="body2">
                    {item.count} of {total} ({getPercentage(item.count)}%)
                  </Typography>
                </Box>

                <ProgressBar
                  value={getPercentage(item.count)}
                  color={item.color}
                  label={`${item.title} tasks`}
                />
              </Box>
            ))}
          </CardContent>
        </Card>
      )}
    </Box>
  )
}

export default TaskStatistics