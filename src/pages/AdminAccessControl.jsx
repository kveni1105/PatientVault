import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaShieldAlt,FaArrowLeft, FaSignOutAlt, FaUserPlus, FaEdit, FaTrash, FaTimes, FaExclamationTriangle } from 'react-icons/fa'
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
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import TextField from '@mui/material/TextField'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import FormControlLabel from '@mui/material/FormControlLabel'
import Checkbox from '@mui/material/Checkbox'
import IconButton from '@mui/material/IconButton'
import CircularProgress from '@mui/material/CircularProgress'

const initialUsers = [
  {
    id: 1,
    name: 'Dr. Sarah Smith',
    email: 's.smith@hospital.com',
    role: 'Doctor',
    department: 'Internal Medicine',
    permissions: [],
    status: 'Active'
  },
  {
    id: 2,
    name: 'Dr. John Davis',
    email: 'j.davis@hospital.com',
    role: 'Doctor',
    department: 'Cardiology',
    permissions: [],
    status: 'Active'
  },
  {
    id: 3,
    name: 'Lisa Johnson',
    email: 'l.johnson@hospital.com',
    role: 'Nurse',
    department: '',
    permissions: [],
    status: 'Active'
  },
  {
    id: 4,
    name: 'Mark Wilson',
    email: 'm.wilson@hospital.com',
    role: 'Admin',
    department: '',
    permissions: ['User Management', 'Role Assignment'],
    status: 'Active'
  },
  {
    id: 5,
    name: 'John Anderson',
    email: 'j.anderson@email.com',
    role: 'Patient',
    department: '',
    permissions: [],
    status: 'Active'
  },
]

