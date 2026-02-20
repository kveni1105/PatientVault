import { Link, useParams } from 'react-router-dom'
import {
  FaStethoscope,
  FaSignOutAlt,
  FaFileMedical,
  FaHistory,
  FaFlask,
  FaArrowLeft,
} from 'react-icons/fa'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Grid from '@mui/material/Grid'
import Avatar from '@mui/material/Avatar'
import Divider from '@mui/material/Divider'
import { getDoctor, getPatient } from './PatientDetailData'

function PatientDetailPage() {
  const { doctorId, patientId } = useParams()
  const doctor = getDoctor(doctorId)
  const patient = getPatient(patientId)
zz
  const recordCards = [
    {
      to: 'clinical-notes',
      icon: FaFileMedical,
      title: 'Clinical Notes',
      desc: 'SOAP documentation, diagnoses, prescriptions, and visit details.',
      btn: 'Open clinical documentation workspace',
      bgImage:
        'https://i.pinimg.com/736x/89/2d/5a/892d5a25b8cb420d881fb849a6b3979e.jpg',
    },
    {
      to: 'history',
      icon: FaHistory,
      title: 'History & Timeline',
      desc:
        'View a chronological timeline of visits, labs, immunizations, and procedures.',
      btn: 'Review complete medical history',
      bgImage:
        'https://i.pinimg.com/736x/21/49/83/214983493c53db8146aa2f12d9641360.jpg',
    },
    {
      to: 'lab-results',
      icon: FaFlask,
      title: 'Lab Results',
      desc: 'Review structured lab panels, trends, and clinical summaries.',
      btn: 'Open laboratory and diagnostic results',
      bgImage:
        'https://i.pinimg.com/1200x/5e/a7/bb/5ea7bb8c022ba12fdde884e8161bc286.jpg',
    },
  ]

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

      {/* ================= CONTENT ================= */}
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: 4, py: 5 }}>
            <Button
    component={Link}
   to={`/doctor/${doctorId}/patients`}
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
    ← Back to Patient List
  </Button>

        {/* ================= SUMMARY ================= */}
        <Paper sx={{ p: 4, borderRadius: 3, mb: 5,border:'1px solid #7C6FA8' }}>
          <Typography fontSize={13} fontWeight={700} color="#6b7280" mb={3}>
            SUMMARY
          </Typography>

          <Grid container spacing={4}>
            <Grid item xs={12} md={3}>
              <Avatar
                src={'https://i.pinimg.com/736x/a0/b6/e8/a0b6e8af00e29e0f6b236178745402fa.jpg'}
                
                sx={{ width: 200, height: 250, borderRadius: 2 }}
              />
            </Grid>

            <Grid item xs={12} md={9}>
              <Grid container spacing={3}>
                <Detail label="Name" value={patient.name} />
                <Detail label="MRN" value={patient.mrn} />
                <Detail label="Age / Gender" value={`${patient.age} / ${patient.gender}`} />
                <Detail label="DOB" value={patient.dob} />
                <Detail label="Last Visit" value={patient.lastVisit} />
                <Detail label="Diagnosis" value={patient.diagnosis} />

                <Grid item xs={12}>
                  <Divider sx={{ my: 2 }} />
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Typography fontSize={14} color="#6b7280">
                      Status:
                    </Typography>
                    <Box
                      sx={{
                        px: 2,
                        py: 0.5,
                        borderRadius: 999,
                        bgcolor:
                          patient.status === 'Active'
                            ? '#e6f7ed'
                            : '#fdecea',
                        color:
                          patient.status === 'Active'
                            ? '#2e7d32'
                            : '#c62828',
                        fontWeight: 600,
                        fontSize: 13,
                      }}
                    >
                      {patient.status}
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Paper>

        {/* ================= RECORD CARDS ================= */}
        <Grid container spacing={4}>
          {recordCards.map((card) => {
            const Icon = card.icon
            return (
              <Grid item xs={12} md={4} key={card.to}>
                <Button
                  component={Link}
                  to={`/doctor/${doctorId}/patient/${patientId}/${card.to}`}
                  sx={{
                    p: 0,
                    height: 420,
                    width: '100%',
                    borderRadius: 3,
                    overflow: 'hidden',
                    textTransform: 'none',
                    position: 'relative',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                    '&:hover img': { transform: 'scale(1.05)' },
                  }}
                >
                  <Box
                    component="img"
                    src={card.bgImage}
                    alt={card.title}
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform .6s ease',
                    }}
                  />

                  <Box
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0.2))',
                      p: 3,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end',
                    }}
                  >
                    <Box
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: '50%',
                        bgcolor: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#7C6FA8',
                        mb: 2,
                      }}
                    >
                      <Icon />
                    </Box>

                    <Typography color="#fff" fontSize={20} fontWeight={700}>
                      {card.title}
                    </Typography>
                    <Typography color="rgba(255,255,255,0.85)" fontSize={13} mb={2}>
                      {card.desc}
                    </Typography>

                    <Box
                      sx={{
                        bgcolor: '#fff',
                        px: 2.5,
                        py: 1,
                        borderRadius: 999,
                        fontSize: 12,
                        fontWeight: 600,
                        width: 'fit-content',
                      }}
                    >
                      {card.btn}
                    </Box>
                  </Box>
                </Button>
              </Grid>
            )
          })}
        </Grid>
      </Box>
    </Box>
  )
}

/* ================= HELPERS ================= */
function Detail({ label, value }) {
  return (
    <Grid item xs={12} sm={6}>
      <Typography fontSize={13} color="#6b7280">
        {label}
      </Typography>
      <Typography fontSize={15} fontWeight={600}>
        {value}
      </Typography>
    </Grid>
  )
}

export default PatientDetailPage
