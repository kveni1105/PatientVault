import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { IoHeartOutline } from 'react-icons/io5'
import { FaHeart, FaSignOutAlt, FaSun, FaArrowLeft } from 'react-icons/fa'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Grid from '@mui/material/Grid'

// Trend Chart Component
const TrendChart = ({ title, target, data, color = '#FFA500' }) => {
  if (!data || data.length === 0) {
    return (
      <Paper sx={{ bgcolor: '#fff', borderRadius: 3, p: '28px 32px', boxShadow: '0 24px 56px rgba(0,0,0,0.18)' }}>
        <Typography component="h4" sx={{ fontFamily: "'Inter', sans-serif", fontSize: '1.1em', fontWeight: 600, color: '#333', m: 0, mb: 0.5 }}>{title}</Typography>
        <Typography sx={{ fontFamily: "'Playfair Display', serif", fontSize: '0.9em', fontWeight: 400, color: '#5b4bb7', m: 0, mb: 2.5 }}>{target}</Typography>
        <Box sx={{ textAlign: 'center', py: 5, px: 2.5, color: '#5b4bb7', fontFamily: "'Inter', sans-serif", fontSize: '0.9em', fontWeight: 400 }}>No data available</Box>
      </Paper>
    )
  }

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const dates = data.map(d => {
    const date = new Date(d.date)
    return months[date.getMonth()].substring(0, 3)
  })
  
  const values = data.map(d => d.value)
  const minValue = Math.floor(Math.min(...values) * 0.9)
  const maxValue = Math.ceil(Math.max(...values) * 1.1)
  const range = maxValue - minValue || 1

  // Create Y-axis labels
  const yLabels = []
  const steps = 4
  for (let i = 0; i <= steps; i++) {
    yLabels.push(minValue + (range * (i / steps)))
  }

  const points = data.map((d, i) => {
    const x = 50 + (i / (data.length - 1)) * 300
    const y = 160 - ((d.value - minValue) / range) * 120
    return `${x},${y}`
  }).join(' ')

  return (
    <Paper sx={{ bgcolor: '#fff', borderRadius: 3, p: '28px 32px', boxShadow: '0 24px 56px rgba(0,0,0,0.18)' }}>
      <Typography component="h4" sx={{ fontFamily: "'Inter', sans-serif", fontSize: '1.1em', fontWeight: 600, color: '#333', m: 0, mb: 0.5 }}>{title}</Typography>
      <Typography sx={{ fontFamily: "'Playfair Display', serif", fontSize: '0.9em', fontWeight: 400, color: '#5b4bb7', m: 0, mb: 2.5 }}>{target}</Typography>
      <Box sx={{ width: '100%', height: 200, mt: 2.5 }}><Box
  component="svg"
  viewBox="0 0 400 200"
  preserveAspectRatio="xMidYMid meet"
  style={{
    width: "100%",
    height: "180px",
    display: "block",
    margin: "0 auto",
  }}
>

          <g transform="translate(50, 20)">
            {/* Grid lines and Y-axis labels */}
            {yLabels.map((value, i) => {
              const y = 160 - ((value - minValue) / range) * 120
              return (
                <g key={i}>
                  <line x1="0" y1={y} x2="300" y2={y} stroke="#E0E0E0" strokeWidth="1" />
                  <text x="-10" y={y + 4} textAnchor="end" fontSize="12" fill="#6C757D" fontFamily="'Inter', 'Roboto', 'Open Sans', 'Segoe UI', system-ui, -apple-system, sans-serif" fontWeight="400">
                    {value.toFixed(value % 1 !== 0 ? 2 : 0)}
                  </text>
                </g>
              )
            })}
            {/* X-axis labels and grid lines */}
            {dates.map((date, i) => {
              const x = (i / (dates.length - 1)) * 300
              return (
                <g key={i}>
                  <line x1={x} y1="0" x2={x} y2="160" stroke="#E0E0E0" strokeWidth="1" />
                  <text x={x} y="180" textAnchor="middle" fontSize="12" fill="#6C757D" fontFamily="'Inter', 'Roboto', 'Open Sans', 'Segoe UI', system-ui, -apple-system, sans-serif" fontWeight="400">
                    {date}
                  </text>
                </g>
              )
            })}
            {/* Line */}
            <polyline
              points={points}
              fill="none"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Data points */}
            {data.map((d, i) => {
              const x = 50 + (i / (data.length - 1)) * 300
              const y = 160 - ((d.value - minValue) / range) * 120
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r="4" fill={color} stroke={color === '#FFA500' ? '#FF8C00' : '#B22222'} strokeWidth="1" />
                </g>
              )
            })}
          </g>
        </Box>
      </Box>
    </Paper>
  )
}

