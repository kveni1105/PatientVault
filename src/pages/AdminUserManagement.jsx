import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaShieldAlt, FaSignOutAlt, FaArrowLeft, FaUserPlus, FaEdit, FaTrash, FaTimes, FaSearch, FaUsers, FaLock, FaStethoscope, FaUser } from 'react-icons/fa'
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
import TextField from '@mui/material/TextField'
import InputAdornment from '@mui/material/InputAdornment'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import FormControlLabel from '@mui/material/FormControlLabel'
import Switch from '@mui/material/Switch'
import Checkbox from '@mui/material/Checkbox'
import IconButton from '@mui/material/IconButton'
import CircularProgress from '@mui/material/CircularProgress'

const initialUsers = [
  {
    id: 1,
    name: 'Dr. Sarah Smith',
    email: 's.smith@hospital.com',
    phone: '+1 234-567-8901',
    role: 'Doctor',
    department: 'Internal Medicine',
    status: 'Active'
  },
  {
    id: 2,
    name: 'Dr. John Davis',
    email: 'j.davis@hospital.com',
    phone: '+1 234-567-8902',
    role: 'Doctor',
    department: 'Cardiology',
    status: 'Active'
  },
  {
    id: 3,
    name: 'Lisa Johnson',
    email: 'l.johnson@hospital.com',
    phone: '+1 234-567-8903',
    role: 'Nurse',
    department: 'Internal Medicine - Ward A',
    status: 'Active'
  },
  {
    id: 4,
    name: 'Mark Wilson',
    email: 'm.wilson@hospital.com',
    phone: '+1 234-567-8904',
    role: 'Admin',
    department: 'Admin',
    status: 'Active'
  },
  {
    id: 5,
    name: 'John Anderson',
    email: 'j.anderson@email.com',
    phone: '+1 234-567-8905',
    role: 'Patient',
    department: 'MRN-001234',
    status: 'Active'
  },
]

function AdminUserManagement() {
  const [adminData, setAdminData] = useState(null)
  const [users, setUsers] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [showEditModal, setShowEditModal] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: '',
    department: '',
    status: 'Active',
    // Doctor specific
    specialization: '',
    licenseNumber: '',
    yearsOfExperience: '',
    assignedHospital: '',
    canSignNotes: true,
    // Patient specific
    mrn: '',
    dob: '',
    gender: '',
    bloodGroup: '',
    address: '',
    emergencyContactName: '',
    emergencyContactRelationship: '',
    emergencyContactPhone: '',
    assignedDoctor: '',
    // Account
    accountStatus: true,
    emailVerified: false,
    password: ''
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

    // Load users from localStorage
    const storedUsers = localStorage.getItem('admin_user_management')
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers))
    } else {
      setUsers(initialUsers)
      localStorage.setItem('admin_user_management', JSON.stringify(initialUsers))
    }
  }, [])

  const isSuperAdmin = () => {
    return adminData?.email?.includes('superadmin') || localStorage.getItem('isSuperAdmin') === 'true'
  }

  const handleEdit = (user) => {
    setEditingUser(user)
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone || '',
      role: user.role,
      department: user.department || '',
      status: user.status,
      specialization: user.specialization || '',
      licenseNumber: user.licenseNumber || '',
      yearsOfExperience: user.yearsOfExperience || '',
      assignedHospital: user.assignedHospital || '',
      canSignNotes: user.canSignNotes !== undefined ? user.canSignNotes : true,
      mrn: user.mrn || '',
      dob: user.dob || '',
      gender: user.gender || '',
      bloodGroup: user.bloodGroup || '',
      address: user.address || '',
      emergencyContactName: user.emergencyContactName || '',
      emergencyContactRelationship: user.emergencyContactRelationship || '',
      emergencyContactPhone: user.emergencyContactPhone || '',
      assignedDoctor: user.assignedDoctor || '',

      accountStatus: user.accountStatus !== undefined ? user.accountStatus : true,
      emailVerified: user.emailVerified !== undefined ? user.emailVerified : false,
      password: ''
    })
    setShowEditModal(true)
  }

  const handleAdd = () => {
    setEditingUser(null)
    setFormData({
      name: '',
      email: '',
      phone: '',
      role: '',
      department: '',
      status: 'Active',
      specialization: '',
      licenseNumber: '',
      yearsOfExperience: '',
      assignedHospital: '',
      canSignNotes: true,
      mrn: '',
      dob: '',
      gender: '',
      bloodGroup: '',
      address: '',
      emergencyContactName: '',
      emergencyContactRelationship: '',
      emergencyContactPhone: '',
      accountStatus: true,
      emailVerified: false,
      password: ''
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
      localStorage.setItem('admin_user_management', JSON.stringify(updated))
      setShowEditModal(false)
    } else {
      // Add new user
      const newUser = {
        id: Date.now(),
        ...formData
      }
      const updated = [...users, newUser]
      setUsers(updated)
      localStorage.setItem('admin_user_management', JSON.stringify(updated))
      setShowAddModal(false)
    }
  }

  const handleDelete = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      const updated = users.filter(u => u.id !== userId)
      setUsers(updated)
      localStorage.setItem('admin_user_management', JSON.stringify(updated))
    }
  }

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.role.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getRoleOptions = () => {
    if (isSuperAdmin()) {
      return ['Doctor', 'Nurse', 'Patient', 'Admin']
    }
    return ['Doctor', 'Nurse', 'Patient']
  }

  const getRoleBadgeSx = (role) => {
    const map = {
      Doctor: { bgcolor: '#dbeafe', color: '#1e40af' },
      Nurse: { bgcolor: '#fef3c7', color: '#92400e' },
      Admin: { bgcolor: '#f3f0ff', color: '#7C6FA8' },
      Patient: { bgcolor: '#e0e7ff', color: '#4338ca' },
    }
    return { px: 1, py: 0.5, borderRadius: 1.5, fontSize: '0.85rem', fontWeight: 500, ...(map[role] || { bgcolor: '#f3f3f3', color: '#333' }) }
  }

  if (!adminData) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#ecebf7', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 5 }}>
        <CircularProgress sx={{ color: '#7C6FA8' }} />
        <Typography sx={{ ml: 2, color: '#6b7280' }}>Loading...</Typography>
      </Box>
    )
  }
