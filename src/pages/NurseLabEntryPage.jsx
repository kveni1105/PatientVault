import { useState } from 'react'
import { IoHeartOutline } from 'react-icons/io5'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { FaSignOutAlt, FaArrowLeft } from 'react-icons/fa'
import './NurseLabEntryPage.css'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import Paper from '@mui/material/Paper'
import Alert from '@mui/material/Alert'


const patients = {
  1: { name: 'John Anderson', mrn: 'MRN-789456', image: 'https://i.pinimg.com/1200x/54/0b/e1/540be130e4972700591831e1a7737b4a.jpg' },
  2: { name: 'Emily Martinez', mrn: 'MRN-456123', image: 'https://i.pinimg.com/736x/47/d0/39/47d03980cdfaa72a4fbaeed0351db3bd.jpg' },
}

const labPanels = {
  'Diabetes Monitoring': [
    { name: 'HbA1c', unit: '%', referenceRange: '<7.0' },
    { name: 'Fasting Glucose', unit: 'mg/dL', referenceRange: '70-100' },
  ],
  'Lipid Panel': [
    { name: 'Total Cholesterol', unit: 'mg/dL', referenceRange: '<200' },
    { name: 'LDL Cholesterol', unit: 'mg/dL', referenceRange: '<100' },
    { name: 'HDL Cholesterol', unit: 'mg/dL', referenceRange: '>40' },
  ],
  'Complete Blood Count': [ 
    { name: 'WBC', unit: 'K/uL', referenceRange: '4.5-11.0' }, 
    { name: 'RBC', unit: 'M/uL', referenceRange: '4.0-5.5' }, 
    { name: 'Hemoglobin', unit: 'g/dL', referenceRange: '12.0-16.0' }, 
    { name: 'Hematocrit', unit: '%', referenceRange: '36-46' }, 
    { name: 'Platelets', unit: 'K/uL', referenceRange: '150-400' }, 
  ],
}


