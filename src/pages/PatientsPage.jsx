import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FaStethoscope, FaSignOutAlt, FaSearch, FaHeartbeat, FaCalendarAlt, FaArrowLeft } from 'react-icons/fa'
import './PatientsPage.scss'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import InputAdornment from '@mui/material/InputAdornment'
import Paper from '@mui/material/Paper'
import Grid from '@mui/material/Grid'

const doctorData = {
  priya: {
    name: 'Dr. Priya',
    fullName: 'Dr. Priya Sharma',
    email: 'doctorpriya@gmail.com',
    specialty: 'Internal Medicine',
    initials: 'PS',
  },
  dharathi: {
    name: 'Dr. Dharathi',
    fullName: 'Dr. Dharathi Kumar',
    email: 'dharathi@gmail.com',
    specialty: 'Internal Medicine',
    initials: 'DK',
  },
}

const patients = [
  {
    id: 1,
    name: 'John Anderson',
    mrn: 'MRN-789456',
    initials: 'JA',
    age: 45,
    gender: 'Male',
    dob: '03/15/1979',
    lastVisit: 'Jan 15, 2024',
    diagnosis: 'Type 2 Diabetes',
    status: 'Active',
    image: 'https://i.pinimg.com/1200x/54/0b/e1/540be130e4972700591831e1a7737b4a.jpg',
  },
  {
    id: 2,
    name: 'Emily Martinez',
    mrn: 'MRN-456123',
    initials: 'EM',
    age: 32,
    gender: 'Female',
    dob: '07/22/1992',
    lastVisit: 'Jan 10, 2024',
    diagnosis: 'Hypertension',
    status: 'Active',
    image: 'https://i.pinimg.com/736x/47/d0/39/47d03980cdfaa72a4fbaeed0351db3bd.jpg',
  },
  {
    id: 3,
    name: 'Robert Johnson',
    mrn: 'MRN-321654',
    initials: 'RJ',
    age: 58,
    gender: 'Male',
    dob: '11/08/1966',
    lastVisit: 'Dec 28, 2023',
    diagnosis: 'Coronary Artery Disease',
    status: 'Active',
    image: 'https://i.pinimg.com/1200x/54/0b/e1/540be130e4972700591831e1a7737b4a.jpg',
  },
  {
    id: 4,
    name: 'Sarah Williams',
    mrn: 'MRN-654321',
    initials: 'SW',
    age: 29,
    gender: 'Female',
    dob: '05/12/1995',
    lastVisit: 'Jan 20, 2024',
    diagnosis: 'Asthma',
    status: 'Active',
    image: 'https://i.pinimg.com/736x/47/d0/39/47d03980cdfaa72a4fbaeed0351db3bd.jpg',
  },
  {
    id: 5,
    name: 'David Lee',
    mrn: 'MRN-123789',
    initials: 'DL',
    age: 51,
    gender: 'Male',
    dob: '09/25/1973',
    lastVisit: 'Jan 12, 2024',
    diagnosis: 'High Cholesterol',
    status: 'Active',
    image: 'https://i.pinimg.com/1200x/54/0b/e1/540be130e4972700591831e1a7737b4a.jpg',
  },
  {
    id: 6,
    name: 'Lisa Chen',
    mrn: 'MRN-987654',
    initials: 'LC',
    age: 38,
    gender: 'Female',
    dob: '12/03/1986',
    lastVisit: 'Jan 19, 2024',
    diagnosis: 'Migraine',
    status: 'Active',
    image: 'https://i.pinimg.com/736x/47/d0/39/47d03980cdfaa72a4fbaeed0351db3bd.jpg',
  },
]

