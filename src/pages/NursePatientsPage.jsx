import { Link } from 'react-router-dom'
import { IoHeartOutline } from 'react-icons/io5'
import { FaHeartbeat, FaSignOutAlt, FaCalendarAlt, FaArrowLeft } from 'react-icons/fa'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { useState } from 'react'
import Grid from '@mui/material/Grid'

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

function NursePatientsPage() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor:'#ecebf7' }}>
      <Box component="header" sx={{ bgcolor: '#fff', borderBottom: '1px solid #e5e7eb' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 2.5, px: { xs: 3, md: 5 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75 }}>
            <Box sx={{ width: 44, height: 44, bgcolor: '#8b79c8', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 22 }}>
              <IoHeartOutline />
            </Box>
            <Box>
              <Typography component="h1" sx={{ fontFamily: '"Playfair Display", serif', fontSize: 22, fontWeight: 600, color: '#1a1a1a', m: 0 }}>Nurse Portal</Typography>
              <Typography sx={{ fontFamily: '"Georgia", serif', fontSize: '0.9rem', color: '#6b7280', mt: 0.25, m: 0 }}>Lab Result & Patient Observations</Typography>
            </Box>
          </Box>
          <Button component={Link} to="/login" startIcon={<FaSignOutAlt />} variant="contained" sx={{ py: 1, px: 2.25, borderRadius: 2, fontSize: 14, bgcolor: '#7c6fa8', '&:hover': { bgcolor: '#6a5aa0' } }}>Sign Out</Button>
        </Box>
      </Box>

      <Box sx={{ p: { xs: 3, md: 5 }, maxWidth: 1400, mx: 'auto' }}>
        <Button component={Link} to="/login" startIcon={<FaArrowLeft />} sx={{ mb: 2, color: '#7c6fa8', fontSize: '0.95rem', fontWeight: 500, textTransform: 'none', '&:hover': { bgcolor: 'transparent', color: '#6a5aa0' } }}>Back to Dashboard</Button>
        <Typography component="h2" sx={{ fontFamily: '"Playfair Display", serif', fontSize: '2.25rem', fontWeight: 600, color: '#1a1a1a', mb: 4 }}>Select Patient to Enter Lab Results</Typography>

        <div className="nurse-patients-content">
      

        <h2 className="welcome-title">Select Patient to Enter Lab Results</h2>

        <div className="patients-grid">
          {patients.map((patient) => (
            <Link
              key={patient.id}
              to={`/nurse/patient/${patient.id}/lab-entry`}
              className="patient-card"
            >
              <div className="patient-image-wrapperr">
                <img src={patient.image} alt={patient.name} className="patient-imagee" />
               <span className="patient-status-badge">{patient.status}</span>  
                  <div className="patient-image-overlay">
                    <h3 className="patient-name-overlay">{patient.name}</h3>
                    <p className="patient-mrn-overlay">{patient.mrn}</p>
                  </div></div>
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
                                    Click to Enter Records<span>→</span>
                                 </a>
                               </div>
            </Link>
          ))}
        </div>
      </div>
      </Box>
    </Box>
  )
}

export default NursePatientsPage
