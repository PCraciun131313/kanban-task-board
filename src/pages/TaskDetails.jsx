import { Typography, Button } from '@mui/material'
import { Link, useParams } from 'react-router'

function TaskDetails() {
  const { id } = useParams()

  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        Task Details
      </Typography>

      <Typography gutterBottom>
        Task ID: {id}
      </Typography>

      <Button component={Link} to="/" variant="contained">
        Back to Board
      </Button>
    </>
  )
}

export default TaskDetails