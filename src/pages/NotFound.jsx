import { Typography, Button } from '@mui/material'
import { Link } from 'react-router'

function NotFound() {
  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        404 - Page Not Found
      </Typography>

      <Typography color="text.secondary" gutterBottom>
        The requested page does not exist.
      </Typography>

      <Button component={Link} to="/" variant="contained">
        Back to Board
      </Button>
    </>
  )
}

export default NotFound