import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IoMdArrowBack } from 'react-icons/io'
import { FaShieldAlt } from 'react-icons/fa'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'

function VerifyOTP() {
  const navigate = useNavigate()
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')

  const userKey = localStorage.getItem('tempUserKey')
  const role = localStorage.getItem('tempUserRole')
  const storedOtp = userKey && localStorage.getItem(`otp_${userKey}`)

  const handleVerify = (e) => {
    e.preventDefault()
    setError('')
    setInfo('')

    if (!userKey || !storedOtp) {
      setError('Session expired. Please login again.')
      return
    }

    if (otp !== storedOtp) {
      setError('Invalid OTP. Please try again.')
      return
    }

    // Clear OTP
    localStorage.removeItem(`otp_${userKey}`)

    // Store verified user for password change
    localStorage.setItem('verifiedUserKey', userKey)
    localStorage.setItem('verifiedUserRole', role)

    // Clear temp
    localStorage.removeItem('tempUserKey')
    localStorage.removeItem('tempUserRole')

    // Go to Change Password
    navigate('/change-password')
  }

  const handleResend = () => {
    if (!userKey) return
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString()
    localStorage.setItem(`otp_${userKey}`, newOtp)
    setInfo('New OTP generated successfully.')
  }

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

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: '#ecebf7' }}>
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'white', p: 5 }}>
        <Box sx={{ maxWidth: 480, width: '100%' }}>
          
          <Typography variant="h4" align="center" mb={3}>
            OTP Verification
          </Typography>

          <Box component="form" onSubmit={handleVerify} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            
            {error && <Alert severity="error">{error}</Alert>}
            {info && <Alert severity="info">{info}</Alert>}

            {/* Demo OTP (for development only) */}
            {storedOtp && (
              <Alert severity="info">
                Demo OTP: <strong>{storedOtp}</strong>
              </Alert>
            )}

            <TextField
              label="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              inputProps={{ maxLength: 6 }}
              required
              fullWidth
            />

            <Button type="submit" variant="contained">
              Verify OTP
            </Button>

            <Button type="button" onClick={handleResend}>
              Resend OTP
            </Button>

          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default VerifyOTP