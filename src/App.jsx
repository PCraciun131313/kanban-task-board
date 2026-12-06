import { BrowserRouter, Routes, Route } from 'react-router'
import { Container } from '@mui/material'
import Navbar from './components/Navbar'
import Board from './pages/Board'
import Overview from './pages/Overview'
import TaskDetails from './pages/TaskDetails'
import NotFound from './pages/NotFound'

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Container component="main" maxWidth="lg" sx={{ py: 4 }}>
        <Routes>
          <Route path="/" element={<Board />} />
          <Route path="/overview" element={<Overview />} />
          <Route path="/tasks/:id" element={<TaskDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Container>
    </BrowserRouter>
  )
}

export default App