function PatientsPage() {
  const { doctorId } = useParams()
  const doctor = doctorData[doctorId] || doctorData.priya
  const [searchQuery, setSearchQuery] = useState('')

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.mrn.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.diagnosis.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const stats = {
    total: patients.length,
    active: patients.filter(p => p.status === 'Active').length,
    visitsThisMonth: 24,
    scheduledToday: 5,
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#ecebf7', fontFamily: "'Inter', sans-serif" }}>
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

      <Button component={Link} to={`/doctor/${doctorId}/dashboard`} startIcon={<FaArrowLeft />} sx={{ m: '16px 40px 0', display: 'inline-flex', alignItems: 'center', gap: 1, color: '#7c6fa8', fontSize: '0.95rem', fontWeight: 500, textTransform: 'none', '&:hover': { bgcolor: 'transparent', color: '#6a5aa0' } }}>Back to Dashboard</Button>

      <Box sx={{ display: 'flex', gap: 5, p: 5, maxWidth: 1600, mx: 'auto', flexDirection: { xs: 'column', md: 'row' } }}>
        <Box sx={{ flex: 1 }}>
          <Typography component="h2" sx={{ fontFamily: '"Playfair Display", serif', fontSize: '2.25rem', fontWeight: 600, color: '#1a1a1a', mb: 0.75 }}>My Patients</Typography>
          <Typography sx={{ fontSize: '1rem', color: '#6b7280', mb: 3 }}>Click on any patient card to view their complete medical records</Typography>

          <div className="search-container">
            <FaSearch className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search by name, MRN, or diagnosis..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="stats-grid">
            <div className="stat-card blue">
              <div className="stat-icon">
                <FaHeartbeat />
              </div>
              <div className="stat-number">{stats.total}</div>
              <div className="stat-label">Total Patients</div>
            </div>
            <div className="stat-card green">
              <div className="stat-icon">
                <FaHeartbeat />
              </div>
              <div className="stat-number">{stats.active}</div>
              <div className="stat-label">Active</div>
            </div>
            <div className="stat-card purple">
              <div className="stat-icon">
                <FaCalendarAlt />
              </div>
              <div className="stat-number">{stats.visitsThisMonth}</div>
              <div className="stat-label">Visits This Month</div>
            </div>
            <div className="stat-card orange">
              <div className="stat-icon">
                <FaCalendarAlt />
              </div>
              <div className="stat-number">{stats.scheduledToday}</div>
              <div className="stat-label">Scheduled Today</div>
            </div>
          </div>

          <div className="patients-grid">
            {filteredPatients.map((patient) => (
              <Link
                key={patient.id}
                to={`/doctor/${doctorId}/patient/${patient.id}`}
                className="patient-card"
              >
                <div className="patient-image-wrapperr">
                  <img src={patient.image} alt={patient.name} className="patient-imagee" />
                  <span className="patient-status-badge">{patient.status}</span>
                  <div className="patient-image-overlay">
                    <h3 className="patient-name-overlay">{patient.name}</h3>
                    <p className="patient-mrn-overlay">{patient.mrn}</p>
                  </div>
                </div>
                <div className="patient-card-content">
                  <div className="patient-details">
                    <div className="patient-detail-row">
                      <span className="detail-label">Age & Gender</span>
                      <span className="detail-value">{patient.age} yrs, {patient.gender}</span>
                    </div>
                    <div className="patient-detail-row row1">
                      <span className="detail-label">Date of Birth</span>
                      <span className="detail-value">{patient.dob}</span>
                    </div>
                    <div className="patient-detail-row row2">
                      <span className="detail-label">Last Visit</span>
                      <span className="detail-value">
                        <FaCalendarAlt className="inline-icon" /> {patient.lastVisit}
                      </span>
                    </div>
                    <div className="patient-detail-row row3">
                      <span className="detail-label">Diagnosis</span>
                      <span className="detail-value diagnosis-value">
                        <FaHeartbeat className="inline-icon" /> <span style={{ color: '#8A6B9D' }}>{patient.diagnosis}</span>
                      </span>
                    </div>
                  </div>
                  <a className="service-ctaa" href="#hero">
                     Click to View Complete Records<span>→</span>
                  </a>
                </div>
              </Link>
            ))}
          </div>
          </Box>
      </Box>
    </Box>
  )
}

export default PatientsPage
