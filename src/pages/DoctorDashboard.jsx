import { Link, useParams } from 'react-router-dom'
import {
  FaStethoscope,
  FaCalendarAlt,
  FaUsers,
  FaSignOutAlt,
  FaClock,
  FaHospital,
  FaArrowRight,
} from 'react-icons/fa'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Fade from '@mui/material/Fade'


const doctorData = {
  priya: {
    name: 'Dr. Priya',
    fullName: 'Dr. Priya Sharma',
    email: 'doctorpriya@gmail.com',
    specialty: 'Internal Medicine',
    initials: 'PS',
    appointments: 5,
    patients: 6,
  },
}

const cards = [
  {
    id: 'schedule',
    to: (id) => `/doctor/${id}/schedule`,
    title: 'Schedule Today',
    description: "View and manage today's appointments",
    metric: (d) => `${d.appointments} Appointments`,
    action: "Click to view today's complete schedule",
    bgImage:
      'https://i.pinimg.com/736x/99/35/73/9935731c34fb0d4c74fde0f0666ceca1.jpg',
    meta: ['Morning OP', 'High Priority'],
  },
  {
    id: 'patients',
    to: (id) => `/doctor/${id}/patients`,
    title: 'My Patients',
    description: 'Access complete patient medical records',
    metric: (d) => `${d.patients} Active Patients`,
    action: 'Click to view all patient records',
    bgImage:
      'https://i.pinimg.com/736x/d7/16/bf/d716bfbcbc0eebda5075a73d98058a0a.jpg',
    meta: ['Long-term Care', 'Follow-ups'],
  },
]

function DoctorDashboard() {
  const { doctorId } = useParams()
  const doctor = doctorData[doctorId] || doctorData.priya

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#ecebf7' }}>
      {/* ================= HEADER ================= */}
     <Box component="header" sx={{ bgcolor: '#fff', borderBottom: '1px solid #e5e7eb' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 2.5, px: { xs: 3, md: 5 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75 }}>
            <Box sx={{ width: 44, height: 44, bgcolor: '#8b79c8', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 22 }}>
              <FaStethoscope />
            </Box>
            <Box>
              <Typography component="h1" sx={{ fontFamily: '"Playfair Display", serif', fontSize: 22, fontWeight: 600, color: '#1a1a1a', m: 0 }}>Physician Portal</Typography>
              <Typography sx={{ fontFamily: '"Georgia", serif', fontSize: '0.9rem', color: '#6b7280', mt: 0.25, m: 0 }}>Patient Management & Clinical Records</Typography>
            </Box>
          </Box>
          <Button component={Link} to="/login" startIcon={<FaSignOutAlt />} variant="contained" sx={{ py: 1, px: 2.25, borderRadius: 2, fontSize: 14, bgcolor: '#7c6fa8', '&:hover': { bgcolor: '#6a5aa0' } }}>Sign Out</Button>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75, py: 1.75, px: { xs: 3, md: 5 }, bgcolor: '#fafafa', borderTop: '1px solid #e5e7eb' }}>
          <Box sx={{ width: 40, height: 40, bgcolor: '#e3e1ed', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '"Playfair Display", serif', fontSize: '0.75rem', fontWeight: 500 }}>{doctor.initials}</Box>
          <Box sx={{ flex: 1 }}>
            <Typography component="h2" sx={{ m: 0, fontFamily: '"Playfair Display", serif', fontSize: '1rem', fontWeight: 500 }}>{doctor.fullName}</Typography>
            <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', flexWrap: 'wrap' }}>
              <Box component="span" sx={{ bgcolor: '#f1eef9', color: '#8771cd', py: 0.5, px: 1.5, borderRadius: '20px', fontSize: '0.8rem' }}>{doctor.specialty}</Box>
              <Typography component="span" sx={{ fontSize: '0.85rem', color: '#6b7280' }}>{doctor.email}</Typography>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box sx={{ px: { xs: 3, md: 6 }, mt: 2 }}>
  <Button
    component={Link}
    to="/login"
    sx={{
      fontSize: '0.9rem',
      color: '#7C6FA8',
      textTransform: 'none',
      px: 0,
      '&:hover': {
        bgcolor: 'transparent',
        textDecoration: 'underline',
      },
    }}
  >
    ← Back to Dashboard
  </Button>
