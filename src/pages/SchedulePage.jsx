import { Link, useParams } from 'react-router-dom'
import {
  FaStethoscope,
  FaCalendarAlt,
  FaSignOutAlt,
  FaCheckCircle,
  FaClock,
  FaCheck,
  FaUser,
  FaMapMarkerAlt,
} from 'react-icons/fa'

import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Grid from '@mui/material/Grid'
import Avatar from '@mui/material/Avatar'

/* ================= DATA ================= */

const doctorData = {
  priya: {
    fullName: 'Dr. Priya Sharma',
    email: 'doctorpriya@gmail.com',
    initials: 'PS',
  },
}

const appointments = [
  {
    id: 1,
    time: '09:00 AM',
    duration: '30 min',
    patientName: 'John Anderson',
    avatar: 'https://i.pinimg.com/1200x/54/0b/e1/540be130e4972700591831e1a7737b4a.jpg',
    type: 'Follow-up',
    room: 'Room 302',
    status: 'Confirmed',
  },
  {
    id: 2,
    time: '10:00 AM',
    duration: '45 min',
    patientName: 'Emily Martinez',
    avatar: 'https://i.pinimg.com/736x/47/d0/39/47d03980cdfaa72a4fbaeed0351db3bd.jpg',
    type: 'Consultation',
    room: 'Room 305',
    status: 'Confirmed',
  },
  {
    id: 3,
    time: '11:30 AM',
    duration: '30 min',
    patientName: 'Robert Johnson',
    avatar: 'https://i.pinimg.com/1200x/54/0b/e1/540be130e4972700591831e1a7737b4a.jpg',
    type: 'Check-up',
    room: 'Room 301',
    status: 'Pending',
  },
]

const stats = [
  { label: 'Total', value: 5, icon: <FaCalendarAlt />, color: '#7C6FA8' },
  { label: 'Confirmed', value: 4, icon: <FaCheckCircle />, color: '#52c41a' },
  { label: 'Pending', value: 1, icon: <FaClock />, color: '#faad14' },
  { label: 'Completed', value: 0, icon: <FaCheck />, color: '#1890ff' },
]

/* ================= COMPONENT ================= */

