import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  FaStethoscope,
  FaSignOutAlt,
  FaSun,
  FaArrowLeft,
  FaSearch,
  FaChevronDown,
  FaChevronUp,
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

function PatientHistoryPage() {
  const { doctorId, patientId } = useParams()
  const doctor = getDoctor(doctorId)
  const patient = getPatient(patientId)

  const [expandedEvents, setExpandedEvents] = useState({})
  const [historySearch, setHistorySearch] = useState('')
  const [eventFilter, setEventFilter] = useState('All Events')

  const getClinicalNotes = () => {
    const notes = JSON.parse(
      localStorage.getItem(`patient_${patientId}_clinical_notes`) || '[]',
    )
    return notes.map((note) => ({
      id: note.id,
      date: note.date,
      time: note.time,
      type: 'Clinical Note',
      eventType: 'Clinical Note',
      doctor: note.doctor || doctor.fullName,
      soapNotes: note.soapNotes,
      diagnoses: note.diagnoses || [],
      prescriptions: note.prescriptions || [],
    }))
  }

  const getMedicalEvents = () => {
    const clinicalNotes = getClinicalNotes()

    const sampleEvents = [
      {
        id: 'lab-1',
        date: '2024-12-08',
        time: '09:00 AM',
        type: 'Lab',
        eventType: 'Lab',
        title: 'HbA1c Test',
        result: '7.2%',
      },
      {
        id: 'lab-2',
        date: '2024-10-15',
        time: '10:30 AM',
        type: 'Lab',
        eventType: 'Lab',
        title: 'Lipid Panel',
        result: 'Total Cholesterol: 195 mg/dL',
      },
      {
        id: 'visit-1',
        date: '2024-11-05',
        time: '02:00 PM',
        type: 'Visit',
        eventType: 'Visit',
        title: 'Annual Physical Examination',
        doctor: 'Dr. Smith',
        notes:
          'General health good. Weight loss of 5 lbs noted. Continue current medications.',
        diagnoses: [
          { code: 'E11.9', name: 'Type 2 Diabetes' },
          { code: 'I10', name: 'Hypertension' },
          { code: 'E78.5', name: 'Hyperlipidemia' },
        ],
        prescriptions: [
          { name: 'Metformin', dose: '500mg', frequency: 'BID', duration: 'continued' },
        ],
      },
      {
        id: 'visit-2',
        date: '2024-09-20',
        time: '11:00 AM',
        type: 'Visit',
        eventType: 'Visit',
        title: 'Follow-up - BP Check',
        doctor: 'Dr. Johnson',
        notes: 'Blood pressure improving on current regimen. 135/82 today.',
        diagnoses: [{ code: 'I10', name: 'Hypertension' }],
        prescriptions: [
          { name: 'Lisinopril', dose: '10mg', frequency: 'daily', duration: 'continued' },
        ],
      },
      {
        id: 'immunization-1',
        date: '2024-08-01',
        time: '10:00 AM',
        type: 'Immunization',
        eventType: 'Immunization',
        title: 'Influenza Vaccine',
        vaccine: 'Fluzone Quadrivalent',
        lot: 'FL2024-889',
      },
      {
        id: 'surgery-1',
        date: '2023-11-10',
        time: '08:00 AM',
        type: 'Surgery',
        eventType: 'Surgery',
        title: 'Cholecystectomy (Laparoscopic)',
        notes:
          'Elective procedure for symptomatic cholelithiasis. Uncomplicated recovery.',
      },
    ]

    const allEvents = [...clinicalNotes, ...sampleEvents]
    return allEvents.sort((a, b) => new Date(b.date) - new Date(a.date))
  }

  const toggleEvent = (eventId) => {
    setExpandedEvents((prev) => ({
      ...prev,
      [eventId]: !prev[eventId],
    }))
  }

  const downloadHistoryTimeline = () => {
    const events = getMedicalEvents()
    let content = `MEDICAL HISTORY & TIMELINE - ${patient.name}\n=========================================\n\n`

    if (events.length === 0) {
      content += 'No events recorded.\n'
    } else {
      events
        .slice()
        .reverse()
        .forEach((event, idx) => {
          content += `Event ${idx + 1}: ${event.date} ${event.time || ''}\n`
          content += `Type: ${event.eventType || event.type}\n`
          if (event.title) content += `Title: ${event.title}\n`
          if (event.doctor) content += `Doctor: ${event.doctor}\n`
          if (event.result) content += `Result: ${event.result}\n`
          if (event.vaccine)
            content += `Vaccine: ${event.vaccine}${
              event.lot ? ` (Lot: ${event.lot})` : ''
            }\n`
          if (event.soapNotes) {
            content += `Subjective: ${event.soapNotes.subjective || 'N/A'}\n`
            content += `Objective: ${event.soapNotes.objective || 'N/A'}\n`
            content += `Assessment: ${event.soapNotes.assessment || 'N/A'}\n`
            content += `Plan: ${event.soapNotes.plan || 'N/A'}\n`
          }
          if (event.diagnoses && event.diagnoses.length > 0) {
            content += `Diagnoses: ${event.diagnoses
              .map((d) =>
                typeof d === 'string' ? d : `${d.name} (${d.code || ''})`,
              )
              .join(', ')}\n`
          }
          if (event.prescriptions && event.prescriptions.length > 0) {
            content += 'Prescriptions:\n'
            event.prescriptions.forEach((p) => {
              content += `  - ${p.name} ${p.dose || ''} ${p.frequency || ''} ${
                p.duration || ''
              }\n`
            })
          }
          if (event.notes) {
            content += `Notes: ${event.notes}\n`
          }
          content += '\n'
        })
    }

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `History_Timeline_${patient.name.replace(/\s+/g, '_')}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const filteredEvents = getMedicalEvents().filter((event) => {
    const matchesSearch =
      !historySearch ||
      event.title?.toLowerCase().includes(historySearch.toLowerCase()) ||
      event.type?.toLowerCase().includes(historySearch.toLowerCase()) ||
      event.doctor?.toLowerCase().includes(historySearch.toLowerCase())

    const matchesFilter =
      eventFilter === 'All Events' ||
      event.eventType === eventFilter ||
      (eventFilter === 'Clinical Note' && event.type === 'Clinical Note')

    return matchesSearch && matchesFilter
  })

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

        <div className="history-section">
          <div className="section-header-with-actions">
            <div>
              <h3 className="history-title">Medical History & Timeline</h3>
              <p className="history-subtitle">
                View a chronological timeline of visits, labs, immunizations, surgeries, and
                clinical notes.
              </p>
            </div>
            <button
              type="button"
              className="download-summary-btnn"
              onClick={downloadHistoryTimeline}
            >
              <FaDownload /> Download Timeline
            </button>
          </div>

          <div className="history-header">
            <div className="history-filters">
              <div className="history-search-wrapper">
                <FaSearch className="history-search-icon" />
                <input
                  type="text"
                  className="history-search-input"
                  placeholder="Q Search history..."
                  value={historySearch}
                  onChange={(e) => setHistorySearch(e.target.value)}
                />
              </div>
              <select
                className="history-filter-select"
                value={eventFilter}
                onChange={(e) => setEventFilter(e.target.value)}
              >
                <option>All Events</option>
                <option>Visit</option>
                <option>Lab</option>
                <option>Clinical Note</option>
                <option>Immunization</option>
                <option>Surgery</option>
              </select>
            </div>
          </div>

          <div className="history-timeline">
            <h4 className="timeline-section-title">Timeline</h4>
            {filteredEvents.map((event) => {
              const isExpanded = expandedEvents[event.id]
              const isClinicalNote = event.type === 'Clinical Note'

              return (
                <div key={event.id} className="history-event-card">
                  <div
                    className="event-card-header"
                    onClick={() => toggleEvent(event.id)}
                  >
                    <div className="event-header-left">
                      <span
                        className={`event-type-badge ${
                          event.eventType?.toLowerCase() || event.type?.toLowerCase()
                        }`}
                      >
                        {isClinicalNote ? 'Clinical Note' : event.type}
                      </span>
                      <div className="event-date-time">
                        <span className="event-date">{event.date}</span>
                        {event.time && <span className="event-time">{event.time}</span>}
                      </div>
                    </div>
                    <div className="event-header-right">
                      {isClinicalNote ? (
                        <>
                          <span className="event-note-type">SOAP Note</span>
                          <span className="event-doctor">{event.doctor}</span>
                        </>
                      ) : (
                        <>
                          <span className="event-title">{event.title}</span>
                          {event.doctor && (
                            <span className="event-doctor">{event.doctor}</span>
                          )}
                        </>
                      )}
                      <button className="event-expand-btn">
                        {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="event-card-content">
                      {isClinicalNote && event.soapNotes && (
                        <div className="soap-display">
                          <div className="soap-display-field">
                            <label>Subjective</label>
                            <p>{event.soapNotes.subjective || 'N/A'}</p>
                          </div>
                          <div className="soap-display-field">
                            <label>Objective</label>
                            <p>{event.soapNotes.objective || 'N/A'}</p>
                          </div>
                          <div className="soap-display-field">
                            <label>Assessment</label>
                            <p>{event.soapNotes.assessment || 'N/A'}</p>
                          </div>
                          <div className="soap-display-field">
                            <label>Plan</label>
                            <p>{event.soapNotes.plan || 'N/A'}</p>
                          </div>
                        </div>
                      )}

                      {event.notes && (
                        <div className="event-notes">
                          <label>Notes</label>
                          <p>{event.notes}</p>
                        </div>
                      )}

                      {event.result && (
                        <div className="event-result">
                          <label>Result</label>
                          <p>{event.result}</p>
                        </div>
                      )}

                      {event.vaccine && (
                        <div className="event-vaccine-info">
                          <p>
                            <strong>Vaccine:</strong> {event.vaccine}
                          </p>
                          {event.lot && (
                            <p>
                              <strong>Lot:</strong> {event.lot}
                            </p>
                          )}
                        </div>
                      )}

                      {event.diagnoses && event.diagnoses.length > 0 && (
                        <div className="event-diagnoses">
                          <label>Diagnoses</label>
                          <div className="diagnosis-chips">
                            {event.diagnoses.map((diag, idx) => (
                              <span key={idx} className="diagnosis-chip">
                                {typeof diag === 'string'
                                  ? diag
                                  : `${diag.name} (${diag.code})`}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {event.prescriptions && event.prescriptions.length > 0 && (
                        <div className="event-prescriptions">
                          <label>Prescriptions</label>
                          <div className="prescription-list">
                            {event.prescriptions.map((pres, idx) => (
                              <div key={idx} className="prescription-item">
                                {typeof pres === 'string'
                                  ? pres
                                  : `${pres.name} ${pres.dose || ''} - ${
                                      pres.frequency || ''
                                    } ${
                                      pres.duration ? `for ${pres.duration}` : ''
                                    }`.trim()}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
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
export default PatientHistoryPage