</Box>

      {/* ================= TITLE ================= */}
      <Box sx={{ px: { xs: 3, md: 6 }, pt: 6 }}>
        <Typography
          sx={{
            fontFamily: '"Playfair Display", serif',
            fontSize: '2.2rem',
            fontWeight: 600,
            mb: 1,
          }}
        >
          Choose your journey
        </Typography>
        <Typography sx={{ maxWidth: 640, color: '#6b7280' }}>
          Quickly navigate your daily workflow using the options below.
        </Typography>
      </Box>


      {/* ================= CARDS ================= */}
      <Box sx={{ px: { xs: 3, md: 6 }, py: 5 }}>
        <Grid container spacing={4}>
   {cards.map((card, index) => (
  <Grid item xs={12} md={6} key={card.id}>
   <Fade
  in
  timeout={600}
  style={{
    transitionDelay: `${index * 300}ms`,
    transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)', // MUI standard
  }}
>

      <Box
        component={Link}
        to={card.to(doctorId)}
        sx={{
          textDecoration: 'none',
          bgcolor: '#f2f2fa',
          borderRadius: 6,
          display: 'block',
          p: 4,
          border:'1px solid #7C6FA8',
          boxShadow: '0 20px 45px rgba(0,0,0,0.07)',
         transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease',
transform: 'translateY(16px)',

          '&:hover': {
            transform: 'translateY(6px)',
            boxShadow: '0 30px 60px rgba(0,0,0,0.12)',
          },
        }}
      >
        {/* Title */}
        <Typography
          sx={{
            fontFamily: '"Playfair Display", serif',
            fontSize: '1.4rem',
            fontWeight: 600,
            color: '#111',
          }}
        >
          {card.title}
        </Typography>

        <Typography sx={{ color: '#6b7280', mt: 0.5 }}>
          {card.description}
        </Typography>

        {/* Pills */}
        <Box sx={{ display: 'flex', gap: 1.2, flexWrap: 'wrap', mt: 2 }}>
          <Box sx={pillMain}>{card.metric(doctor)}</Box>
          <Box sx={pillLight}>{doctor.specialty}</Box>
          <Box sx={pillLight}>Hospital OP</Box>
        </Box>

        {/* Image */}
        <Box
          component="img"
          src={card.bgImage}
          alt={card.title}
          sx={{
            width: '100%',
            height: 230,
            objectFit: 'cover',
            borderRadius: 4,
            mt: 3,
          }}
        />

        {/* Icons */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            mt: 3,
            color: '#6b7280',
            fontSize: 14,
          }}
        >
          <Box sx={iconRow}>
            <FaClock /> OP Hours
          </Box>
          <Box sx={iconRow}>
            <FaHospital /> Department
          </Box>
        </Box>

        {/* Meta */}
        <Box sx={{ display: 'flex', gap: 1, mt: 1, flexWrap: 'wrap' }}>
          {card.meta.map((m) => (
            <Typography key={m} sx={{ fontSize: 13, color: '#9ca3af' }}>
              • {m}
            </Typography>
          ))}
        </Box>

        {/* CTA */}
        <Box
          sx={{
            mt: 3,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #eee',
            pt: 2,
            color: '#7C6FA8',
            fontSize: 14,
          }}
        >
          {card.action}
          <FaArrowRight />
        </Box>
      </Box>
    </Fade>
  </Grid>
))}

        </Grid>

        {/* ================= EXTRA CONTENT ================= */}
        <Box
          sx={{
            mt: 6,
            display: 'flex',
            justifyContent: 'center',
            gap: { xs: 3, md: 6 },
            flexWrap: 'wrap',
            color: '#4b5563',
            fontSize: '0.95rem',
          }}
        >
          <Box>👩‍⚕️ <strong>150+</strong> Doctors</Box>
          <Box>📋 <strong>50K+</strong> Records</Box>
          <Box>⭐ <strong>98%</strong> Satisfaction</Box>
        </Box>

        <Typography
          sx={{
            mt: 4,
            textAlign: 'center',
            fontSize: '0.85rem',
            color: '#9ca3af',
          }}
        >
          Tip: Click any card to continue managing your practice.
        </Typography>
      </Box>
    </Box>
  )
}

/* ================= STYLES ================= */
const pillMain = {
  bgcolor: '#7C6FA8',
  color: '#fff',
  px: 2,
  py: 0.6,
  borderRadius: 999,
  fontSize: 13,
}

const pillLight = {
  bgcolor: '#f1f1f4',
  px: 2,
  py: 0.6,
  borderRadius: 999,
  fontSize: 13,
}

const iconRow = {
  display: 'flex',
  alignItems: 'center',
  gap: 0.5,
}

export default DoctorDashboard
