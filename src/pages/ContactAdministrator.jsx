import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { IoMdArrowBack } from 'react-icons/io'
import { FaEnvelope, FaShieldAlt } from 'react-icons/fa'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import MenuItem from '@mui/material/MenuItem'
import Paper from '@mui/material/Paper'

function ContactAdministrator() {
  const { role } = useParams()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: role || '',
    accessType: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Store the request in localStorage (in a real app, this would be sent to a server)
    const requests = JSON.parse(localStorage.getItem('adminAccessRequests') || '[]')
    const newRequest = {
      id: Date.now(),
      ...formData,
      date: new Date().toISOString(),
      status: 'pending'
    }
    requests.push(newRequest)
    localStorage.setItem('adminAccessRequests', JSON.stringify(requests))
    
    setSubmitted(true)
    
    // Show success message and redirect after 2 seconds
    setTimeout(() => {
      navigate('/login')
    }, 2000)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#ecebf7', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 3 }}>
      <Paper sx={{ maxWidth: 560, width: '100%', p: 4, borderRadius: 3 }}>
        <Button component={Link} to={`/login/${role || 'patient'}`} startIcon={<IoMdArrowBack />} sx={{ mb: 3, color: '#7C6FA8', fontSize: '0.95rem', fontWeight: 500, textTransform: 'none', '&:hover': { bgcolor: 'transparent', color: '#6a5aa0' } }}>Back to Login</Button>

        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Box sx={{ width: 64, height: 64, bgcolor: '#7C6FA8', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 2, color: 'white', '& svg': { fontSize: 28 } }}>
            <FaShieldAlt />
          </Box>
          <Typography component="h1" sx={{ fontFamily: '"Playfair Display", serif', fontSize: '2rem', fontWeight: 600, color: '#1f2937', mb: 1 }}>Contact Administrator</Typography>
          <Typography sx={{ fontSize: '1rem', color: '#6b7280' }}>Request access to the Patient Vault system or report an issue</Typography>
        </Box>

        {submitted ? (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <FaEnvelope style={{ fontSize: 48, color: '#52c41a', marginBottom: 16 }} />
            <Typography component="h2" sx={{ fontSize: '1.5rem', fontWeight: 600, color: '#1f2937', mb: 1 }}>Request Submitted Successfully!</Typography>
            <Typography sx={{ color: '#6b7280', mb: 1 }}>Your access request has been sent to the administrator. You will be contacted soon.</Typography>
            <Typography sx={{ fontSize: '0.9rem', color: '#7C6FA8' }}>Redirecting to login page...</Typography>
          </Box>
        ) : (
          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField label="Full Name *" name="name" value={formData.name} onChange={handleChange} required fullWidth placeholder="Enter your full name" />
            <TextField label="Email Address *" name="email" type="email" value={formData.email} onChange={handleChange} required fullWidth placeholder="Enter your email address" />
            <TextField select label="Role *" name="role" value={formData.role} onChange={handleChange} required fullWidth>
              <MenuItem value="">Select your role</MenuItem>
              <MenuItem value="patient">Patient</MenuItem>
              <MenuItem value="doctor">Doctor</MenuItem>
              <MenuItem value="nurse">Nurse</MenuItem>
              <MenuItem value="administrator">Administrator</MenuItem>
            </TextField>
            <TextField select label="Type of Access Requested *" name="accessType" value={formData.accessType} onChange={handleChange} required fullWidth>
              <MenuItem value="">Select access type</MenuItem>
              <MenuItem value="new_account">New Account Creation</MenuItem>
              <MenuItem value="password_reset">Password Reset</MenuItem>
              <MenuItem value="access_issue">Access Issue</MenuItem>
              <MenuItem value="permission_change">Permission Change</MenuItem>
              <MenuItem value="other">Other</MenuItem>
            </TextField>
            <TextField label="Message *" name="message" value={formData.message} onChange={handleChange} required fullWidth multiline rows={6} placeholder="Please describe the access you need or the issue you're experiencing..." />
            <Button type="submit" variant="contained" startIcon={<FaEnvelope />} fullWidth sx={{ py: 1.5, borderRadius: 2, fontSize: '1rem', fontWeight: 600, bgcolor: '#7C6FA8', '&:hover': { bgcolor: '#6a5aa0' } }}>Send Request</Button>
          </Box>
        )}
      </Paper>
    </Box>
  )
}

export default ContactAdministrator