function AdminAccessControl() {
  const [adminData, setAdminData] = useState(null)
  const [users, setUsers] = useState([])
  const [showEditModal, setShowEditModal] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    department: '',
    permissions: [],
    status: 'Active'
  })

  useEffect(() => {
    const storedAdmin = localStorage.getItem('currentAdmin')
    if (storedAdmin) {
      setAdminData(JSON.parse(storedAdmin))
    } else {
      setAdminData({
        name: 'Mark Wilson',
        email: 'admin@hospital.com',
        initials: 'MW'
      })
    }

    // Load users from localStorage or use initial
    const storedUsers = localStorage.getItem('admin_users')
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers))
    } else {
      setUsers(initialUsers)
      localStorage.setItem('admin_users', JSON.stringify(initialUsers))
    }
  }, [])

  const handleEdit = (user) => {
    setEditingUser(user)
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department || '',
      permissions: user.permissions || [],
      status: user.status
    })
    setShowEditModal(true)
  }

  const handleAdd = () => {
    setEditingUser(null)
    setFormData({
      name: '',
      email: '',
      role: '',
      department: '',
      permissions: [],
      status: 'Active'
    })
    setShowAddModal(true)
  }

  const handleSave = () => {
    if (editingUser) {
      // Update existing user
      const updated = users.map(u => 
        u.id === editingUser.id ? { ...u, ...formData } : u
      )
      setUsers(updated)
      localStorage.setItem('admin_users', JSON.stringify(updated))
      setShowEditModal(false)
    } else {
      // Add new user
      const newUser = {
        id: Date.now(),
        ...formData
      }
      const updated = [...users, newUser]
      setUsers(updated)
      localStorage.setItem('admin_users', JSON.stringify(updated))
      setShowAddModal(false)
    }
    setFormData({
      name: '',
      email: '',
      role: '',
      department: '',
      permissions: [],
      status: 'Active'
    })
  }

  const handleDelete = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      const updated = users.filter(u => u.id !== userId)
      setUsers(updated)
      localStorage.setItem('admin_users', JSON.stringify(updated))
    }
  }

  const togglePermission = (permission) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter(p => p !== permission)
        : [...prev.permissions, permission]
    }))
  }

  if (!adminData) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#f9fafb', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 5 }}>
        <CircularProgress sx={{ color: '#7C6FA8' }} />
        <Typography sx={{ ml: 2, color: '#6b7280' }}>Loading...</Typography>
      </Box>
    )
  }

  const sharedForm = (
    <>
      <TextField label="Full Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} fullWidth margin="normal" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
      <TextField label="Email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} fullWidth margin="normal" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
      <FormControl fullWidth margin="normal" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}>
        <InputLabel>Role</InputLabel>
        <Select value={formData.role} label="Role" onChange={(e) => setFormData({ ...formData, role: e.target.value })}>
          <MenuItem value="">Select role</MenuItem>
          <MenuItem value="Doctor">Doctor</MenuItem>
          <MenuItem value="Nurse">Nurse</MenuItem>
          <MenuItem value="Admin">Admin</MenuItem>
          <MenuItem value="Patient">Patient</MenuItem>
        </Select>
      </FormControl>
      <TextField label="Department" value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} fullWidth margin="normal" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
      <Box sx={{ mt: 2 }}>
        <Typography sx={{ fontSize: '1em', fontWeight: 600, color: '#333', mb: 1 }}>Permissions</Typography>
        {['View', 'Edit', 'Prescribe', 'Admin'].map((perm) => (
          <FormControlLabel key={perm} control={<Checkbox checked={formData.permissions.includes(perm)} onChange={() => togglePermission(perm)} sx={{ color: '#8A6B9D', '&.Mui-checked': { color: '#8A6B9D' } }} />} label={perm} sx={{ fontFamily: "'Inter', sans-serif", fontSize: '0.9em', color: '#333' }} />
        ))}
      </Box>
      <FormControl fullWidth margin="normal" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}>
        <InputLabel>Status</InputLabel>
        <Select value={formData.status} label="Status" onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
          <MenuItem value="Active">Active</MenuItem>
          <MenuItem value="Inactive">Inactive</MenuItem>
        </Select>
      </FormControl>
    </>
  )

  const getRoleBadgeSx = (role) => {
    const map = {
      Doctor: { bgcolor: '#dbeafe', color: '#1e40af' },
      Nurse: { bgcolor: '#fef3c7', color: '#92400e' },
      Admin: { bgcolor: '#f3f0ff', color: '#7C6FA8' },
      Patient: { bgcolor: '#e0e7ff', color: '#4338ca' },
    }
    return { px: 1, py: 0.5, borderRadius: 1, fontSize: '0.8rem', fontWeight: 400, ...(map[role] || { bgcolor: '#f3f3f3', color: '#333' }) }
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#ecebf7', fontFamily: "'Inter', sans-serif" }}>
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
      <Box sx={{ maxWidth: 1400, mx: 'auto', p: { xs: 3, md: 5 } }}>
        <Typography component="h2" sx={{ fontFamily: '"Playfair Display", serif', fontSize: '2rem', fontWeight: 600, color: '#1a1a1a', mb: 0.5 }}>Administration</Typography>
        <Typography sx={{ fontSize: '1rem', color: '#6b7280', mb: 3 }}>System security and audit controls</Typography>

        <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
          <Button component={Link} to="/admin/audit-logs" variant="outlined" sx={{ color: '#7c6fa8', borderColor: '#7c6fa8', '&:hover': { borderColor: '#6a5aa0', color: '#6a5aa0', bgcolor: 'rgba(124,111,168,0.04)' } }}>Audit Logs</Button>
          <Button component={Link} to="/admin/access-control" variant="contained" sx={{ bgcolor: '#7c6fa8', '&:hover': { bgcolor: '#6a5aa0' } }}>Access Control</Button>
          <Button component={Link} to="/admin/master-data" variant="outlined" sx={{ color: '#7c6fa8', borderColor: '#7c6fa8', '&:hover': { borderColor: '#6a5aa0', color: '#6a5aa0', bgcolor: 'rgba(124,111,168,0.04)' } }}>Master Data</Button>
        </Box>

        <Paper sx={{ p: 3,bgcolor:'#ecebf7' }}>
           <Typography variant="h5" fontWeight={600}>
                      Audit Logs <FaShieldAlt/>
                    </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',  gap: 2, mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>

            </Box>
            <Button startIcon={<FaUserPlus />} variant="contained" onClick={handleAdd} sx={{ bgcolor: '#8A6B9D', '&:hover': { bgcolor: '#7A5B8D' }, borderRadius: 1.5, textTransform: 'none' }}>+ Add User</Button>
          </Box>
         <Paper sx={{ borderRadius: 3 }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow >
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Email</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Role</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Department</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Permissions</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map(user => (
                  <TableRow key={user.id} sx={{ '& td': { bgcolor: '#f9f8fc',backgroundColor: '#F2EFFA','& td': {
      borderBottom: '1px solid #DED8F0', // soft purple divider
    },
    transition: 'background-color 0.25s ease',
    '&:hover': {
      backgroundColor: '#E8E3F7',        // slightly darker purple on hover
    }, }}}>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <Box component="span" sx={getRoleBadgeSx(user.role)}>{user.role}</Box>
                    </TableCell>
                    <TableCell>{user.department || '-'}</TableCell>
                    <TableCell>
                      {user.permissions.length > 0 ? user.permissions.map(p => (
                        <Box key={p} component="span" sx={{ px: 1, py: 0.5, borderRadius: 1, fontSize: '0.8rem', bgcolor: '#F3F3F3', color: '#333', mr: 0.5, display: 'inline-block', mb: 0.5 }}>{p}</Box>
                      )) : '-'}
                    </TableCell>
                    <TableCell>
                      <Box component="span" sx={{ px: 1, py: 0.5, borderRadius: 1, fontSize: '0.8rem', fontWeight: 400, bgcolor: user.status === 'Active' ? 'rgba(135,221,118,0.4)' : '#FFF7E6', color: user.status === 'Active' ? '#03861f' : '#FAAD14' }}>{user.status}</Box>
                    </TableCell>
                    <TableCell>
                      <IconButton size="small" onClick={() => handleEdit(user)} sx={{ color: '#333', bgcolor: '#f3f3f3', mr: 0.5, '&:hover': { bgcolor: '#e8e8e8' } }}><FaEdit /></IconButton>
                      <IconButton size="small" onClick={() => handleDelete(user.id)} sx={{ color: '#dc3545', bgcolor: 'transparent', '&:hover': { bgcolor: 'rgba(220,53,69,0.08)' } }}><FaTrash /></IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          </Paper>

          <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: '#e7e9f8', border: '1px solid #FFE5E5' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <FaExclamationTriangle style={{ color: '#DC3545', fontSize: 18 }} />
              <Typography component="h5" sx={{ fontSize: '1.1rem', fontWeight: 700, color: '#da3041', m: 0, fontFamily: "'Playfair Display', serif" }}>Emergency Access</Typography>
            </Box>
            <Typography sx={{ fontSize: '0.82rem', color: '#B03A2E', mb: 1.5, fontFamily: "'Inter', sans-serif" }}>Emergency override allows bypassing normal access controls. All emergency access is logged and requires justification.</Typography>
            <Button variant="contained" size="small" sx={{ bgcolor: '#B03A2E', '&:hover': { bgcolor: '#9A2E22' }, borderRadius: 1.5, textTransform: 'none' }}>Request Override</Button>
          </Paper>
        </Paper>
      </Box>

      <Dialog open={showEditModal} onClose={() => setShowEditModal(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 2.5, boxShadow: '0 4px 8px rgba(0,0,0,0.05)' } }}>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', pb: 2, borderBottom: '1px solid #EEEEEE', fontFamily: "'Inter', sans-serif" }}>
          <Box>
            <Typography component="h3" sx={{ fontSize: '1.2em', fontWeight: 600, color: '#333333', m: 0 }}>Edit User</Typography>
            <Typography sx={{ fontSize: '0.85em', color: '#6C757D', mt: 0.5, m: 0 }}>Update user information and permissions</Typography>
          </Box>
          <IconButton onClick={() => setShowEditModal(false)} size="small" sx={{ color: '#6C757D', '&:hover': { color: '#333' } }}><FaTimes /></IconButton>
        </DialogTitle>
        <DialogContent sx={{ '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#8A6B9D' }, '& .MuiInputLabel-root.Mui-focused': { color: '#8A6B9D' } }}>{sharedForm}</DialogContent>
        <DialogActions sx={{ px: 3, py: 2, borderTop: '1px solid #EEEEEE', gap: 1.5 }}>
          <Button onClick={() => setShowEditModal(false)} variant="outlined" sx={{ color: '#333', borderColor: '#DDDDDD', borderRadius: 1.5, '&:hover': { bgcolor: '#F3F3F3', borderColor: '#DDDDDD' } }}>Cancel</Button>
          <Button variant="contained" onClick={handleSave} sx={{ bgcolor: '#8A6B9D', borderRadius: 1.5, '&:hover': { bgcolor: '#7A5B8D' } }}>Update</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={showAddModal} onClose={() => setShowAddModal(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 2.5, boxShadow: '0 4px 8px rgba(0,0,0,0.05)' } }}>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', pb: 2, borderBottom: '1px solid #EEEEEE', fontFamily: "'Inter', sans-serif" }}>
          <Box>
            <Typography component="h3" sx={{ fontSize: '1.2em', fontWeight: 600, color: '#333333', m: 0 }}>Add New User</Typography>
            <Typography sx={{ fontSize: '0.85em', color: '#6C757D', mt: 0.5, m: 0 }}>Create a new user account with appropriate access</Typography>
          </Box>
          <IconButton onClick={() => setShowAddModal(false)} size="small" sx={{ color: '#6C757D', '&:hover': { color: '#333' } }}><FaTimes /></IconButton>
        </DialogTitle>
        <DialogContent sx={{ '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#8A6B9D' }, '& .MuiInputLabel-root.Mui-focused': { color: '#8A6B9D' } }}>{sharedForm}</DialogContent>
        <DialogActions sx={{ px: 3, py: 2, borderTop: '1px solid #EEEEEE', gap: 1.5 }}>
          <Button onClick={() => setShowAddModal(false)} variant="outlined" sx={{ color: '#333', borderColor: '#DDDDDD', borderRadius: 1.5, '&:hover': { bgcolor: '#F3F3F3', borderColor: '#DDDDDD' } }}>Cancel</Button>
          <Button variant="contained" onClick={handleSave} sx={{ bgcolor: '#8A6B9D', borderRadius: 1.5, '&:hover': { bgcolor: '#7A5B8D' } }}>Create</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default AdminAccessControl