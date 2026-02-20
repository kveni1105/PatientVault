import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'

function ChangePassword() {
  const navigate = useNavigate()

  const userKey = localStorage.getItem('verifiedUserKey')
  const role = localStorage.getItem('verifiedUserRole')

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  if (!userKey) {
    return (
      <Box sx={{ p: 5 }}>
        <Alert severity="error">Session expired. Please login again.</Alert>
        <Button sx={{ mt: 2 }} variant="contained" onClick={() => navigate('/login')}>
          Go to Login
        </Button>
      </Box>
    )
  }

  const isFirstLogin =
    localStorage.getItem(`isFirstLogin_${userKey}`) !== 'false'

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    // FIRST LOGIN PASSWORD SET
    if (isFirstLogin) {
      if (newPassword.length < 6) {
        setError('Password must be at least 6 characters.')
        return
      }

      if (newPassword !== confirmPassword) {
        setError('Passwords do not match.')
        return
      }

      localStorage.setItem(`userPassword_${userKey}`, newPassword)
      localStorage.setItem(`isFirstLogin_${userKey}`, 'false')

      localStorage.removeItem('verifiedUserKey')
      localStorage.removeItem('verifiedUserRole')

      setSuccess('Password set successfully! Redirecting...')

      setTimeout(() => {
        navigate('/login')
      }, 1200)

      return
    }

    // NORMAL PASSWORD CHANGE
    const storedPassword =
      localStorage.getItem(`userPassword_${userKey}`) || ''

    if (currentPassword !== storedPassword) {
      setError('Current password is incorrect.')
      return
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    localStorage.setItem(`userPassword_${userKey}`, newPassword)

    setSuccess('Password updated successfully!')

    setTimeout(() => {
      navigate('/login')
    }, 1200)
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: '#ecebf7' }}>
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'white', p: 5 }}>
        <Box sx={{ maxWidth: 480, width: '100%' }}>
          
          <Typography variant="h4" align="center" mb={3}>
            Change Password
          </Typography>

          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            
            {error && <Alert severity="error">{error}</Alert>}
            {success && <Alert severity="success">{success}</Alert>}

            {!isFirstLogin && (
              <TextField
                label="Current Password"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
                fullWidth
              />
            )}

            <TextField
              label="New Password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              fullWidth
            />

            <TextField
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              fullWidth
            />

            <Button type="submit" variant="contained">
              Save & Return to Login
            </Button>

          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default ChangePassword