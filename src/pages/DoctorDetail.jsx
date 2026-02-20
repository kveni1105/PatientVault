import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Avatar from '@mui/material/Avatar'
import Collapse from '@mui/material/Collapse'

import {
  FaStar,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaClock,
  FaLanguage,
  FaHospital,
  FaArrowLeft
} from 'react-icons/fa'

const PLAYFAIR = '"Playfair Display", serif'
const INTER = '"Inter", sans-serif'

const doctorDetails = {
  'arjun-kumar': {
    name: 'Dr. Arjun Kumar',
    specialty: 'Cardiology',
    location: 'HeartVault Medical Centre, Chennai',
    email: 'arjun.kumar@heartvault.in',
    phone: '+91 98765 43210',
    rating: 4.8,
    experience: '12+ Years Experience',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d',

    shortBio:
      'Dr. Arjun Kumar is a senior cardiologist with extensive experience in diagnosing and treating heart-related conditions.',

    fullBio:
      'Over the past decade, Dr. Arjun Kumar has treated thousands of patients across Tamil Nadu with a strong focus on preventive cardiology and lifestyle-based care.',

    philosophy:
      'Preventive care and patient awareness are the foundation of long-term heart health.',

    services: [
      { name: 'Cardiology Consultation', price: '₹800' },
      { name: 'ECG & Cardiac Evaluation', price: '₹1,200' },
      { name: 'Preventive Heart Checkup', price: '₹2,500' },
    ],

    schedule: [
      'Monday – Friday : 9:00 AM – 5:00 PM',
      'Saturday : 9:00 AM – 1:00 PM',
      'Sunday : Closed',
    ],

    languages: ['Tamil', 'English'],

    facilities: [
      'ECG & Echo Support',
      '24/7 Emergency Care',
      'Digital Medical Records',
      'Pharmacy & Lab Services',
    ],
  },
}

function DoctorDetail() {
  const { id } = useParams()
  const doctor = doctorDetails[id]
  const [readMore, setReadMore] = useState(false)
  const [showSchedule, setShowSchedule] = useState(false)

  if (!doctor) {
    return <Typography sx={{ p: 5 }}>Doctor not found</Typography>
  }

  return (
    <Box sx={{ bgcolor: '#ecebf7', minHeight: '100vh', py: 6 }}>
      <Box sx={{ maxWidth: 1300, mx: 'auto', px: { xs: 3, md: 6 } }}>
        {/* HEADER */}
        <Paper sx={{ p: 4, mb: 5 ,border:'1px solid #7C6FA8'}}>
          <Grid container spacing={4} alignItems="center">
            <Grid item>
              <Avatar src={doctor.image} sx={{ width: 120, height: 120 }} />
            </Grid>

            <Grid item xs>
              <Typography sx={{ fontFamily: PLAYFAIR, fontSize: '2.2rem', fontWeight: 700 }}>
                {doctor.name}
              </Typography>

              <Typography sx={{ color: '#7C6FA8', fontWeight: 500 }}>
                {doctor.specialty}
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} color="#F4B400" />
                ))}
                <Typography>{doctor.rating}</Typography>
              </Box>

              <Typography sx={{ mt: 1, color: '#555' }}>
                {doctor.experience}
              </Typography>
            </Grid>
          </Grid>
        </Paper>

        <Grid container spacing={5}>

          {/* LEFT COLUMN */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 4, mb: 4, border:'1px solid #7C6FA8'}}>
              <Typography sx={{ fontWeight: 700, mb: 2 }}>
                About the Doctor
              </Typography>

              <Typography sx={{ mb: 2, lineHeight: 1.7 }}>
                {doctor.shortBio}
              </Typography>

              {readMore && (
                <>
                  <Typography sx={{ mb: 2, lineHeight: 1.7 }}>
                    {doctor.fullBio}
                  </Typography>
                  <Typography sx={{ fontStyle: 'italic', color: '#555' }}>
                    “{doctor.philosophy}”
                  </Typography>
                </>
              )}

              <Button
                onClick={() => setReadMore(!readMore)}
                sx={{ mt: 2, color: '#7C6FA8' }}
              >
                {readMore ? 'Read less' : 'Read more'}
              </Button>
            </Paper>

            {/* HOSPITAL IMAGE */}
            <Paper sx={{ p: 0, mb: 4, overflow: 'hidden', borderRadius: 3 ,border:'1px solid #7C6FA8'}}>
              <Box
                component="img"
                src="https://i.pinimg.com/736x/63/91/21/639121eb459ad7671c2324a25ec2ae61.jpg"
                alt="HeartVault Hospital"
                sx={{
                  width: '100%',
                  height: 360,
                  objectFit: 'cover',
                }}
              />
            </Paper>

            <Paper sx={{ p: 4 ,border:'1px solid #7C6FA8'}}>
              <Typography sx={{ fontWeight: 700, mb: 2 }}>
                Services & Fees
              </Typography>

              {doctor.services.map((s) => (
                <Box
                  key={s.name}
                  sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}
                >
                  <Typography>{s.name}</Typography>
                  <Typography sx={{ fontWeight: 600 }}>{s.price}</Typography>
                </Box>
              ))}
            </Paper>
          </Grid>

          {/* RIGHT COLUMN */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 4 ,border:'1px solid #7C6FA8'}}>
              <Typography sx={{ fontWeight: 700, mb: 2 }}>
                Doctor Information
              </Typography>

              <Typography><FaMapMarkerAlt /> {doctor.location}</Typography>
              <Typography><FaEnvelope /> {doctor.email}</Typography>
              <Typography><FaPhoneAlt /> {doctor.phone}</Typography>

              <Divider sx={{ my: 2 }} />

              <Typography sx={{ fontWeight: 600 }}>
                <FaLanguage /> Languages Spoken
              </Typography>
              <Typography>{doctor.languages.join(', ')}</Typography>

              <Divider sx={{ my: 2 }} />

              <Typography sx={{ fontWeight: 600 }}>
                <FaHospital /> Facilities Supported
              </Typography>

              {doctor.facilities.map((f) => (
                <Typography key={f}>✔ {f}</Typography>
              ))}

             

              <Button
                fullWidth
                variant="outlined"
                onClick={() => setShowSchedule(!showSchedule)}
                sx={{
                  mt: 1.5,
                  borderColor: '#7C6FA8',
                  color: '#7C6FA8',
                }}
              >
                {showSchedule ? 'Hide OP Schedule' : 'View OP Schedule'}
              </Button>

              {/* OP SCHEDULE – ONLY ON CLICK */}
              <Collapse in={showSchedule}>
                <Box
                  sx={{
                    mt: 2,
                    p: 2,
                    bgcolor: '#F7F6FB',
                    borderRadius: 2,
                    border: '1px solid #E0E0E0',
                  }}
                >
                  <Typography sx={{ fontWeight: 600, mb: 1 }}>
                    <FaClock /> OP Timings
                  </Typography>

                  {doctor.schedule.map((s) => (
                    <Typography key={s} sx={{ fontSize: 14, mb: 0.5 }}>
                      • {s}
                    </Typography>
                  ))}
                </Box>
              </Collapse>

              <Button
                component={Link}
                to="/"
                fullWidth
                sx={{ mt: 2, color: '#7C6FA8' }}
              >
                ← Back to Home
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Box>
  )
}

export default DoctorDetail