const doctorsList = users.filter(user => user.role === 'Doctor')

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#ecebf7', fontFamily: "'Inter', sans-serif" }}>
   <Box component="header" sx={{ bgcolor: '#fff', borderBottom: '1px solid #e5e7eb' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 2.5, px: { xs: 3, md: 5 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ width: 48, height: 48, background: 'linear-gradient(135deg, #7C6FA8 0%, #9B8BC5 100%)', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 24 }}>
              <FaShieldAlt />
            </Box>
            <Box>
              <Typography component="h1" sx={{ fontFamily: '"Playfair Display", serif', fontSize: 22, fontWeight: 600, color: '#1a1a1a', m: 0 }}>Administration Portal</Typography>
              <Typography sx={{ fontSize: '0.9rem', color: '#6b7280', mt: 0.25, m: 0 }}>System Management & Security</Typography>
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

      <Box sx={{ maxWidth: 1400, mx: 'auto', p: { xs: 3, md: 5 } }}>
        <Button component={Link} to="/admin/dashboard" startIcon={<FaArrowLeft />} sx={{ mb: 3, color: '#7c6fa8', fontSize: '0.95rem', fontWeight: 500, textTransform: 'none', '&:hover': { bgcolor: 'transparent', color: '#6a5aa0' } }}>Back to Dashboard</Button>
        <Typography component="h2" sx={{ fontFamily: '"Playfair Display", serif', fontSize: '2rem', fontWeight: 600, color: '#1a1a1a', mb: 0.5 }}>User Management</Typography>
        <Typography sx={{ fontSize: '1rem', color: '#6b7280', mb: 3 }}>Manage system users and their access permission</Typography>

        <Paper sx={{ p: 3, borderRadius: 2.5, boxShadow: '0 2px 8px rgba(0,0,0,0.05)',bgcolor:'#ecebf7' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box sx={{ width: 44, height: 44, bgcolor: '#7C6FA8', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}><FaUsers /></Box>
              <Typography component="h4" sx={{ fontFamily: "'Inter', sans-serif", fontSize: '1.3rem', fontWeight: 600, color: '#1f2937', m: 0 }}>System Users</Typography>
            </Box>
            <Button startIcon={<FaUserPlus />} variant="contained" onClick={handleAdd} sx={{ background: 'linear-gradient(135deg, #7C6FA8 0%, #9B8BC5 100%)', borderRadius: 2, fontWeight: 500, '&:hover': { background: 'linear-gradient(135deg, #6a5aa0 0%, #8a7bb5 100%)' } }}>Add User</Button>
          </Box>
          <TextField fullWidth size="small" placeholder="Search users by name, email, or role..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} InputProps={{ startAdornment: <InputAdornment position="start"><FaSearch style={{ color: '#9ca3af' }} /></InputAdornment> }} sx={{ mb: 3, '& .MuiOutlinedInput-root': { borderRadius: 2, borderColor: '#d1d5db' } }} />
          <TableContainer>
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Email</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Phone</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Role</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Department/Info</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredUsers.map(user => (
                  <TableRow key={user.id} sx={{ '& td': { borderBottom: '1px solid #bcb8ed', color: '#333333', fontSize: '0.9em' } , '& td': {
      borderBottom: '1px solid #DED8F0', // soft purple divider
    },
    transition: 'background-color 0.25s ease',
    '&:hover': {
      backgroundColor: '#E8E3F7',        // slightly darker purple on hover
    }}}>
                    <TableCell sx={{ fontWeight: 500 }}>{user.name}</TableCell>
                    <TableCell sx={{ color: '#6b7280' }}>{user.email}</TableCell>
                    <TableCell sx={{ color: '#6b7280' }}>{user.phone}</TableCell>
                    <TableCell><Box component="span" sx={getRoleBadgeSx(user.role)}>{user.role}</Box></TableCell>
<TableCell sx={{ color: '#6b7280' }}>
  {user.role === 'Patient'
    ? user.assignedDoctor || '-'
    : user.department || '-'}
</TableCell>

                    <TableCell><Box component="span" sx={{ px: 1, py: 0.5, borderRadius: 1.5, fontSize: '0.85rem', fontWeight: 500, bgcolor: user.status === 'Active' ? '#d1fae5' : '#fee2e2', color: user.status === 'Active' ? '#065f46' : '#991b1b' }}>{user.status}</Box></TableCell>
                    <TableCell>
                      <IconButton size="small" onClick={() => handleEdit(user)} sx={{ color: '#6b7280', bgcolor: '#f3f4f6', mr: 0.5, '&:hover': { bgcolor: '#e5e7eb' } }}><FaEdit /></IconButton>
                      <IconButton size="small" onClick={() => handleDelete(user.id)} sx={{ color: '#dc2626', bgcolor: '#fee2e2', '&:hover': { bgcolor: '#fecaca' } }}><FaTrash /></IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>

      <Dialog open={showEditModal || showAddModal} onClose={() => { setShowEditModal(false); setShowAddModal(false) }} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 2.5, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', maxHeight: '90vh' } }}>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', pb: 2, borderBottom: '1px solid #e5e7eb', bgcolor: '#fff', fontFamily: "'Inter', sans-serif" }}>
          <Box>
            <Typography component="h3" sx={{ fontSize: '1.5rem', fontWeight: 600, color: '#1f2937', m: 0 }}>{editingUser ? 'Edit User' : 'Add New User'}</Typography>
            <Typography sx={{ fontSize: '0.9rem', color: '#6b7280', mt: 0.5, m: 0, fontFamily: "'Georgia', serif" }}>{editingUser ? 'Update user information and permissions' : 'Create a new user account with appropriate access'}</Typography>
          </Box>
          <IconButton onClick={() => { setShowEditModal(false); setShowAddModal(false) }} size="small" sx={{ color: '#fa4c4c', '&:hover': { color: '#1f2937' } }}><FaTimes /></IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#7C6FA8' }, '& .MuiInputLabel-root.Mui-focused': { color: '#7C6FA8' } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}><FaLock style={{ color: '#7c6fa8' }} /><Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Basic Information</Typography></Box>
          <TextField label="Full Name *" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} fullWidth margin="dense" />
          <TextField label="Email Address *" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} fullWidth margin="dense" />
          <TextField label="Phone Number *" type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} fullWidth margin="dense" />
          <FormControl fullWidth margin="dense">
            <InputLabel>Role *</InputLabel>
            <Select value={formData.role} label="Role *" onChange={(e) => setFormData({ ...formData, role: e.target.value })}>
              <MenuItem value="">Select role</MenuItem>
              {getRoleOptions().map(role => <MenuItem key={role} value={role}>{role}</MenuItem>)}
            </Select>
            {!isSuperAdmin() && <Typography variant="caption" sx={{ color: '#6b7280', display: 'block', mt: 0.5 }}>Only Super Admin can create Admin users.</Typography>}
          </FormControl>
          <FormControlLabel control={<Switch checked={formData.accountStatus} onChange={(e) => setFormData({ ...formData, accountStatus: e.target.checked })} color="primary" />} label="Account Status" sx={{ mt: 1 }} />
          <FormControlLabel control={<Checkbox checked={formData.emailVerified} onChange={(e) => setFormData({ ...formData, emailVerified: e.target.checked })} sx={{ color: '#7C6FA8', '&.Mui-checked': { color: '#7C6FA8' } }} />} label="Email Verified" />
          <TextField label="Password" type="password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} fullWidth margin="dense" placeholder={editingUser ? 'Leave blank to keep current' : 'Set password'} />

          {formData.role === 'Doctor' && (
            <Box sx={{ mt: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}><FaStethoscope style={{ color: '#7c6fa8' }} /><Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Doctor Information</Typography></Box>
              <TextField label="Specialization" value={formData.specialization} onChange={(e) => setFormData({ ...formData, specialization: e.target.value })} fullWidth margin="dense" />
              <TextField label="Department" value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} fullWidth margin="dense" />
              <TextField label="License Number" value={formData.licenseNumber} onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })} fullWidth margin="dense" />
              <TextField label="Years of Experience" type="number" value={formData.yearsOfExperience} onChange={(e) => setFormData({ ...formData, yearsOfExperience: e.target.value })} fullWidth margin="dense" />
              <TextField label="Assigned Hospital / Facility" value={formData.assignedHospital} onChange={(e) => setFormData({ ...formData, assignedHospital: e.target.value })} fullWidth margin="dense" />
              <FormControlLabel control={<Switch checked={formData.canSignNotes} onChange={(e) => setFormData({ ...formData, canSignNotes: e.target.checked })} color="primary" />} label="Can Sign Clinical Notes" sx={{ mt: 1 }} />
            </Box>
          )}

          {formData.role === 'Patient' && (
            <Box sx={{ mt: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}><FaUser style={{ color: '#7c6fa8' }} /><Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Patient Information</Typography></Box>
              <TextField label="Medical Record Number (MRN)" value={formData.mrn} onChange={(e) => setFormData({ ...formData, mrn: e.target.value })} fullWidth margin="dense" placeholder="Auto-generated if left empty" />
              <TextField label="Date of Birth" type="date" value={formData.dob} onChange={(e) => setFormData({ ...formData, dob: e.target.value })} fullWidth margin="dense" InputLabelProps={{ shrink: true }} />
              <FormControl fullWidth margin="dense">
                <InputLabel>Gender</InputLabel>
                <Select value={formData.gender} label="Gender" onChange={(e) => setFormData({ ...formData, gender: e.target.value })}>
                  <MenuItem value="">Select gender</MenuItem>
                  <MenuItem value="Male">Male</MenuItem>
                  <MenuItem value="Female">Female</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth margin="dense">
                <InputLabel>Blood Group</InputLabel>
                <Select value={formData.bloodGroup} label="Blood Group" onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}>
                  <MenuItem value="">Select blood group</MenuItem>
                  <MenuItem value="A+">A+</MenuItem>
                  <MenuItem value="A-">A-</MenuItem>
                  <MenuItem value="B+">B+</MenuItem>
                  <MenuItem value="B-">B-</MenuItem>
                  <MenuItem value="AB+">AB+</MenuItem>
                  <MenuItem value="AB-">AB-</MenuItem>
                  <MenuItem value="O+">O+</MenuItem>
                  <MenuItem value="O-">O-</MenuItem>
                </Select>
              </FormControl>
              <TextField label="Address" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} fullWidth margin="dense" multiline rows={3} placeholder="Complete address" />
                <FormControl fullWidth margin="dense">
  <InputLabel>Assigned Doctor</InputLabel>
  <Select
    value={formData.assignedDoctor}
    label="Assigned Doctor"
    onChange={(e) =>
      setFormData({ ...formData, assignedDoctor: e.target.value })
    }
  >
    <MenuItem value="">Select doctor</MenuItem>
    {doctorsList.map(doc => (
      <MenuItem key={doc.id} value={doc.name}>
        {doc.name}
      </MenuItem>
    ))}
  </Select>
</FormControl>

              <TextField label="Emergency Contact Name" value={formData.emergencyContactName} onChange={(e) => setFormData({ ...formData, emergencyContactName: e.target.value })} fullWidth margin="dense" placeholder="Contact name" />
              <TextField label="Relationship" value={formData.emergencyContactRelationship} onChange={(e) => setFormData({ ...formData, emergencyContactRelationship: e.target.value })} fullWidth margin="dense" placeholder="Spouse, Parent, etc." />
              <TextField label="Emergency Contact Phone" type="tel" value={formData.emergencyContactPhone} onChange={(e) => setFormData({ ...formData, emergencyContactPhone: e.target.value })} fullWidth margin="dense" placeholder="+1 234-567-8900" />
              <Box sx={{ mt: 2, p: 1.5, bgcolor: '#f4f0ff', borderRadius: 2, fontSize: '0.9rem', color: '#4a3d8f' }}>ℹ️ Note: Clinical data is entered only by medical staff</Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2, borderTop: '1px solid #e5e7eb', gap: 1.5 }}>
          <Button onClick={() => { setShowEditModal(false); setShowAddModal(false) }} variant="outlined" sx={{ color: '#7C6FA8', borderColor: '#7C6FA8', borderRadius: 1.5, fontFamily: "'Playfair Display', serif", '&:hover': { bgcolor: '#f9fafb', borderColor: '#7C6FA8' } }}>Cancel</Button>
          <Button variant="contained" onClick={handleSave} sx={{ background: 'linear-gradient(135deg, #7C6FA8 0%, #9B8BC5 100%)', borderRadius: 1.5, fontFamily: "'Playfair Display', serif", '&:hover': { background: 'linear-gradient(135deg, #6a5aa0 0%, #8a7bb5 100%)' } }}>{editingUser ? 'Update User' : 'Create User'}</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default AdminUserManagement