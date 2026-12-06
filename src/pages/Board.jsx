import { Typography } from '@mui/material'

function Board() {
  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        Kanban Task Board
      </Typography>

      <Typography color="text.secondary">
        Organize your tasks and track your progress.
      </Typography>
    </>
  )
}

export default Board