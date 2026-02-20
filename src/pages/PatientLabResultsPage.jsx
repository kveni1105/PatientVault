import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  FaStethoscope,
  FaSignOutAlt,
  FaSun,
  FaArrowLeft,
  FaUpload,
  FaDownload,
} from 'react-icons/fa'
import { getDoctor, getPatient } from './PatientDetailData'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Grid from '@mui/material/Grid'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Chip from '@mui/material/Chip'
import Avatar from '@mui/material/Avatar'
import Divider from '@mui/material/Divider'

// Reuse simple and multi line charts from the original detail page
const SimpleLineChart = ({ data, yAxisLabel }) => {
  if (!data || data.length === 0) {
    return <Box sx={{ p: 2, textAlign: 'center', color: '#6b7280', fontSize: '0.9rem' }}>No data available</Box>
  }

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const dates = data.map((d) => {
    const date = new Date(d.date)
    return `${months[date.getMonth()]} ${date.getDate().toString().padStart(2, '0')}`
  })

  const values = data.map((d) => d.value)
  const minValue = Math.min(...values) * 0.9
  const maxValue = Math.max(...values) * 1.1
  const range = maxValue - minValue || 1

  const points = data
    .map((d, i) => {
      const x = (i / (data.length - 1 || 1)) * 100
      const y = 100 - ((d.value - minValue) / range) * 100
      return `${x},${y}`
    })
    .join(' ')

return (
  <Box sx={{ width: '100%' }}>
    {/* Fixed-height chart container */}
    <Box sx={{ width: '100%', height: 220 }}>
      <Box
        component="svg"
        viewBox="0 0 400 200"
        preserveAspectRatio="xMidYMid meet"
        sx={{ width: '100%', height: '100%' }}
      >
        <defs>
          <linearGradient id="lineGradientLab" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7C6FA8" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#7C6FA8" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g transform="translate(50, 20)">
          {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
            const value = minValue + range * ratio
            const y = 100 - ratio * 100
            return (
              <g key={i}>
                <line x1="0" y1={y} x2="300" y2={y} stroke="#e5e7eb" strokeWidth="1" />
                <text x="-10" y={y + 4} textAnchor="end" fontSize="10" fill="#6b7280">
                  {value.toFixed(1)}
                </text>
              </g>
            )
          })}

          {dates.map((date, i) => {
            const x = (i / ((dates.length - 1) || 1)) * 300
            return (
              <text key={i} x={x} y="120" textAnchor="middle" fontSize="10" fill="#6b7280">
                {date}
              </text>
            )
          })}

          <polygon points={`0,100 ${points} 300,100`} fill="url(#lineGradientLab)" />
          <polyline points={points} fill="none" stroke="#f97316" strokeWidth="2" />
          {data.map((d, i) => {
            const x = (i / (data.length - 1 || 1)) * 300
            const y = 100 - ((d.value - minValue) / range) * 100
            return <circle key={i} cx={x} cy={y} r="4" fill="#f97316" />
          })}
        </g>
      </Box>
    </Box>

    <Typography sx={{ textAlign: 'center', mt: 1, fontSize: '0.85rem', color: '#6b7280' }}>
      {yAxisLabel}
    </Typography>
  </Box>
)


}

