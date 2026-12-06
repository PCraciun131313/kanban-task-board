import { AppBar, Toolbar, Container, Typography, Button } from '@mui/material'
import { Link } from 'react-router'

function Navbar() {
  return (
    <AppBar position="static" sx={{ background: '#20262D' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Kanban
          </Typography>

          <Button component={Link} to="/" color="inherit">
            Board
          </Button>

          <Button component={Link} to="/overview" color="inherit">
            Overview
          </Button>
        </Toolbar>
      </Container>
    </AppBar>
  )
}

export default Navbar