import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { IoMdArrowBack } from 'react-icons/io'
import { FaStethoscope } from 'react-icons/fa'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import FormControlLabel from '@mui/material/FormControlLabel'
import Checkbox from '@mui/material/Checkbox'
import Alert from '@mui/material/Alert'

// Role determined by email: check in order (superadmin first, then admin, doctor, patient, nurse)
const doctorEmails = {
  'doctorpriya@gmail.com': { name: 'Dr. Priya', id: 'priya' },
  'dharathi@gmail.com': { name: 'Dr. Dharathi', id: 'dharathi' },
}
const patientEmails = {
  'john@gmail.com': { id: 1, name: 'John Anderson', mrn: 'MRN-789456', age: 45, gender: 'Male', dob: '03/15/1979', initials: 'JA', status: 'Active' },
  'emily@gmail.com': { id: 2, name: 'Emily Martinez', mrn: 'MRN-456123', age: 32, gender: 'Female', dob: '07/22/1992', initials: 'EM', status: 'Active' },
  'robert@gmail.com': { id: 3, name: 'Robert Johnson', mrn: 'MRN-321654', age: 58, gender: 'Male', dob: '11/08/1966', initials: 'RJ', status: 'Active' },
  'sarah@gmail.com': { id: 4, name: 'Sarah Williams', mrn: 'MRN-654321', age: 29, gender: 'Female', dob: '05/12/1995', initials: 'SW', status: 'Active' },
  'david@gmail.com': { id: 5, name: 'David Lee', mrn: 'MRN-123789', age: 51, gender: 'Male', dob: '09/25/1973', initials: 'DL', status: 'Active' },
  'lisa@gmail.com': { id: 6, name: 'Lisa Chen', mrn: 'MRN-987654', age: 38, gender: 'Female', dob: '12/03/1986', initials: 'LC', status: 'Active' },
}
const nurseEmails = ['nurse@hospital.com']
const adminEmails = ['veni@hospital.com', 'durga@hospital.com', 'admin@hospital.com']
const superAdminEmails = ['anu@hospital.com', 'axya@hospital.com', 'superadmin@hospital.com']

const defaultBgImage = 'https://i.pinimg.com/736x/f4/9b/4a/f49b4af3a11847416a03a0c8b00f7361.jpg'

