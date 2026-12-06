import { Grid, Typography } from '@mui/material'
import BoardColumn from '../components/BoardColumn'

const columns = [
  { title: 'Todo', status: 'todo', color: '#849AB1' },
  { title: 'In Progress', status: 'in-progress', color: '#D5A862' },
  { title: 'Done', status: 'done', color: '#50BAAA' },
]

function Board() {
  const tasks = [
    {
      id: '1',
      title: 'Plan weekly activities',
      description: 'Create a list of activities for next week.',
      status: 'todo',
      priority: 'high',
      tags: ['personal', 'planning'],
      dueDate: '2026-12-15',
    },
    {
      id: '2',
      title: 'Prepare presentation',
      description: 'Organize the main ideas and materials.',
      status: 'in-progress',
      priority: 'medium',
      tags: ['work'],
      dueDate: '2026-12-18',
    },
    {
      id: '3',
      title: 'Organize documents',
      description: 'Sort files into the correct folders.',
      status: 'done',
      priority: 'low',
      tags: ['personal'],
      dueDate: '2026-12-10',
    },
  ]

  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        Kanban Task Board
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Organize your tasks and track your progress.
      </Typography>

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
    </>
  )
}

export default Board