const MultiLineChart = ({ data1, data2, label1, label2, yAxisLabel }) => {
  if ((!data1 || data1.length === 0) && (!data2 || data2.length === 0)) {
    return <Box sx={{ p: 2, textAlign: 'center', color: '#6b7280', fontSize: '0.9rem' }}>No data available</Box>
  }

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const allData = [...(data1 || []), ...(data2 || [])]
  const dates = allData.map((d) => {
    const date = new Date(d.date)
    return `${months[date.getMonth()]} ${date.getDate().toString().padStart(2, '0')}`
  })

  const allValues = allData.map((d) => d.value)
  const minValue = Math.min(...allValues) * 0.9
  const maxValue = Math.max(...allValues) * 1.1
  const range = maxValue - minValue || 1

  const points1 =
    data1
      ?.map((d, i) => {
        const x = (i / (data1.length - 1 || 1)) * 100
        const y = 100 - ((d.value - minValue) / range) * 100
        return `${x},${y}`
      })
      .join(' ') || ''

  const points2 =
    data2
      ?.map((d, i) => {
        const x = (i / (data2.length - 1 || 1)) * 100
        const y = 100 - ((d.value - minValue) / range) * 100
        return `${x},${y}`
      })
      .join(' ') || ''

  return (
    <Box sx={{ width: '100%', height: 220 }}>
  <Box
    component="svg"
    viewBox="0 0 400 200"
    preserveAspectRatio="xMidYMid meet"
    sx={{ width: '100%', height: '100%' }}
  >

        <g transform="translate(50, 20)">
          {[0, 0.33, 0.66, 1].map((ratio, i) => {
            const value = minValue + range * ratio
            const y = 100 - ratio * 100
            return (
              <g key={i}>
                <line x1="0" y1={y} x2="300" y2={y} stroke="#e5e7eb" strokeWidth="1" />
                <text x="-10" y={y + 4} textAnchor="end" fontSize="10" fill="#6b7280">
                  {value.toFixed(0)}
                </text>
              </g>
            )
          })}
          {dates.slice(0, 4).map((date, i) => {
            const x = (i / 3) * 300
            return (
              <text key={i} x={x} y="120" textAnchor="middle" fontSize="10" fill="#6b7280">
                {date}
              </text>
            )
          })}
          {points1 && (
            <polyline
              points={points1}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          {points2 && (
            <polyline
              points={points2}
              fill="none"
              stroke="#a855f7"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          {data1?.map((d, i) => {
            const x = (i / (data1.length - 1 || 1)) * 300
            const y = 100 - ((d.value - minValue) / range) * 100
            return <circle key={`1-${i}`} cx={x} cy={y} r="4" fill="#3b82f6" />
          })}
          {data2?.map((d, i) => {
            const x = (i / (data2.length - 1 || 1)) * 300
            const y = 100 - ((d.value - minValue) / range) * 100
            return <circle key={`2-${i}`} cx={x} cy={y} r="4" fill="#a855f7" />
          })}
        </g>
      </Box>
      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 1, flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Box sx={{ width: 12, height: 12, borderRadius: 0.5, bgcolor: '#3b82f6' }} />
          <Typography component="span" variant="body2">{label1}</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Box sx={{ width: 12, height: 12, borderRadius: 0.5, bgcolor: '#a855f7' }} />
          <Typography component="span" variant="body2">{label2}</Typography>
        </Box>
      </Box>
      <Typography sx={{ textAlign: 'center', mt: 1, fontSize: '0.85rem', color: '#6b7280' }}>{yAxisLabel}</Typography>
    </Box>
  )
}

function PatientLabResultsPage() {
  const { doctorId, patientId } = useParams()
  const doctor = getDoctor(doctorId)
  const patient = getPatient(patientId)

  const labResults = useMemo(() => {
    const stored = JSON.parse(
      localStorage.getItem(`patient_${patientId}_lab_results`) || '[]',
    )
    return stored.sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [patientId])

  const getLabResultsForTrend = (testName) => {
    const testResults = []
    labResults.forEach((result) => {
      result.tests?.forEach((test) => {
        if (test.name === testName && test.value) {
          testResults.push({
            date: result.date,
            value: parseFloat(test.value),
          })
        }
      })
    })
    return testResults.sort((a, b) => new Date(a.date) - new Date(b.date))
  }

  const downloadLabResults = () => {
    let content = `LABORATORY RESULTS - ${patient.name}\n=================================\n\n`
    if (labResults.length === 0) {
      content += 'No lab results recorded.\n'
    } else {
      labResults.forEach((result, idx) => {
        content += `Panel ${idx + 1}: ${result.panelName || 'Lab Panel'}\n`
        content += `Date: ${result.date}\n`
        if (result.tests && result.tests.length > 0) {
          result.tests.forEach((t) => {
            content += `  - ${t.name}: ${t.value || 'N/A'} ${t.unit || ''} (${t.referenceRange || 'N/A'}) - ${
              t.status || 'N/A'
            }\n`
          })
        }
        content += '\n'
      })
    }

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `Lab_Results_${patient.name.replace(/\s+/g, '_')}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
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

      <Box sx={{ px: { xs: 2, md: 5 }, py: 5, maxWidth: 1200, mx: 'auto' }}>
              <Button
    component={Link}
  to={`/doctor/${doctorId}/patient/${patientId}`}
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
    ← Back to Detail Page
  </Button>

        <Paper sx={{ p: 4, borderRadius: 3, mb: 5 ,border:'1px solid #7C6FA8'}}>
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

        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3, flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography component="h3" sx={{ fontFamily: "'Inter', sans-serif", fontSize: '1.25rem', fontWeight: 600, color: '#212529', m: 0, mb: 0.5 }}>Laboratory Results</Typography>
              <Typography sx={{ fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', color: '#6C757D', m: 0 }}>Review test results, trend analysis, and clinical summaries.</Typography>
            </Box>
            <Button startIcon={<FaDownload />} onClick={downloadLabResults} sx={{ py: 1, px: 2, bgcolor: '#7C6FA8', color: '#fff', borderRadius: 1.5, fontSize: '0.875rem', textTransform: 'none', '&:hover': { bgcolor: '#7C6FA8' } }}>Download Lab Results</Button>
          </Box>

          {labResults.length === 0 ? (
            <Paper sx={{ p: 4, textAlign: 'center', color: '#6b7280' }}>
              <Typography>No lab results available yet.</Typography>
            </Paper>
          ) : (
            <>
              {labResults.map((labResult, idx) => (
                <Paper key={idx} sx={{ mb: 3, borderRadius: 3, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)',border:'1px solid #7C6FA8' }}>
                  <Box sx={{ p: 2.5, borderBottom: '1px solid #e5e7eb', bgcolor: '#fafafa' }}>
                    <Typography component="h4" sx={{ fontFamily: "'Playfair Display', serif", fontSize: '1.25rem', fontWeight: 600, color: '#1f2937', m: 0, mb: 0.5 }}>{labResult.panelName || 'Lab Panel'}</Typography>
                    <Typography sx={{ fontSize: '0.9rem', color: '#6b7280' }}>{labResult.date}</Typography>
                  </Box>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow sx={{ bgcolor: '#f9fafb' }}>
                          <TableCell sx={{ fontWeight: 600 }}>Test</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>Value</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>Unit</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>Reference Range</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {labResult.tests?.map((test, testIdx) => {
                          const isAbnormal = test.status === 'Abnormal'
                          return (
                            <TableRow key={testIdx}>
                              <TableCell>{test.name}</TableCell>
                              <TableCell sx={{ fontWeight: isAbnormal ? 600 : 400, color: isAbnormal ? '#dc2626' : 'inherit' }}>{test.value}</TableCell>
                              <TableCell>{test.unit}</TableCell>
                              <TableCell>{test.referenceRange}</TableCell>
                              <TableCell>
                                <Chip label={test.status} size="small" sx={{ bgcolor: test.status?.toLowerCase() === 'normal' ? '#d9f7be' : test.status?.toLowerCase() === 'abnormal' ? '#ffccc7' : '#fff7e6', color: test.status?.toLowerCase() === 'normal' ? '#52c41a' : test.status?.toLowerCase() === 'abnormal' ? '#cf1322' : '#faad14', fontSize: '0.75rem' }} />
                              </TableCell>
                            </TableRow>
                          )
                        })}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Paper>
              ))}

<Grid container spacing={3} sx={{ mt: 2 }}>
  {/* Fasting Glucose */}
  <Grid item xs={12} md={4}>
    <Paper
      sx={{
        p: 2.5,
        borderRadius: 3,
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        height: '100%',
        border:'1px solid #7C6FA8'
      }}
    >
      <Typography
        component="h4"
        sx={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '1.1rem',
          fontWeight: 600,
          color: '#1f2937',
          mb: 0.5,
          
        }}
      >
        Fasting Glucose Trend
      </Typography>

      <Typography
        sx={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '0.9rem',
          color: '#5b4bb7',
          mb: 2,
        }}
      >
        Target: 70–100 mg/dL
      </Typography>

      <SimpleLineChart
        data={getLabResultsForTrend('Fasting Glucose')}
        yAxisLabel="mg/dL"
      />
    </Paper>
  </Grid>

  {/* HbA1c */}
  <Grid item xs={12} md={4}>
    <Paper
      sx={{
        p: 2.5,
        borderRadius: 3,
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        height: '100%',
        border:'1px solid #7C6FA8'
      }}
    >
      <Typography
        component="h4"
        sx={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '1.1rem',
          fontWeight: 600,
          color: '#1f2937',
          mb: 0.5,
        }}
      >
        HbA1c Trend
      </Typography>

      <Typography
        sx={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '0.9rem',
          color: '#5b4bb7',
          mb: 2,
        }}
      >
        Target: &lt;7.0%
      </Typography>

      <SimpleLineChart
        data={getLabResultsForTrend('HbA1c')}
        yAxisLabel="%"
      />
    </Paper>
  </Grid>

  {/* Cholesterol */}
  <Grid item xs={12} md={4}>
    <Paper
      sx={{
        p: 2.5,
        borderRadius: 3,
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        height: '100%',
        border:'1px solid #7C6FA8'
      }}
    >
      <Typography
        component="h4"
        sx={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '1.1rem',
          fontWeight: 600,
          color: '#1f2937',
          mb: 0.5,
        }}
      >
        Cholesterol Levels
      </Typography>

      <Typography
        sx={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '0.9rem',
          color: '#5b4bb7',
          mb: 2,
        }}
      >
        Total &lt;200 mg/dL · LDL &lt;100 mg/dL
      </Typography>

      <MultiLineChart
        data1={getLabResultsForTrend('Total Cholesterol')}
        data2={getLabResultsForTrend('LDL Cholesterol')}
        label1="Total"
        label2="LDL"
        yAxisLabel="mg/dL"
      />
    </Paper>
  </Grid>
  </Grid>

              <Paper sx={{ mt: 3, p: 3, borderRadius: 3, bgcolor: '#fef3c7', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', display: 'flex', gap: 2 }}>
                <Box sx={{ fontSize: 32 }}>💡</Box>
                <Box>
                  <Typography component="h4" sx={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', fontWeight: 600, color: '#1f2937', m: 0, mb: 1 }}>Clinical Summary</Typography>
                  <Typography sx={{ fontFamily: "'Inter', sans-serif", fontSize: '0.95rem', color: '#374151', m: 0, lineHeight: 1.6 }}>
                    Recent labs demonstrate overall trend improvement with HbA1c and fasting glucose gradually decreasing and lipid parameters within acceptable range. Continue current management plan and reassess in 3 months or earlier if clinically indicated.
                  </Typography>
                </Box>
              </Paper>
            </>
          )}
        </Box>
      </Box>
    </Box>
  )
}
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
export default PatientLabResultsPage

