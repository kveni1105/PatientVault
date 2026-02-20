import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { IoMdArrowBack } from 'react-icons/io'
import { FaLock } from 'react-icons/fa'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'

function ChangePassword() {
  const location = useLocation()
  const navigate = useNavigate()
  const role = location.state?.role || 'doctor'
  const email = location.state?.email || ''
  const doctorId = location.state?.doctorId || null
  const patientId = location.state?.patientId || null

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    // Handle doctor-specific password change
    if (role === 'doctor' && doctorId) {
      const stored = localStorage.getItem(`userPassword_doctor_${doctorId}`) || 'temp1234'
      if (currentPassword !== stored) {
        setError('Current password is incorrect.')
        return
      }
      if (newPassword.length < 6) {
        setError('New password must be at least 6 characters.')
        return
      }
      if (newPassword !== confirmPassword) {
        setError('New password and confirm password do not match.')
        return
      }

      localStorage.setItem(`userPassword_doctor_${doctorId}`, newPassword)
      setSuccess('Password updated. Redirecting to Sign In...')
      setTimeout(() => {
        navigate(`/login/${role}`)
      }, 1200)
      return
    }

    // Handle patient-specific password change
    if (role === 'patient' && patientId) {
      const storedRaw = localStorage.getItem(`userPassword_patient_${patientId}`)
      const stored = storedRaw ? storedRaw.trim() : 'temp1234'
      const trimmedCurrent = currentPassword.trim()
      
      console.log('ChangePassword Debug:', {
        patientId,
        storedRaw,
        stored,
        trimmedCurrent,
        match: trimmedCurrent === stored,
      })
      
      if (trimmedCurrent !== stored) {
        setError('Current password is incorrect.')
        return
      }
      if (newPassword.length < 6) {
        setError('New password must be at least 6 characters.')
        return
      }
      if (newPassword !== confirmPassword) {
        setError('New password and confirm password do not match.')
        return
      }

      localStorage.setItem(`userPassword_patient_${patientId}`, newPassword)
      console.log('Password stored:', {
        key: `userPassword_patient_${patientId}`,
        value: newPassword,
        verify: localStorage.getItem(`userPassword_patient_${patientId}`),
      })
      setSuccess('Password updated. Redirecting to Sign In...')
      setTimeout(() => {
        navigate(`/login/${role}`)
      }, 1200)
      return
    }

    const stored = localStorage.getItem(`userPassword_${role}`) || 'temp1234'
    if (currentPassword !== stored) {
      setError('Current password is incorrect.')
      return
    }
    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters.')
      return
    }
    if (newPassword !== confirmPassword) {
      setError('New password and confirm password do not match.')
      return
    }

    localStorage.setItem(`userPassword_${role}`, newPassword)
    setSuccess('Password updated. Redirecting to Sign In...')
    setTimeout(() => {
      navigate(`/login/${role}`)
    }, 1200)
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: 'linear-gradient(135deg, #ecebf7 0%, #ecebf7 100%)' }}>
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', p: 5, bgcolor: 'white', width: '100%' }}>
        <Button startIcon={<IoMdArrowBack />} onClick={() => navigate(-1)} sx={{ alignSelf: 'flex-start', color: '#7C6FA8', fontSize: '0.95rem', fontWeight: 500, textTransform: 'none', '&:hover': { bgcolor: 'transparent', color: '#6a5aa0' } }}>Back</Button>
        <Box sx={{ maxWidth: 480, width: '100%', mt: 2 }}>
          <Box sx={{ width: 64, height: 64, bgcolor: '#7C6FA8', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 3, color: 'white', '& svg': { fontSize: 28 } }}>
            <FaLock />
          </Box>
          <Typography component="h1" sx={{ fontFamily: '"Playfair Display", serif', fontSize: '2.5rem', fontWeight: 600, color: '#1f2937', m: '0 0 8px', textAlign: 'center' }}>Change Password</Typography>
          <Typography sx={{ fontFamily: "'Inter', sans-serif", fontSize: '1rem', color: '#6b7280', m: '0 0 32px', textAlign: 'center' }}>Update your temporary password for {role} {email && `(${email})`}</Typography>
          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            {error && <Alert severity="error">{error}</Alert>}
            {success && <Alert severity="success">{success}</Alert>}
            <TextField id="currentPassword" label="Current Password" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required fullWidth />
            <TextField id="newPassword" label="New Password" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required fullWidth />
            <TextField id="confirmPassword" label="Confirm Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required fullWidth />
            <Button type="submit" variant="contained" fullWidth sx={{ py: 1.75, borderRadius: 2, fontSize: '1rem', fontWeight: 600, bgcolor: '#7C6FA8', '&:hover': { bgcolor: '#6a5aa0' } }}>Save & Return to Sign In</Button>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default ChangePassword
