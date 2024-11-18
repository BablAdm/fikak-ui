// components/Loader.js

import CircularProgress from '@mui/material/CircularProgress'
import Box from '@mui/material/Box'

const Loader = ({ visible }) => {
  if (!visible) return null

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        zIndex: 9999
      }}
    >
      <CircularProgress />
    </Box>
  )
}

export default Loader
