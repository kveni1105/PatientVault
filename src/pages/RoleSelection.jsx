import { Link } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'
import {
  FaUser,
  FaUserMd,
  FaUserNurse,
  FaUserShield,
} from 'react-icons/fa'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'

const roles = [
  {
    id: 'patient',
    title: 'Patient',
    description: 'View medical records, prescriptions, and reports securely.',
    icon: <FaUser />,
    bgColor: '#E6E3F2',
  },
  {
    id: 'doctor',
    title: 'Doctor',
    description: 'Manage patient records, diagnoses, treatments, and clinical decisions.',
    icon: <FaUserMd />,
    bgColor: '#C3BDE3',
  },
  {
    id: 'nurse',
    title: 'Nurse',
    description: 'Update vitals, lab results, and support daily patient care.',
    icon: <FaUserNurse />,
    bgColor: '#B1A8D6',
  },
  {
    id: 'administrator',
    title: 'Administrator',
    description: 'Control users, permissions, and system operations.',
    icon: <FaUserShield />,
    bgColor: '#8F86BF',
  },
]

export default function RoleSelection() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        p: { xs: 3, md: '36px 64px' },
        display: 'flex',
        flexDirection: 'column',
        gap: 2.25,
        bgcolor: '#ecebf7',
        fontFamily: '"Inter", sans-serif',
      }}
    >
      <Button
        component={Link}
        to="/"
        startIcon={<FaArrowLeft />}
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 1,
          color: '#7C6FA8',
          fontSize: '0.95rem',
          fontWeight: 500,
          textTransform: 'none',
          alignSelf: 'flex-start',
          '&:hover': { bgcolor: 'transparent', color: '#6a5aa0' },
        }}
      >
        Back to Dashboard
      </Button>

      <Box
        component="section"
        sx={{
          maxWidth: 1200,
          mx: 'auto',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1.3fr 1fr' },
          gap: 4.5,
          alignItems: 'center',
        }}
      >
        <Typography
          component="h1"
          sx={{
            fontSize: { xs: '2.6rem', md: '3.8rem' },
            fontWeight: 800,
            lineHeight: 1.05,
            color: 'text.primary',
          }}
        >
          Care Access,
          <br />
          Making Healthcare
          <br />
          Simple for Everyone.
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Typography sx={{ fontSize: '1.05rem', maxWidth: 420, color: 'text.secondary' }}>
            Securely access tools, records, and workflows tailored to your role in HeartVault.
          </Typography>
          <Typography sx={{ fontSize: '0.95rem', color: '#555' }}>
            Select your role below to continue to your personalized dashboard.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2.25, fontSize: '0.9rem', flexWrap: 'wrap' }}>
            <span>✔ Secure & HIPAA Compliant</span>
            <span>✔ Real-time Patient Data</span>
            <span>✔ Role-based Access</span>
          </Box>
        </Box>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: 'auto', mt: 0.75 }}>
        <Typography
          component="h2"
          sx={{
            mt: 8.75,
            fontSize: '1.35rem',
            fontWeight: 700,
            color: 'text.primary',
          }}
        >
          Featured Roles
        </Typography>
      </Box>

      <Grid
        container
        spacing={2.5}
        sx={{
          maxWidth: 1200,
          mx: 'auto',
          flex: 1,
          mt: 2,
        }}
      >
        {roles.map((role) => (
          <Grid key={role.id} size={{ xs: 12, sm: 6, md: 3 }}>
            <Button
              component={Link}
              to={`/login/${role.id}`}
              fullWidth
              sx={{
                height: 230,
                p: 2.5,
                borderRadius: 5,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                textAlign: 'left',
                textTransform: 'none',
                color: 'inherit',
                bgcolor: role.bgColor,
                alignItems: 'stretch',
                boxShadow: 'none',
                '&:hover': {
                  bgcolor: role.bgColor,
                  transform: 'translateY(-4px)',
                  boxShadow: '0 16px 36px rgba(0, 0, 0, 0.15)',
                },
              }}
            >
              <Box sx={{ fontSize: 26, color: 'inherit' }}>{role.icon}</Box>
              <Box>
                <Typography component="h3" sx={{ fontSize: '1.2rem', fontWeight: 700, mb: 0.5 }}>
                  {role.title}
                </Typography>
                <Typography sx={{ fontSize: '0.9rem', lineHeight: 1.45, color: 'text.secondary' }}>
                  {role.description}
                </Typography>
                <Typography
                  sx={{
                    alignSelf: 'flex-end',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    mt: 1,
                    color: 'primary.main',
                  }}
                >
                  Continue →
                </Typography>
              </Box>
            </Button>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}