export default function NurseLabEntryPage() {
  const { patientId } = useParams()
  const navigate = useNavigate()
  const patient = patients[patientId] || patients[1]

  const [panelName, setPanelName] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [tests, setTests] = useState([])
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  // Vaccination States
const [vaccinationForm, setVaccinationForm] = useState({
  name: '',
  date: '',
  notes: ''
})

const [showVaccinationForm, setShowVaccinationForm] = useState(false)

const handleAddVaccination = () => {
  setVaccinationForm({
    name: '',
    date: '',
    notes: ''
  })
  setShowVaccinationForm(true)
}
  const [uploadedFileName, setUploadedFileName] = useState('')

  const handlePanelSelect = (panel) => {
    setPanelName(panel)
    setTests(
      labPanels[panel].map(t => ({ ...t, value: '', status: 'Normal' }))
    )
  }
const saveClinicalRecord = (type, title, recordDate, data) => {
  const key = `patient_${patientId}_clinical_records`

  const existing = JSON.parse(localStorage.getItem(key) || '[]')

  const newRecord = {
    id: crypto.randomUUID(),
    type, // 'lab' or 'vaccination'
    title,
    date: recordDate,
    createdAt: new Date().toISOString(),
    createdBy: 'Nurse',
    data,
  }

  existing.unshift(newRecord)

  localStorage.setItem(key, JSON.stringify(existing))
}

  const updateTest = (index, value) => {
    const updated = [...tests]
    const test = updated[index]
    test.value = value

    const num = parseFloat(value)
    if (test.referenceRange.includes('<')) {
      test.status = num < parseFloat(test.referenceRange.slice(1)) ? 'Normal' : 'Abnormal'
    } else if (test.referenceRange.includes('>')) {
      test.status = num > parseFloat(test.referenceRange.slice(1)) ? 'Normal' : 'Abnormal'
    } else {
      const [min, max] = test.referenceRange.split('-').map(Number)
      test.status = num >= min && num <= max ? 'Normal' : 'Abnormal'
    }

    setTests(updated)
  }

  const handleFileImport = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const text = event.target?.result
        if (typeof text !== 'string') return

        const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean)
        if (lines.length === 0) return

        // Build a map from test name -> value (CSV: name,value or Name,Value,Unit,...)
        const valueMap = {}
        const isHeader = (s) => /^(name|test|parameter)$/i.test(s?.trim())
        lines.forEach((line, index) => {
          const parts = line.split(/[,;\t]/).map(p => p.trim())
          if (parts.length < 2) return
          if (index === 0 && isHeader(parts[0])) return

          const name = parts[0]
          const value = parts[1]
          if (name && value && !isHeader(name)) {
            valueMap[name.toLowerCase()] = value
          }
        })

        if (Object.keys(valueMap).length === 0) {
          setError('Could not find any values. Use format: TestName,Value (e.g. HbA1c,7.2)')
          return
        }

        setError('')
        setUploadedFileName(file.name)

        // Apply values in one batch using functional setState
        setTests((prevTests) => {
          if (prevTests.length === 0) return prevTests
          return prevTests.map((test) => {
            const val = valueMap[test.name.toLowerCase()]
            if (val === undefined || val === '') return test

            const num = parseFloat(val)
            let status = 'Normal'
            if (!isNaN(num)) {
              if (test.referenceRange.includes('<')) {
                status = num < parseFloat(test.referenceRange.slice(1)) ? 'Normal' : 'Abnormal'
              } else if (test.referenceRange.includes('>')) {
                status = num > parseFloat(test.referenceRange.slice(1)) ? 'Normal' : 'Abnormal'
              } else {
                const [min, max] = test.referenceRange.split('-').map(Number)
                status = num >= min && num <= max ? 'Normal' : 'Abnormal'
              }
            }
            return { ...test, value: val, status }
          })
        })

        setSuccess('Values imported from file. Please review before saving.')
      } catch {
        setError('Unable to read file. Use CSV format: TestName,Value (e.g. HbA1c,7.2)')
      }
    }

    reader.readAsText(file)
    e.target.value = ''
  }

  const downloadCurrentResults = () => {
    if (!panelName || tests.length === 0) {
      setError('Select a panel and enter values before downloading.')
      return
    }

    const header = 'Name,Value,Unit,ReferenceRange,Status\n'
    const rows = tests
      .map(t => `${t.name},${t.value || ''},${t.unit || ''},${t.referenceRange || ''},${t.status || ''}`)
      .join('\n')

    const content = header + rows
    const blob = new Blob([content], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${panelName.replace(/\s+/g, '_')}_${date}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!panelName) return setError('Select lab panel')
    if (tests.some(t => !t.value)) return setError('Fill all test values')

    const labResult = {
      date,
      panelName,
      tests: tests.map((t) => ({
        name: t.name,
        value: t.value,
        unit: t.unit,
        referenceRange: t.referenceRange,
        status: t.status,
      })),
    }
    const key = `patient_${patientId}_lab_results`
    const existing = JSON.parse(localStorage.getItem(key) || '[]')
    existing.unshift(labResult)
    localStorage.setItem(key, JSON.stringify(existing))

    setError('')
    setSuccess('Lab results saved!')
    setTimeout(() => navigate('/nurse/patients'), 1200)
  }

  return (
  <Box sx={{ minHeight: '100vh', bgcolor: '#ecebf7', fontFamily: "'Inter', sans-serif" }}>
    {/* ================= HEADER ================= */}
    <Box component="header" sx={{ bgcolor: '#fff', borderBottom: '1px solid #e5e7eb' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 2.5, px: { xs: 3, md: 5 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75 }}>
          <Box sx={{ width: 44, height: 44, bgcolor: '#8b79c8', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 22 }}>
            <IoHeartOutline />
          </Box>
          <Box>
            <Typography fontSize={22} fontWeight={600}>Nurse Portal</Typography>
            <Typography fontSize="0.9rem" color="#6b7280">
              Lab Result & Patient Observations
            </Typography>
          </Box>
        </Box>

        <Button component={Link} to="/login" startIcon={<FaSignOutAlt />} variant="contained"
          sx={{ borderRadius: 2, bgcolor: '#7c6fa8', '&:hover': { bgcolor: '#6a5aa0' } }}>
          Sign Out
        </Button>
      </Box>
    </Box>

    <Button component={Link} to="/nurse/patients" startIcon={<FaArrowLeft />}
      sx={{ m: 2, color: '#7c6fa8', textTransform: 'none' }}>
      Back to Patient List
    </Button>

    {/* ================= MAIN GRID ================= */}
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' },
        gap: 5,
        px: 5,
        pb: 6,
        maxWidth: 1400,
        mx: 'auto',
      }}
    >
      {/* ================= LEFT COLUMN ================= */}
      <Box>
        {/* Patient Overview */}
        <Paper sx={{ p: 4, mb: 4, borderRadius: 4,border:'1px solid #7C6FA8' }}>
          <Typography fontSize="1.25rem" fontWeight={600} mb={1}>
            Patient Overview
          </Typography>
          <Typography color="#6b7280" mb={3}>
            You are entering laboratory results for this patient. Please verify all values before submission.
          </Typography>

          <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            <Box>
              <Typography fontSize="0.75rem" color="#6b7280">Patient Name</Typography>
              <Typography fontWeight={600}>{patient.name}</Typography>
            </Box>
            <Box>
              <Typography fontSize="0.75rem" color="#6b7280">Medical Record No.</Typography>
              <Typography fontWeight={600}>{patient.mrn}</Typography>
            </Box>
            <Box>
              <Typography fontSize="0.75rem" color="#6b7280">Entry Date</Typography>
              <Typography fontWeight={600}>{date}</Typography>
            </Box>
          </Box>
        </Paper>

        {/* Lab Entry Form */}
        <Paper component="form" onSubmit={handleSubmit}
          sx={{ p: 4, borderRadius: 4, border:'1px solid #7C6FA8',display: 'flex', flexDirection: 'column', gap: 2 }}>
          {error && <Alert severity="error">{error}</Alert>}
          {success && <Alert severity="success">{success}</Alert>}

          <FormControl fullWidth>
            <InputLabel>Lab Panel</InputLabel>
            <Select value={panelName} label="Lab Panel" onChange={(e) => handlePanelSelect(e.target.value)}>
              <MenuItem value="">Select panel</MenuItem>
              {Object.keys(labPanels).map(p => (
                <MenuItem key={p} value={p}>{p}</MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField type="date" label="Date" value={date}
            onChange={(e) => setDate(e.target.value)}
            InputLabelProps={{ shrink: true }} />
            <Paper
  sx={{
    p: 3,
    mt: 3,
    borderRadius: 3,
    border: '1px dashed #c7bfe6',
    bgcolor: '#faf9ff',
  }}
>
  <Typography fontWeight={600} mb={1}>
    Upload Lab Results (CSV)
  </Typography>

  <Typography fontSize="0.85rem" color="#6b7280" mb={2}>
    Upload a CSV file to automatically populate test values.
  </Typography>

  <Button
    component="label"
    variant="outlined"
    sx={{
      borderColor: '#7c6fa8',
      color: '#7c6fa8',
      textTransform: 'none',
    }}
  >
    Choose File
    <input
      hidden
      type="file"
      accept=".csv,.txt"
      onChange={handleFileImport}
    />
  </Button>

  {uploadedFileName && (
    <Typography mt={1} fontSize="0.85rem" color="#4b5563">
      Selected file: <strong>{uploadedFileName}</strong>
    </Typography>
  )}
</Paper>


          {panelName && (
            <Box>
              <Typography fontWeight={600} color="#7C6FA8" mb={1}>
                Test Values
              </Typography>
              {tests.map((t, i) => (
                <Box key={i} sx={{ display: 'flex', gap: 2, py: 1, borderBottom: '1px solid #eee', flexWrap: 'wrap' }}>
                  <Typography sx={{ minWidth: 140 }}>{t.name}</Typography>
                  <TextField size="small" type="number" value={t.value}
                    onChange={(e) => updateTest(i, e.target.value)} sx={{ width: 100 }} />
                  <Typography color="#6b7280">{t.unit}</Typography>
                  <Typography color="#6b7280">{t.referenceRange}</Typography>
                  <Box sx={{
                    px: 1, borderRadius: 1,
                    bgcolor: t.status === 'Normal' ? '#e6f7e6' : '#fff2e8',
                    color: t.status === 'Normal' ? '#2e7d32' : '#d84315'
                  }}>
                    {t.status}
                  </Box>
                </Box>
              ))}
            </Box>
          )}
          {panelName && tests.length > 0 && (
  <Button
    onClick={downloadCurrentResults}
    variant="outlined"
    sx={{
      mt: 3,
      alignSelf: 'flex-start',
      bgcolor: '#7c6fa8',
      color: '#fff',
      borderColor: '#7c6fa8',
      textTransform: 'none',
      '&:hover': {
        bgcolor: '#6a5aa0',
        borderColor: '#6a5aa0',
      },
    }}
  >
    Download Current Results
  </Button>
)}


          <Button type="submit" variant="contained"
            sx={{ mt: 2, py: 1.4, fontWeight: 600, bgcolor: '#7c6fa8' }}>
            Save Lab Results
          </Button>
<Button
  onClick={handleAddVaccination}
  variant="contained"
  sx={{
    mt: 2,
    bgcolor: '#8b79c8',
    '&:hover': { bgcolor: '#6a5aa0' }
  }}
>
  Add Vaccination
</Button>
{showVaccinationForm && (
  <Paper
    sx={{
      mt: 4,
      p: 4,
      borderRadius: 4,
      border: '1px solid #7C6FA8',
      bgcolor: '#faf9ff',
    }}
  >
    <Typography fontWeight={600} mb={2}>
      Vaccination Record
    </Typography>

    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <TextField
        label="Vaccine Name"
        value={vaccinationForm.name}
        onChange={(e) =>
          setVaccinationForm({ ...vaccinationForm, name: e.target.value })
        }
        fullWidth
      />

      <TextField
        type="date"
        label="Vaccination Date"
        InputLabelProps={{ shrink: true }}
        value={vaccinationForm.date}
        onChange={(e) =>
          setVaccinationForm({ ...vaccinationForm, date: e.target.value })
        }
        fullWidth
      />

      <TextField
        label="Notes"
        multiline
        rows={3}
        value={vaccinationForm.notes}
        onChange={(e) =>
          setVaccinationForm({ ...vaccinationForm, notes: e.target.value })
        }
        fullWidth
      />

      <Button
        variant="contained"
        sx={{
          alignSelf: 'flex-start',
          bgcolor: '#7c6fa8',
          '&:hover': { bgcolor: '#6a5aa0' }
        }}
        onClick={() => {
          saveClinicalRecord(
  'vaccination',
  vaccinationForm.name,
  vaccinationForm.date,
  vaccinationForm
)

setShowVaccinationForm(false)
setVaccinationForm({ name: '', date: '', notes: '' })

          setShowVaccinationForm(false)
          setVaccinationForm({ name: '', date: '', notes: '' })
        }}
      >
        Save Vaccination
      </Button>
    </Box>
  </Paper>
)}
        </Paper>
        <Paper
  sx={{
    mt: 4,
    p: 4,
    borderRadius: 4,
    border:'1px solid #7C6FA8',
    bgcolor: '#ffffff',
    boxShadow: '0 10px 28px rgba(124,111,168,0.12)',
  }}
>
  <Typography
    sx={{
      fontSize: '1.1rem',
      fontWeight: 600,
      mb: 2,
    }}
  >
    Recent Lab History (Preview)
  </Typography>

  <Typography sx={{ fontSize: '0.9rem', color: '#6b7280', mb: 3 }}>
    Showing the most recent laboratory submissions for this patient.
  </Typography>

  {[
    { panel: 'Lipid Panel', date: '2026-01-18', status: 'Normal' },
    { panel: 'Diabetes Monitoring', date: '2025-12-04', status: 'Abnormal' },
  ].map((item, i) => (
    <Box
      key={i}
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        py: 1.5,
        borderBottom: '1px solid #f1f1f1',
      }}
    >
      <Box>
        <Typography fontWeight={600} fontSize="0.9rem">
          {item.panel}
        </Typography>
        <Typography fontSize="0.8rem" color="#6b7280">
          {item.date}
        </Typography>
      </Box>

      <Box
        sx={{
          px: 1.5,
          py: 0.5,
          borderRadius: 999,
          fontSize: '0.75rem',
          fontWeight: 600,
          bgcolor:
            item.status === 'Normal' ? '#e6f7e6' : '#fff2e8',
          color:
            item.status === 'Normal' ? '#2e7d32' : '#d84315',
        }}
      >
        {item.status}
      </Box>
    </Box>
  ))}
</Paper>

      </Box>


      {/* ================= RIGHT COLUMN ================= */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {/* Patient Image */}
        <Paper sx={{ borderRadius: 4,border:'1px solid #7C6FA8', overflow: 'hidden' }}>
          <Box component="img" src={patient.image} alt={patient.name}
            sx={{ width: '100%', height: 300, objectFit: 'cover' }} />
          <Box sx={{ p: 2, bgcolor: '#fffdfd', color: '#fff' }}>
            <Typography fontWeight={600}>{patient.name}</Typography>
            <Typography fontSize="0.85rem">{patient.mrn}</Typography>
          </Box>
        </Paper>

        {/* Tips */}
        <Paper sx={{ p: 3, borderRadius: 4,border:'1px solid #7C6FA8' }}>
          <Typography fontWeight={600} mb={1}>Lab Entry Tips</Typography>
          <Typography color="#6b7280">• Upload CSV files to auto-fill values</Typography>
          <Typography color="#6b7280">• Abnormal values are flagged automatically</Typography>
          <Typography color="#6b7280">• Review reference ranges carefully</Typography>
          <Typography color="#6b7280">• Download before submission if needed</Typography>
        </Paper>

        {/* Workflow */}
        <Paper sx={{ p: 3, borderRadius: 4,border:'1px solid #7C6FA8' }}>
          <Typography fontWeight={600} mb={2}>Lab Entry Workflow</Typography>
          {['Select lab panel', 'Confirm test date', 'Enter values', 'Review abnormal flags', 'Save results']
            .map((s, i) => (
              <Box key={i} sx={{ display: 'flex', gap: 1.5, mb: 1 }}>
                <Box sx={{
                  width: 24, height: 24, borderRadius: '50%',
                  bgcolor: '#7c6fa8', color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12
                }}>
                  {i + 1}
                </Box>
                <Typography fontSize="0.9rem">{s}</Typography>
              </Box>
            ))}
        </Paper>
      </Box>
    </Box>
  </Box>
)

}