function getRoleFromEmail(emailLower) {
  if (superAdminEmails.includes(emailLower)) return 'superadmin'
  if (adminEmails.includes(emailLower)) return 'administrator'
  if (doctorEmails[emailLower]) return 'doctor'
  if (patientEmails[emailLower]) return 'patient'
  if (nurseEmails.includes(emailLower)) return 'nurse'
  return null
}

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    const emailLower = email.trim().toLowerCase()
    const role = getRoleFromEmail(emailLower)

    if (!role) {
      setError('Email not found. Please check your email or contact administrator.')
      return
    }

    // --- Doctor login ---
    if (role === 'doctor') {
      const doctorInfo = doctorEmails[emailLower]
      const storedDoctorPassword = localStorage.getItem('userPassword_doctor')
      const DOCTOR_PASSWORD = storedDoctorPassword || 'doctor@123'

      if (password !== DOCTOR_PASSWORD) {
        setError('Invalid credentials. Please check your email and password.')
        return
      }

      localStorage.setItem('currentDoctor', JSON.stringify({ ...doctorInfo, email: emailLower }))
      if (rememberMe) localStorage.setItem(`rememberEmail_doctor_${doctorInfo.id}`, emailLower)
      navigate(`/doctor/${doctorInfo.id}/dashboard`)
      return
    }

    // --- Patient login ---
    if (role === 'patient') {
      const patientInfo = patientEmails[emailLower]
      const storedPatientPassword = localStorage.getItem('userPassword_patient')
      const PATIENT_PASSWORD = storedPatientPassword || 'patient@123'

      if (password !== PATIENT_PASSWORD) {
        setError('Invalid credentials. Please check your email and password.')
        return
      }

      localStorage.setItem('currentPatient', JSON.stringify({ ...patientInfo, email: emailLower }))
      if (rememberMe) localStorage.setItem(`rememberEmail_patient_${patientInfo.id}`, emailLower)
      navigate('/patient/dashboard')
      return
    }

    // --- Nurse login ---
    if (role === 'nurse') {
      const storedNursePassword = localStorage.getItem('userPassword_nurse')
      const NURSE_PASSWORD = storedNursePassword || 'nurse@123'

      if (password !== NURSE_PASSWORD) {
        setError('Invalid credentials. Please check your email and password.')
        return
      }

      if (rememberMe) localStorage.setItem('rememberEmail_nurse', emailLower)
      navigate('/nurse/patients')
      return
    }

    // --- Administrator login ---
    if (role === 'administrator') {
      const storedAdminPassword = localStorage.getItem('userPassword_administrator')
      const ADMIN_PASSWORD = storedAdminPassword || 'admin@123'

      if (password !== ADMIN_PASSWORD) {
        setError('Invalid credentials. Please check your email and password.')
        return
      }

      if (rememberMe) localStorage.setItem('rememberEmail_administrator', emailLower)
      const adminName = emailLower === 'veni@hospital.com' ? 'Veni' : emailLower === 'durga@hospital.com' ? 'Durga' : 'Mark Wilson'
      localStorage.setItem('currentAdmin', JSON.stringify({ name: adminName, email: emailLower, initials: adminName.split(' ').map(n => n[0]).join('').toUpperCase() }))
      localStorage.setItem('isSuperAdmin', 'false')
      navigate('/admin/dashboard')
      return
    }

    // --- Super Admin login ---
    if (role === 'superadmin') {
      const storedSuperAdminPassword = localStorage.getItem('userPassword_superadmin')
      const SUPER_ADMIN_PASSWORD = storedSuperAdminPassword || 'superadmin@123'

      if (password !== SUPER_ADMIN_PASSWORD) {
        setError('Invalid credentials. Please check your email and password.')
        return
      }

      if (rememberMe) localStorage.setItem('rememberEmail_superadmin', emailLower)
      const superAdminName = emailLower === 'anu@hospital.com' ? 'Anu' : emailLower === 'axya@hospital.com' ? 'Axya' : 'Super Admin'
      localStorage.setItem('currentAdmin', JSON.stringify({ name: superAdminName, email: emailLower, initials: superAdminName.split(' ').map(n => n[0]).join('').toUpperCase() }))
      localStorage.setItem('isSuperAdmin', 'true')
      navigate('/admin/dashboard')
      return
    }

    setError('Invalid credentials. Please check your email and password.')
  }

  const forgotPassword = () => {
    const emailLower = email.trim().toLowerCase()
    const role = getRoleFromEmail(emailLower)
    localStorage.setItem('resetRole', role || '')
    navigate('/forgot-password', { state: { role: role || undefined, email: emailLower || email } })
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', overflow: 'visible', background: 'linear-gradient(135deg, #ecebf7 0%, #ecebf7 50%, #ecebf7 100%)' }}>
      <Box sx={{ flex: 1, display: { xs: 'none', lg: 'block' } }}>
        <Box sx={{ position: 'relative', width: '100%', minHeight: '100vh', backgroundImage: `url(${defaultBgImage})`, backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(124, 111, 168, 0.75) 0%, rgba(124, 111, 168, 0.5) 100%)' }} />
          <Box sx={{ position: 'relative', zIndex: 2, textAlign: 'center', p: 5, color: 'white' }} />
        </Box>
      </Box>
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', p: { xs: 3, md: 5 }, bgcolor: 'white', overflowY: 'visible' }}>
        <Button component={Link} to="/" startIcon={<IoMdArrowBack />} sx={{ alignSelf: 'flex-start', color: '#7C6FA8', fontSize: '0.95rem', fontWeight: 500, textTransform: 'none', '&:hover': { color: '#6a5aa0', bgcolor: 'transparent' } }}>
          Back to Home
        </Button>
        <Box sx={{ maxWidth: 480, width: '100%', mt: 2 }}>
          <Box sx={{ width: 64, height: 64, bgcolor: '#7C6FA8', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 3, color: 'white', '& svg': { fontSize: 28 } }}>
            <FaStethoscope />
          </Box>
          <Typography component="h1" sx={{ fontFamily: '"Playfair Display", serif', fontSize: { xs: '2rem', md: '2.5rem' }, fontWeight: 600, color: '#1f2937', m: '0 0 8px', textAlign: 'center' }}>
            Sign In
          </Typography>
          <Typography sx={{ fontFamily: "'Inter', sans-serif", fontSize: '1rem', color: '#6b7280', m: '0 0 32px', textAlign: 'center' }}>
            Enter your email and password. You will be directed to your dashboard based on your account.
          </Typography>
          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            {error && <Alert severity="error" sx={{ fontSize: '0.9rem' }}>{error}</Alert>}
            <TextField id="email" label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required fullWidth sx={{ '& .MuiOutlinedInput-root': { '&.Mui-focused fieldset': { borderColor: '#7C6FA8', boxShadow: '0 0 0 3px rgba(124, 111, 168, 0.1)' } } }} />
            <TextField id="password" label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required fullWidth sx={{ '& .MuiOutlinedInput-root': { '&.Mui-focused fieldset': { borderColor: '#7C6FA8', boxShadow: '0 0 0 3px rgba(124, 111, 168, 0.1)' } } }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: -1 }}>
              <FormControlLabel control={<Checkbox checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} sx={{ color: '#7C6FA8', '&.Mui-checked': { color: '#7C6FA8' } }} />} label={<Typography sx={{ fontSize: '0.9rem', color: '#6b7280' }}>Remember me</Typography>} />
              <Button type="button" onClick={forgotPassword} sx={{ fontSize: '0.9rem', color: '#7C6FA8', textTransform: 'none', minWidth: 0, '&:hover': { color: '#6a5aa0', textDecoration: 'underline', bgcolor: 'transparent' } }}>
                Forgot password?
              </Button>
            </Box>
            <Button type="submit" variant="contained" fullWidth sx={{ py: 1.75, px: 3, borderRadius: 2, fontSize: '1rem', fontWeight: 600, mt: 1, bgcolor: '#7C6FA8', '&:hover': { bgcolor: '#6a5aa0', transform: 'translateY(-1px)' }, '&:active': { transform: 'translateY(0)' } }}>
              Sign In
            </Button>
          </Box>
          <Typography sx={{ fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', color: '#6b7280', textAlign: 'center', mt: 3 }}>
            Don't have an account? <Link to="/contact-admin/login" style={{ color: '#7C6FA8', fontWeight: 500, textDecoration: 'none' }}>Contact Administrator</Link>
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}

export default Login
