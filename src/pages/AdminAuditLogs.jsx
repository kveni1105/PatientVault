import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  FaShieldAlt,
  FaSignOutAlt,
  FaEye,
  FaEdit,
  FaExclamationTriangle,
  FaClock,
  FaArrowLeft
} from 'react-icons/fa'

import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import FormControl from '@mui/material/FormControl'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import InputLabel from '@mui/material/InputLabel'
import CircularProgress from '@mui/material/CircularProgress'

/* 🔹 ACTION COLOR MAPPING */
const getActionStyle = (action) => {
  const a = action.toLowerCase()

  if (a.includes('clinical')) {
    return { bg: '#EAF7F1', text: '#2E7D5B', iconBg: '#CDEDE0' }
  }
  if (a.includes('lab')) {
    return { bg: '#EEF2FB', text: '#3F51B5', iconBg: '#DDE3F7' }
  }
  if (a.includes('view')) {
    return { bg: '#F4F0FA', text: '#7C6FA8', iconBg: '#E6DFF5' }
  }
  return { bg: '#FFF4E5', text: '#9A5B00', iconBg: '#FFE2B8' }
}

function AdminAuditLogs() {
  const [adminData, setAdminData] = useState(null)
  const [auditLogs, setAuditLogs] = useState([])
  const [filterUser, setFilterUser] = useState('All Users')

  useEffect(() => {
    const stored = localStorage.getItem('currentAdmin')
    setAdminData(
      stored
        ? JSON.parse(stored)
        : { name: 'Mark Wilson', email: 'admin@hospital.com', initials: 'MW' }
    )
    loadAuditLogs()
  }, [])

  const loadAuditLogs = () => {
    const logs = []
    const patients = {
      1: { name: 'John Anderson', mrn: 'MRN-789456' },
      2: { name: 'Emily Martinez', mrn: 'MRN-456123' },
    }

    Object.keys(patients).forEach((id) => {
      const notes = JSON.parse(
        localStorage.getItem(`patient_${id}_clinical_notes`) || '[]'
      )
      notes.forEach((n) => {
        logs.push({
          timestamp: `${n.date} ${n.time || '09:00'}`,
          user: n.doctor || 'Doctor',
          action: 'Added Clinical Note',
          icon: 'edit',
          patient: `${patients[id].name} (${patients[id].mrn})`,
          details: n.soapNotes?.assessment || 'Clinical note added',
        })
      })

      const labs = JSON.parse(
        localStorage.getItem(`patient_${id}_lab_results`) || '[]'
      )
      labs.forEach((l) => {
        logs.push({
          timestamp: `${l.date} 10:30`,
          user: 'Nurse',
          action: 'Updated Lab Results',
          icon: 'edit',
          patient: `${patients[id].name} (${patients[id].mrn})`,
          details: l.panelName,
        })
      })
    })

    setAuditLogs(logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)))
  }

  const getIcon = (type) =>
    type === 'view' ? <FaEye /> : type === 'edit' ? <FaEdit /> : <FaExclamationTriangle />

  const users = ['All Users', ...new Set(auditLogs.map((l) => l.user))]

  if (!adminData) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <CircularProgress sx={{ color: '#7C6FA8' }} />
      </Box>
    )
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#ecebf7' }}>
      {/* HEADER */}
      <Box component="header" sx={{ bgcolor: '#fff', borderBottom: '1px solid #e5e7eb' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 2.5, px: { xs: 3, md: 5 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75 }}>
            <Box sx={{ width: 44, height: 44, bgcolor: '#8b79c8', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 22 }}>
              <FaShieldAlt/>
            </Box>
            <Box>
              <Typography component="h1" sx={{ fontFamily: '"Playfair Display", serif', fontSize: 22, fontWeight: 600, color: '#1a1a1a', m: 0 }}>Administration Portal</Typography>
              <Typography sx={{ fontFamily: '"Georgia", serif', fontSize: '0.9rem', color: '#6b7280', mt: 0.25, m: 0 }}>Audit And System Monitoring</Typography>
            </Box>
          </Box>
          <Button component={Link} to="/login" startIcon={<FaSignOutAlt />} variant="contained" sx={{ py: 1, px: 2.25, borderRadius: 2, fontSize: 14, bgcolor: '#7c6fa8', '&:hover': { bgcolor: '#6a5aa0' } }}>Sign Out</Button>
       </Box>
         <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75, py: 1.75, px: { xs: 3, md: 5 }, bgcolor: '#fafafa', borderTop: '1px solid #e5e7eb' }}>
                 <Box sx={{ width: 40, height: 40, bgcolor: '#e3e1ed', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '"Playfair Display", serif', fontSize: '0.75rem', fontWeight: 500 }}>{adminData.initials}</Box>
                 <Box sx={{ flex: 1 }}>
                   <Typography component="h2" sx={{ m: 0, fontFamily: '"Playfair Display", serif', fontSize: '1rem', fontWeight: 500 }}>{adminData.name}</Typography>
                   <Typography sx={{ fontSize: '0.85rem', color: '#6b7280' }}>{adminData.email}</Typography>
                 </Box>
               </Box>
      </Box>
       <Button component={Link} to="/admin/dashboard" startIcon={<FaArrowLeft />}
      sx={{ m: 2, color: '#7c6fa8', textTransform: 'none' }}>
      Back to Dashboard
    </Button>
    
      {/* CONTENT */}
      <Box sx={{ maxWidth: 1400, mx: 'auto', p: 5 }}>
        <Typography component="h2" sx={{ fontFamily: '"Playfair Display", serif', fontSize: '2rem', fontWeight: 600, color: '#1a1a1a', mb: 0.5 }}>Administration</Typography>
                <Typography sx={{ fontSize: '1rem', color: '#6b7280', mb: 3 }}>System security and audit controls</Typography>
                <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
          <Button component={Link} to="/admin/audit-logs" variant="contained" sx={{ bgcolor: '#7c6fa8', '&:hover': { bgcolor: '#6a5aa0' } }}>Audit Logs</Button>
          <Button component={Link} to="/admin/access-control" variant="outlined" sx={{ color: '#7c6fa8', borderColor: '#7c6fa8', '&:hover': { borderColor: '#6a5aa0', color: '#6a5aa0', bgcolor: 'rgba(124,111,168,0.04)' } }}>Access Control</Button>
          <Button component={Link} to="/admin/master-data" variant="outlined" sx={{ color: '#7c6fa8', borderColor: '#7c6fa8', '&:hover': { borderColor: '#6a5aa0', color: '#6a5aa0', bgcolor: 'rgba(124,111,168,0.04)' } }}>Master Data</Button>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3,mt:5 }}>
         <Typography variant="h5" fontWeight={600}>
            Audit Logs <FaClock/>
          </Typography>

          <FormControl size="small" sx={{ minWidth: 180 }}>
            <InputLabel>User</InputLabel>
            <Select value={filterUser} label="User" onChange={(e) => setFilterUser(e.target.value)}>
              {users.map((u) => (
                <MenuItem key={u} value={u}>
                  {u}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Paper sx={{ borderRadius: 3 }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#DCD6F1' }}>
                  <TableCell>Time</TableCell>
                  <TableCell>User</TableCell>
                  <TableCell>Action</TableCell>
                  <TableCell>Patient</TableCell>
                  <TableCell>Details</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {auditLogs
                  .filter((l) => filterUser === 'All Users' || l.user === filterUser)
                  .slice(0, 10)
                  .map((log, i) => {
                    const style = getActionStyle(log.action)
                    return (
                      <TableRow key={i} sx={{ bgcolor: '#f9f8fc',backgroundColor: '#F2EFFA',          // light purple for every row
    '& td': {
      borderBottom: '1px solid #DED8F0', // soft purple divider
    },
    transition: 'background-color 0.25s ease',
    '&:hover': {
      backgroundColor: '#E8E3F7',        // slightly darker purple on hover
    }, }}>
                        <TableCell>{log.timestamp}</TableCell>
                        <TableCell>{log.user}</TableCell>
                        <TableCell>
                          <Box
                            sx={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 1,
                              px: 1.5,
                              py: 0.75,
                              borderRadius: 2,
                              bgcolor: style.bg,
                              color: style.text,
                            }}
                          >
                            <Box
                              sx={{
                                width: 26,
                                height: 26,
                                borderRadius: '50%',
                                bgcolor: style.iconBg,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              {getIcon(log.icon)}
                            </Box>
                            {log.action}
                          </Box>
                        </TableCell>
                        <TableCell>{log.patient}</TableCell>
                        <TableCell>{log.details}</TableCell>
                      </TableRow>
                    )
                  })}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>
    </Box>
  )
}

export default AdminAuditLogs
