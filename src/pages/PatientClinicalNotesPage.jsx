import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  FaStethoscope,
  FaSignOutAlt,
  FaSun,
  FaArrowLeft,
  FaSearch,
  FaPlus,
  FaUpload,
  FaTimes,
  FaDownload,
} from 'react-icons/fa'
import './PatientDetailPage.scss'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Grid from '@mui/material/Grid'
import Avatar from '@mui/material/Avatar'
import Divider from '@mui/material/Divider'
import { getDoctor, getPatient } from './PatientDetailData'

function PatientClinicalNotesPage() {
  const { doctorId, patientId } = useParams()
  const doctor = getDoctor(doctorId)
  const patient = getPatient(patientId)

  const storageKey = `patient_${patientId}_data`

  const loadSavedData = () => {
    const saved = localStorage.getItem(storageKey)
    if (saved) {
      return JSON.parse(saved)
    }
    return {
      treatmentPlan: '',
      diagnoses: [],
      prescriptions: [],
      attachments: [],
      soapNotes: {
        subjective: '',
        objective: '',
        assessment: '',
        plan: '',
      },
    }
  }

  const [formData, setFormData] = useState(loadSavedData)
  const [diagnosisSearch, setDiagnosisSearch] = useState('')
  const [showVisitForm, setShowVisitForm] = useState(false)

  // Sample ICD-10 codes for diagnosis search
  const icd10Codes = [
    { code: 'E11.9', name: 'Type 2 Diabetes Mellitus Without Complications' },
    { code: 'I10', name: 'Essential (Primary) Hypertension' },
    { code: 'E78.5', name: 'Hyperlipidemia, Unspecified' },
    { code: 'J45.909', name: 'Unspecified Asthma, Uncomplicated' },
    { code: 'G43.909', name: 'Migraine, Unspecified, Not Intractable, Without Status Migrainosus' },
    { code: 'K21.9', name: 'Gastro-esophageal Reflux Disease Without Esophagitis' },
    { code: 'M79.3', name: 'Panniculitis, Unspecified' },
    { code: 'R50.9', name: 'Fever, Unspecified' },
  ]

  const [visitForm, setVisitForm] = useState({
    date: new Date().toISOString().split('T')[0],
    type: 'Follow-up',
    description: '',
  })

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(formData))
  }, [formData, storageKey])

  const handleSoapNotesChange = (field, value) => {
    setFormData({
      ...formData,
      soapNotes: { ...formData.soapNotes, [field]: value },
    })
  }

  const addPrescription = () => {
    setFormData({
      ...formData,
      prescriptions: [
        ...formData.prescriptions,
        { id: Date.now(), name: '', dose: '', frequency: '', duration: '' },
      ],
    })
  }

  const removePrescription = (id) => {
    setFormData({
      ...formData,
      prescriptions: formData.prescriptions.filter((p) => p.id !== id),
    })
  }

  const updatePrescription = (id, field, value) => {
    setFormData({
      ...formData,
      prescriptions: formData.prescriptions.map((p) =>
        p.id === id ? { ...p, [field]: value } : p
      ),
    })
  }

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files)
    const newAttachments = files.map((file) => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
      file: file,
    }))
    setFormData({
      ...formData,
      attachments: [...formData.attachments, ...newAttachments],
    })
  }

  const removeAttachment = (id) => {
    setFormData({
      ...formData,
      attachments: formData.attachments.filter((a) => a.id !== id),
    })
  }

  const addDiagnosis = (diagnosis) => {
    if (
      !formData.diagnoses.find((d) =>
        typeof d === 'string' ? d === diagnosis : d.code === diagnosis.code,
      )
    ) {
      setFormData({
        ...formData,
        diagnoses: [...formData.diagnoses, diagnosis],
      })
    }
    setDiagnosisSearch('')
  }

  const removeDiagnosis = (index) => {
    setFormData({
      ...formData,
      diagnoses: formData.diagnoses.filter((_, i) => i !== index),
    })
  }

  const handleDiagnosisSearchKeyPress = (e) => {
    if (e.key === 'Enter' && diagnosisSearch.trim()) {
      e.preventDefault()
      const match = icd10Codes.find(
        (d) =>
          d.code.toLowerCase().includes(diagnosisSearch.toLowerCase()) ||
          d.name.toLowerCase().includes(diagnosisSearch.toLowerCase()),
      )
      if (match) {
        addDiagnosis({ code: match.code, name: match.name })
      } else {
        addDiagnosis({ code: '', name: diagnosisSearch.trim() })
      }
    }
  }

  const handleSaveDraft = () => {
    localStorage.setItem(storageKey, JSON.stringify(formData))
    alert('Draft saved successfully!')
  }

  const handleCompleteSign = () => {
    const clinicalNote = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }),
      type: 'Clinical Note',
      doctor: doctor.fullName,
      soapNotes: formData.soapNotes,
      diagnoses: formData.diagnoses,
      prescriptions: formData.prescriptions,
      completed: true,
    }

    const existingNotes = JSON.parse(
      localStorage.getItem(`patient_${patientId}_clinical_notes`) || '[]',
    )
    existingNotes.unshift(clinicalNote)
    localStorage.setItem(
      `patient_${patientId}_clinical_notes`,
      JSON.stringify(existingNotes),
    )

    localStorage.setItem(storageKey, JSON.stringify(formData))
    alert('Clinical notes completed and signed!')
  }

  const handleAddVisit = () => {
    if (!visitForm.description.trim()) {
      alert('Please enter a visit description')
      return
    }

    const visit = {
      id: Date.now(),
      date: visitForm.date,
      type: visitForm.type,
      description: visitForm.description,
      doctor: doctor.fullName,
    }

    const existingVisits = JSON.parse(
      localStorage.getItem(`patient_${patientId}_visits`) || '[]',
    )
    existingVisits.unshift(visit)
    localStorage.setItem(
      `patient_${patientId}_visits`,
      JSON.stringify(existingVisits),
    )

    setVisitForm({
      date: new Date().toISOString().split('T')[0],
      type: 'Follow-up',
      description: '',
    })
    setShowVisitForm(false)
    alert('Medical visit added successfully!')
  }

  const downloadClinicalNotes = () => {
    const notes = JSON.parse(
      localStorage.getItem(`patient_${patientId}_clinical_notes`) || '[]',
    )

    let content = `CLINICAL NOTES - ${patient.name}\n================================\n\n`
    if (notes.length === 0) {
      content += 'No clinical notes recorded.\n'
    } else {
      notes.forEach((note, idx) => {
        content += `Visit ${idx + 1} - ${note.date} ${note.time || ''}\n`
        content += `Doctor: ${note.doctor || doctor.fullName}\n`
        if (note.soapNotes) {
          content += `Subjective: ${note.soapNotes.subjective || 'N/A'}\n`
          content += `Objective: ${note.soapNotes.objective || 'N/A'}\n`
          content += `Assessment: ${note.soapNotes.assessment || 'N/A'}\n`
          content += `Plan: ${note.soapNotes.plan || 'N/A'}\n`
        }
        if (note.diagnoses && note.diagnoses.length > 0) {
          content += `Diagnoses: ${note.diagnoses
            .map((d) =>
              typeof d === 'string' ? d : `${d.name} (${d.code || ''})`,
            )
            .join(', ')}\n`
        }
        if (note.prescriptions && note.prescriptions.length > 0) {
          content += 'Prescriptions:\n'
          note.prescriptions.forEach((p) => {
            content += `  - ${p.name} ${p.dose || ''} ${p.frequency || ''} ${
              p.duration || ''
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
    a.download = `Clinical_Notes_${patient.name.replace(/\s+/g, '_')}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="patient-detail-page">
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

      <div className="detail-content">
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
    ← Back to Patient List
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

        <div className="clinical-notes-section no-scroll">
          <div className="section-header-with-actions">
            <div>
              <h3 className="section-main-title">Clinical Notes</h3>
              <p className="section-subtitle">
                Document patient visits using SOAP format and structured data.
              </p>
            </div>
            <button
              type="button"
              className="download-summary-btnn"
              onClick={downloadClinicalNotes}
            >
              <FaDownload /> Download Clinical Notes
            </button>
          </div>

          <div className="soap-notes-card">
            <h4 className="soap-title">SOAP Notes</h4>
            <div className="soap-fields">
              <div className="soap-field">
                <label className="soap-label">Subjective</label>
                <textarea
                  className="soap-textarea"
                  placeholder="Patient's complaints and symptoms..."
                  value={formData.soapNotes.subjective}
                  onChange={(e) =>
                    handleSoapNotesChange('subjective', e.target.value)
                  }
                />
              </div>
              <div className="soap-field">
                <label className="soap-label">Objective</label>
                <textarea
                  className="soap-textarea"
                  placeholder="Physical examination findings and vitals..."
                  value={formData.soapNotes.objective}
                  onChange={(e) =>
                    handleSoapNotesChange('objective', e.target.value)
                  }
                />
              </div>
              <div className="soap-field">
                <label className="soap-label">Assessment</label>
                <textarea
                  className="soap-textarea"
                  placeholder="Clinical diagnosis and impression..."
                  value={formData.soapNotes.assessment}
                  onChange={(e) =>
                    handleSoapNotesChange('assessment', e.target.value)
                  }
                />
              </div>
              <div className="soap-field">
                <label className="soap-label">Plan</label>
                <textarea
                  className="soap-textarea"
                  placeholder="Treatment plan and follow-up..."
                  value={formData.soapNotes.plan}
                  onChange={(e) =>
                    handleSoapNotesChange('plan', e.target.value)
                  }
                />
              </div>
            </div>
          </div>

          <div className="diagnoses-card">
            <h4 className="card-title">Diagnoses (ICD-10)</h4>
            <div className="search-input-wrapper">
              <FaSearch className="search-icon-input" />
              <input
                type="text"
                className="diagnosis-search"
                placeholder="Search diagnosis codes or names... (Press Enter to add)"
                value={diagnosisSearch}
                onChange={(e) => setDiagnosisSearch(e.target.value)}
                onKeyPress={handleDiagnosisSearchKeyPress}
              />
            </div>
            {diagnosisSearch && (
              <div className="diagnosis-suggestions">
                {icd10Codes
                  .filter(
                    (d) =>
                      d.code.toLowerCase().includes(diagnosisSearch.toLowerCase()) ||
                      d.name.toLowerCase().includes(diagnosisSearch.toLowerCase()),
                  )
                  .slice(0, 5)
                  .map((d, idx) => (
                    <div
                      key={idx}
                      className="diagnosis-suggestion-item"
                      onClick={() => addDiagnosis({ code: d.code, name: d.name })}
                    >
                      <span className="diagnosis-code">{d.code}</span>
                      <span className="diagnosis-name">{d.name}</span>
                    </div>
                  ))}
              </div>
            )}
            {formData.diagnoses.length > 0 && (
              <div className="diagnoses-list">
                {formData.diagnoses.map((diag, idx) => (
                  <div key={idx} className="diagnosis-chip-added">
                    <span>
                      {typeof diag === 'string'
                        ? diag
                        : `${diag.name}${diag.code ? ` (${diag.code})` : ''}`}
                    </span>
                    <button
                      className="remove-diagnosis-btn"
                      onClick={() => removeDiagnosis(idx)}
                    >
                      <FaTimes />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="prescriptions-card">
            <div className="prescriptions-headerr">
              <h4 className="card-titlee">Prescriptions</h4>
              <button className="add-medication-btnnn" onClick={addPrescription}>
                <FaPlus /> Add Medication
              </button>
            </div>
            {formData.prescriptions.length === 0 ? (
              <div className="empty-state">No prescriptions added yet</div>
            ) : (
              <div className="prescriptions-table">
                <div className="prescription-table-header">
                  <div className="prescription-col medication-col">Medication</div>
                  <div className="prescription-col dose-col">Dose</div>
                  <div className="prescription-col frequency-col">Frequency</div>
                  <div className="prescription-col duration-col">Duration</div>
                  <div className="prescription-col action-col">Action</div>
                </div>
                {formData.prescriptions.map((prescription) => (
                  <div key={prescription.id} className="prescription-table-row">
                    <div className="prescription-col medication-col">
                      <input
                        type="text"
                        className="prescription-input"
                        placeholder="Name"
                        value={prescription.name}
                        onChange={(e) =>
                          updatePrescription(prescription.id, 'name', e.target.value)
                        }
                      />
                    </div>
                    <div className="prescription-col dose-col">
                      <input
                        type="text"
                        className="prescription-input"
                        placeholder="e.g., 500mg"
                        value={prescription.dose}
                        onChange={(e) =>
                          updatePrescription(prescription.id, 'dose', e.target.value)
                        }
                      />
                    </div>
                    <div className="prescription-col frequency-col">
                      <input
                        type="text"
                        className="prescription-input"
                        placeholder="e.g., Twice daily"
                        value={prescription.frequency}
                        onChange={(e) =>
                          updatePrescription(
                            prescription.id,
                            'frequency',
                            e.target.value,
                          )
                        }
                      />
                    </div>
                    <div className="prescription-col duration-col">
                      <input
                        type="text"
                        className="prescription-input"
                        placeholder="e.g., 30 days"
                        value={prescription.duration}
                        onChange={(e) =>
                          updatePrescription(
                            prescription.id,
                            'duration',
                            e.target.value,
                          )
                        }
                      />
                    </div>
                    <div className="prescription-col action-col">
                      <button
                        className="remove-prescription-btn"
                        onClick={() => removePrescription(prescription.id)}
                      >
                        <FaTimes /> Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="attachments-card">
            <h4 className="card-titlee">Attachments</h4>
            <label className="upload-area-label">
              <input
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileUpload}
                className="file-input-hidden"
              />
              <div className="upload-area">
                <FaUpload className="upload-icon" />
                <p className="upload-text">Click to upload or drag and drop</p>
                <p className="upload-hint">PDF, JPG, PNG up to 10MB</p>
              </div>
            </label>
            {formData.attachments.length > 0 && (
              <div className="attachments-list">
                {formData.attachments.map((attachment) => (
                  <div key={attachment.id} className="attachment-item">
                    <span className="attachment-name">{attachment.name}</span>
                    <span className="attachment-size">
                      {(attachment.size / 1024 / 1024).toFixed(2)} MB
                    </span>
                    <button
                      className="remove-attachment-btn"
                      onClick={() => removeAttachment(attachment.id)}
                    >
                      <FaTimes />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="action-buttons">
            <button className="save-draft-btn" onClick={handleSaveDraft}>
              Save Draft
            </button>
            <button className="complete-sign-btn" onClick={handleCompleteSign}>
              Complete &amp; Sign
            </button>
          </div>

          <div className="medical-visit-entry-card">
            <div className="visit-entry-header">
              <h4 className="card-title">Medical Visit Entry</h4>
              <button
                className="add-visit-btn"
                onClick={() => setShowVisitForm(!showVisitForm)}
              >
                <FaPlus /> {showVisitForm ? 'Cancel' : 'Add Visit'}
              </button>
            </div>
            {showVisitForm && (
              <div className="visit-form">
                <div className="form-group">
                  <label className="form-label">Visit Date</label>
                  <input
                    type="date"
                    className="form-input"
                    value={visitForm.date}
                    onChange={(e) =>
                      setVisitForm({ ...visitForm, date: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Visit Type</label>
                  <select
                    className="form-input"
                    value={visitForm.type}
                    onChange={(e) =>
                      setVisitForm({ ...visitForm, type: e.target.value })
                    }
                  >
                    <option value="Follow-up">Follow-up</option>
                    <option value="Annual Physical">Annual Physical</option>
                    <option value="Consultation">Consultation</option>
                    <option value="Emergency">Emergency</option>
                    <option value="Routine Check">Routine Check</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-textarea"
                    placeholder="Enter visit description..."
                    value={visitForm.description}
                    onChange={(e) =>
                      setVisitForm({ ...visitForm, description: e.target.value })
                    }
                    rows={3}
                  />
                </div>
                <button className="submit-visit-btn" onClick={handleAddVisit}>
                  Add Visit
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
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
export default PatientClinicalNotesPage