function SchedulePage() {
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

      {/* ================= CONTENT ================= */}
      <Box sx={{ maxWidth: 1300, mx: 'auto', px: 5, py: 5 }}>
        <Button
    component={Link}
    to={`/doctor/${doctorId}/dashboard`}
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

        <Grid container spacing={4} >
          {/* LEFT SIDE */}
          <Grid item xs={12} md={4} >
            {/* Calendar */}
            <Paper sx={{calendarCard,
               bgcolor: 'rgba(124, 111, 168, 0.08)',
    backgroundImage:
      'linear-gradient(135deg, #d8d0f3, #e2e4e8 )'
            }} >
              <Typography sx={calendarTitle}>February 2026</Typography>
              <Grid container spacing={1} textAlign="center">
                {['Mo','Tu','We','Th','Fr','Sa','Su'].map(d=>(
                  <Grid item xs={1.7} key={d}>
                    <Typography fontSize={12} color="#6b7280">{d}</Typography>
                  </Grid>
                ))}
                {[...Array(28)].map((_,i)=>(
                  <Grid item xs={1.7} key={i}>
                    <Box sx={i===9?activeDate:dateCell}>{i+1}</Box>
                  </Grid>
                ))}
              </Grid>
            </Paper>

            {/* Notes */}
            <Paper sx={{notesCard,border:'1px solid #7C6FA8',mt:5,p:3}} >
              <Typography fontWeight={600} mb={1}>Schedule Notes</Typography>
              <Typography fontSize={13} color="#6b7280">
                • Peak OP hours 10–12<br/>
                • Follow-ups are quicker<br/>
                • Keep buffer after 11:30
              </Typography>
            </Paper>
          </Grid>

          {/* RIGHT SIDE */}
          <Grid item xs={12} md={8}>
            {/* Stats */}
            <Grid container spacing={3} mb={4}>
              {stats.map(s=>(
                <Grid item xs={6} md={3} key={s.label} >
                  <Paper sx={statCard}  >
                    <Box sx={{...statIcon,bgcolor:s.color}}>{s.icon}</Box>
                    <Typography fontSize={22} fontWeight={700}>{s.value}</Typography>
                    <Typography fontSize={13} color="#6b7280">{s.label}</Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>

            {/* Glance */}
            <Grid container spacing={3} mb={4} >
              {['OP Hours: 9–1','Next: 10:00 AM','Workload: ~3.5 hrs'].map(t=>(
                <Grid item xs={12} md={4} key={t} >
                  <Paper sx={{miniCard,border:'1px solid #7C6FA8',p:2}}>
                    <Typography fontSize={13} color="#6b7280">{t.split(':')[0]}</Typography>
                    <Typography fontWeight={700}>{t.split(':')[1]}</Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>

            {/* Appointments */}
            <Typography sx={sectionTitle}>Today’s Appointments</Typography>

            {appointments.map(a=>(
              <Paper key={a.id} sx={appointmentRow}>
                <Box sx={timeDot}/>
                <Typography sx={{minWidth:90,color:'#7C6FA8'}}>{a.time}</Typography>

                <Avatar src={a.avatar} sx={{width:56,height:56}} />

                <Box sx={{flex:1}}>
                  <Typography fontWeight={600}>{a.patientName}</Typography>
                  <Typography fontSize={13} color="#6b7280">
                    <FaUser/> {a.type} • <FaMapMarkerAlt/> {a.room}
                  </Typography>
                </Box>

                <Box sx={{
                  px:2,py:0.5,borderRadius:2,fontSize:12,
                  bgcolor:a.status==='Confirmed'?'#e6f7e6':'#fff7e6',
                  color:a.status==='Confirmed'?'#52c41a':'#faad14'
                }}>
                  {a.status}
                </Box>
              </Paper>
            ))}
          </Grid>
        </Grid>
      </Box>
    </Box>
  )
}

/* ================= STYLES ================= */

const headerRow={px:5,py:2.5,display:'flex',justifyContent:'space-between'}
const logoBox={width:44,height:44,bgcolor:'#7C6FA8',borderRadius:2,color:'#fff',display:'flex',alignItems:'center',justifyContent:'center'}
const headerTitle={fontSize:20,fontWeight:600,fontFamily:'"Playfair Display", serif'}
const headerSub={fontSize:13,color:'#6b7280'}
const signOutBtn={bgcolor:'#7C6FA8',color:'#fff','&:hover':{bgcolor:'#6a5aa0'}}

const calendarCard={p:3,borderRadius:5,boxShadow:'0 20px 40px rgba(0,0,0,0.08)'}
const calendarTitle={textAlign:'center',mb:2,fontWeight:600,color:'#7C6FA8'}
const dateCell={width:32,height:32,display:'flex',alignItems:'center',justifyContent:'center'}
const activeDate={...dateCell,bgcolor:'#7C6FA8',color:'#fff',borderRadius:'50%'}

const notesCard={mt:4,p:3,borderRadius:4,boxShadow:'0 18px 40px rgba(0,0,0,0.08)'}
const statCard={p:3,borderRadius:4,textAlign:'center',boxShadow:'0 15px 35px rgba(0,0,0,0.08)'}
const statIcon={width:48,height:48,borderRadius:'50%',color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',mx:'auto',mb:1}

const miniCard={p:2.5,borderRadius:3,boxShadow:'0 10px 25px rgba(0,0,0,0.06)'}
const sectionTitle={fontSize:'1.3rem',fontWeight:600,mb:3,fontFamily:'"Playfair Display", serif'}

const appointmentRow={
  p:2.5,mb:2,borderRadius:3,display:'flex',alignItems:'center',
  gap:2,boxShadow:'0 6px 18px rgba(0,0,0,0.06)',position:'relative'
}
const timeDot={width:10,height:10,bgcolor:'#7C6FA8',borderRadius:'50%'}

export default SchedulePage
