import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IoMdArrowBack } from 'react-icons/io'
import { FaKey } from 'react-icons/fa'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'

function ResetPassword() {
  const navigate = useNavigate()
  const [otpInput, setOtpInput] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    const storedOtp = localStorage.getItem('resetOtp')
    const email = localStorage.getItem('resetEmail')
    const role = localStorage.getItem('resetRole') || 'doctor'
    if (!storedOtp || !email) {
      setError('OTP expired or not generated. Please request again.')
      return
    }
    if (otpInput !== storedOtp) {
      setError('Invalid OTP.')
      return
    }
    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters.')
      return
    }
    if (newPassword !== confirmPassword) {
      setError('New password and confirmation do not match.')
      return
    }

    // Store new password for resolved role
    localStorage.setItem(`userPassword_${role}`, newPassword)
    localStorage.removeItem('resetOtp')
    localStorage.removeItem('resetEmail')
    localStorage.removeItem('resetRole')
    setSuccess('Password updated. Redirecting to Sign In...')
    setTimeout(() => navigate('/login'), 1200)
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: 'linear-gradient(135deg, #ecebf7 0%, #ecebf7 100%)' }}>
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', p: 5, bgcolor: 'white', width: '100%' }}>
        <Button startIcon={<IoMdArrowBack />} onClick={() => navigate(-1)} sx={{ alignSelf: 'flex-top', color: '#7C6FA8', fontSize: '0.95rem', fontWeight: 500, textTransform: 'none', '&:hover': { bgcolor: 'transparent', color: '#6a5aa0' } }}>Back</Button>
        <Box sx={{ maxWidth: 480, width: '100%', mt: 2 }}>
          <Box sx={{ width: 64, height: 64, bgcolor: '#7C6FA8', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 3, color: 'white', '& svg': { fontSize: 28 } }}>
            <FaKey />
          </Box>
          <Typography component="h1" sx={{ fontFamily: '"Playfair Display", serif', fontSize: '2.5rem', fontWeight: 600, color: '#1f2937', m: '0 0 8px', textAlign: 'center' }}>Set New Password</Typography>
          <Typography sx={{ fontFamily: "'Inter', sans-serif", fontSize: '1rem', color: '#6b7280', m: '0 0 32px', textAlign: 'center' }}>Verify OTP and create a new password</Typography>
          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            {error && <Alert severity="error">{error}</Alert>}
            {success && <Alert severity="success">{success}</Alert>}
            <TextField id="otpInput" label="OTP" type="text" value={otpInput} onChange={(e) => setOtpInput(e.target.value)} required fullWidth />
            <TextField id="newPassword" label="New Password" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required fullWidth />
            <TextField id="confirmPassword" label="Confirm Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required fullWidth />
            <Button type="submit" variant="contained" fullWidth sx={{ py: 1.75, borderRadius: 2, fontSize: '1rem', fontWeight: 600, bgcolor: '#7C6FA8', '&:hover': { bgcolor: '#6a5aa0' } }}>Save & Return to Sign In</Button>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default ResetPassword