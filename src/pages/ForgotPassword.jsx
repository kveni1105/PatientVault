import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { IoMdArrowBack } from 'react-icons/io'
import { FaEnvelope } from 'react-icons/fa'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
function ForgotPassword() {
  const location = useLocation()
  const passedRole = location.state?.role
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [info, setInfo] = useState('')
  const navigate = useNavigate()

  const doctorEmails = {
    'doctorpriya@gmail.com': { id: 'priya' },
    'dharathi@gmail.com': { id: 'dharathi' }
  }

  const patientEmails = {
    'john@gmail.com': { id: 1 },
    'emily@gmail.com': { id: 2 }
  }

  const handleSendOtp = (e) => {
    e.preventDefault()

    const emailLower = email.trim().toLowerCase()
    let role = passedRole || localStorage.getItem('resetRole')

    if (!role) {
      setInfo('Role not detected.')
      return
    }

    let userKey = ''

    if (role === 'doctor') {
      const doctorInfo = doctorEmails[emailLower]
      if (!doctorInfo) {
        setInfo('Doctor not found.')
        return
      }
      userKey = `doctor_${doctorInfo.id}`
    } 
    else if (role === 'patient') {
      const patientInfo = patientEmails[emailLower]
      if (!patientInfo) {
        setInfo('Patient not found.')
        return
      }
      userKey = `patient_${patientInfo.id}`
    } 
    else {
      userKey = `${role}_${emailLower}`
    }

    const generated = Math.floor(100000 + Math.random() * 900000).toString()

    localStorage.setItem('resetUserKey', userKey)
    localStorage.setItem('resetOtp', generated)

    setOtp(generated)
    setInfo('OTP sent (demo: shown below).')

    setTimeout(() => {
      navigate('/reset-password')
    }, 900)
  }
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: 'linear-gradient(135deg, #ecebf7 0%, #ecebf7 100%)' }}>
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', p: 5, bgcolor: 'white', width: '100%' }}>
        <Button startIcon={<IoMdArrowBack />} onClick={() => navigate(-1)} sx={{ alignSelf: 'flex-top', color: '#7C6FA8', fontSize: '0.95rem', fontWeight: 500, textTransform: 'none', '&:hover': { bgcolor: 'transparent', color: '#6a5aa0' } }}>Back</Button>
        <Box sx={{ maxWidth: 480, width: '100%', mt: 2 }}>
          <Box sx={{ width: 64, height: 64, bgcolor: '#7C6FA8', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 3, color: 'white', '& svg': { fontSize: 28 } }}>
            <FaEnvelope />
          </Box>
          <Typography component="h1" sx={{ fontFamily: '"Playfair Display", serif', fontSize: '2.5rem', fontWeight: 600, color: '#1f2937', m: '0 0 8px', textAlign: 'center' }}>Forgot Password</Typography>
          <Typography sx={{ fontFamily: "'Inter', sans-serif", fontSize: '1rem', color: '#6b7280', m: '0 0 32px', textAlign: 'center' }}>Enter your email to receive an OTP</Typography>
          <Box component="form" onSubmit={handleSendOtp} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            {info && <Alert severity="success">{info}</Alert>}
            {otp && <Alert severity="info">Demo OTP: <strong>{otp}</strong></Alert>}
            <TextField id="resetEmail" label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required fullWidth />
            <Button type="submit" variant="contained" fullWidth sx={{ py: 1.75, borderRadius: 2, fontSize: '1rem', fontWeight: 600, bgcolor: '#7C6FA8', '&:hover': { bgcolor: '#6a5aa0' } }}>Send OTP</Button>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default ForgotPassword