import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#25817E',
    },
    background: {
      default: '#15191E',
      paper: '#2A323B',
    },
    text: {
      primary: '#E9EEF4',
      secondary: '#A8B4C0',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    button: {
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 8,
  },
})

export default theme