function PatientLabResults() {
  const [patientData, setPatientData] = useState(null)
  const [labResults, setLabResults] = useState([])

  useEffect(() => {
    const storedPatient = localStorage.getItem('currentPatient')
    if (storedPatient) {
      const patient = JSON.parse(storedPatient)
      setPatientData(patient)
      
      // Get lab results
      const results = JSON.parse(localStorage.getItem(`patient_${patient.id}_lab_results`) || '[]')
      // Sort by date (newest first)
      results.sort((a, b) => new Date(b.date) - new Date(a.date))
      setLabResults(results)
    }
  }, [])

  if (!patientData) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#ecebf7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography sx={{ color: '#6C757D', fontFamily: "'Inter', sans-serif", fontSize: '1em', fontWeight: 400 }}>Loading patient data...</Typography>
      </Box>
    )
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
  }

  // OLD AVATAR IMAGES
const malePhoto =
  "https://i.pinimg.com/1200x/54/0b/e1/540be130e4972700591831e1a7737b4a.jpg";

const femalePhoto =
  "https://i.pinimg.com/736x/47/d0/39/47d03980cdfaa72a4fbaeed0351db3bd.jpg";

const patientPhoto =
  patientData?.gender?.toLowerCase() === "male"
    ? malePhoto
    : femalePhoto;


  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#ecebf7" }}>
      {/* ================= HEADER ================= */}
      <Box
        component="header"
        sx={{
          bgcolor: "#fff",
          borderBottom: "1px solid #eee",
        }}
      >
        {/* Navbar */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: 4,
            py: 1.5,
          }}
        >
          {/* Logo */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                bgcolor: "#7C6FA8",
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: 22,
              }}
            >
              <IoHeartOutline />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize: "1.4rem",
                  fontWeight: 700,
                }}
              >
                HealthCare
              </Typography>
              <Typography sx={{ fontSize: "0.9rem", color: "#666" }}>
                Excellence in Medical Care
              </Typography>
            </Box>
          </Box>

          {/* Sign Out */}
          <Button
            component={Link}
            to="/login"
            startIcon={<FaSignOutAlt />}
            sx={{
              bgcolor: "#7C6FA8",
              color: "#fff",
              borderRadius: 3,
              px: 3,
              textTransform: "none",
              "&:hover": { bgcolor: "#6A5CA0" },
            }}
          >
            Sign out
          </Button>
        </Box>
      </Box>
      {/* ================= PATIENT CARD ================= */}
      <Box
        sx={{
          maxWidth: 1100,
          mx: "auto",
          mt: 3,
          p: 3,
          bgcolor: "#fff",
          borderRadius: 4,
          border:'1px solid #7C6FA8',
          boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
          display: "flex",
          alignItems: "center",
          gap: 3,
        }}
      >
        {/* Avatar */}
        <Box
          component="img"
          src={patientPhoto}
          alt="patient"
          sx={{
            width: 75,
            height: 75,
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />

        {/* Patient Details */}
        <Box sx={{ flex: 1 }}>
          <Typography sx={{ fontWeight: 700, fontSize: "1.3rem" }}>
            {patientData.name}
          </Typography>

          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 1 }}>
            {[
              patientData.mrn,
              `${patientData.age} years`,
              patientData.gender,
              `DOB: ${patientData.dob}`,
            ].map((item, i) => (
              <Box
                key={i}
                sx={{
                  fontFamily: "Playfair Display, serif",
                  fontSize: "0.9rem",
                  color: "#333",
                  fontWeight: 500,
                  bgcolor: "#f0f0f0",
                  px: 1.25,
                  py: 0.5,
                  borderRadius: 2,
                }}
              >
                {item}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>


<Box sx={{ maxWidth: 1100, mx: "auto", mt: 5 }}>

     <Button
          component={Link}
          to="/patient/medical-history"
          startIcon={<FaArrowLeft />}
          sx={{ textTransform: "none", color: "#7C6FA8", mb: 3 }}
        >
          Back to Medical History
        </Button>

        <Typography component="h2" sx={{ fontFamily: '"Playfair Display", serif', fontSize: '2rem', fontWeight: 600, color: '#333', m: 0, mb: 4 }}>Trend Analysis</Typography>
        <Box sx={{ mb: 5 ,gap:5}}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>

              <TrendChart
                title="Fasting Glucose"
                target="Target: 70-100 mg/dL"
                data={[
                  { date: '2024-06-01', value: 145 },
                  { date: '2024-08-01', value: 138 },
                  { date: '2024-10-01', value: 132 },
                  { date: '2024-12-01', value: 128 },
                ]}
                color="#FFA500"
              />
            </Grid>
           <Grid item xs={12} md={6}>

              <TrendChart
                title="HbA1c"
                target="Target: <7.0%"
                data={[
                  { date: '2024-06-01', value: 8.25 },
                  { date: '2024-08-01', value: 7.9 },
                  { date: '2024-10-01', value: 7.5 },
                  { date: '2024-12-01', value: 7.2 },
                ]}
                color="#DC3545"
              />
            </Grid>
          </Grid>
        </Box>
        <Box sx={{ mt: 5 }}>
          <Typography component="h3" sx={{ fontFamily: "'Inter', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: '#333', m: 0, mb: 1 }}>Laboratory Results</Typography>
          <Typography sx={{ fontFamily: "'Inter', sans-serif", fontSize: '0.95rem', fontWeight: 400, color: '#555', m: 0, mb: 4 }}>Diagnostic tests, blood work, and imaging reports</Typography>

          {labResults.length === 0 ? (
            <Paper sx={{ textAlign: 'center', py: 7.5, px: 2.5, color: '#6C757D', fontFamily: "'Inter', sans-serif", fontSize: '0.9em', fontWeight: 400, bgcolor: '#fff', borderRadius: 3, boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>No laboratory results available yet</Paper>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {labResults.map((result, idx) => (
                <Paper key={idx} sx={{ bgcolor: '#fff', borderRadius: 3,border:'1px solid #7C6FA8', p: 3, boxShadow: '0 2px 8px rgba(128,38,185,0.3)', transition: 'transform 0.2s ease, box-shadow 0.2s ease', '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 4px 12px rgba(124,111,168,0.15)' } }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box>
                      <Typography component="h4" sx={{ fontFamily: "'Inter', sans-serif", fontSize: '0.9em', fontWeight: 500, color: '#1f2937', m: 0, mb: 0.5 }}>{result.panelName || 'Lab Panel'}</Typography>
                      <Typography sx={{ fontFamily: "'Inter', sans-serif", fontSize: '0.9em', fontWeight: 500, color: '#1f2937' }}>{formatDate(result.date)}</Typography>
                    </Box>
                    <Box component="span" sx={{ py: 0.75, px: 1.875, bgcolor: '#47efbd', color: '#232925', borderRadius: 5, fontFamily: "'Inter', sans-serif", fontSize: '0.85rem', fontWeight: 600 }}>Final</Box>
                  </Box>
                  {result.tests && result.tests.length > 0 && (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mt: 2 }}>
                      {result.tests.map((test, testIdx) => (
                        <Box key={testIdx} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1.5, px: 1.5, bgcolor: '#F8F8F8', borderRadius: 2 }}>
                          <Typography sx={{ fontFamily: "'Inter', sans-serif", fontSize: '0.9em', fontWeight: 500, color: '#1f2937' }}>{test.name}</Typography>
                          <Typography sx={{ fontFamily: "'Inter', sans-serif", fontSize: '0.85em', fontWeight: 400, color: '#6C757D' }}>
                            Result: {test.value ? `${test.value} ${test.unit || ''}`.trim() : 'Normal'}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  )}
                </Paper>
              ))}
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  )
}
export default PatientLabResults