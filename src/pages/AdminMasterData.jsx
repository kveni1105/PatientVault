import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaShieldAlt, FaSignOutAlt, FaPills, FaFileAlt, FaPlus, FaEdit, FaTrash, FaTimes, FaSearch } from 'react-icons/fa'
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
import IconButton from '@mui/material/IconButton'
import CircularProgress from '@mui/material/CircularProgress'

const initialMedicines = [
  {
    id: 1,
    name: 'Metformin',
    genericName: 'Metformin Hydrochloride',
    category: 'Antidiabetic',
    dosageForms: 'Tablet, Extended Release',
    commonDoses: '500mg, 850mg, 1000mg',
    status: 'Active'
  },
  {
    id: 2,
    name: 'Lisinopril',
    genericName: 'Lisinopril',
    category: 'ACE Inhibitor',
    dosageForms: 'Tablet',
    commonDoses: '5mg, 10mg, 20mg, 40mg',
    status: 'Active'
  },
  {
    id: 3,
    name: 'Atorvastatin',
    genericName: 'Atorvastatin Calcium',
    category: 'Statin',
    dosageForms: 'Tablet',
    commonDoses: '10mg, 20mg, 40mg, 80mg',
    status: 'Active'
  },
  {
    id: 4,
    name: 'Ibuprofen',
    genericName: 'Ibuprofen',
    category: 'NSAID',
    dosageForms: 'Capsule, Tablet, Suspension',
    commonDoses: '200mg, 400mg, 600mg, 800mg',
    status: 'Active'
  },
  {
    id: 5,
    name: 'Amoxicillin',
    genericName: 'Amoxicillin',
    category: 'Antibiotic',
    dosageForms: 'Capsule, Tablet, Suspension',
    commonDoses: '250mg, 500mg, 875mg',
    status: 'Active'
  },
]

const initialICDCodes = [
  { id: 1, code: 'E11.9', description: 'Type 2 Diabetes Mellitus without complications', status: 'Active' },
  { id: 2, code: 'E11.65', description: 'Type 2 Diabetes with hyperglycemia', status: 'Active' },
  { id: 3, code: 'E11.22', description: 'Type 2 Diabetes with diabetic chronic kidney disease', status: 'Active' },
  { id: 4, code: 'I10', description: 'Essential (primary) hypertension', status: 'Active' },
  { id: 5, code: 'I11.0', description: 'Hypertensive heart disease with heart failure', status: 'Active' },
  { id: 6, code: 'E78.5', description: 'Hyperlipidemia, unspecified', status: 'Active' },
  { id: 7, code: 'E78.0', description: 'Pure hypercholesterolemia', status: 'Active' },
]

function AdminMasterData() {
  const [adminData, setAdminData] = useState(null)
  const [medicines, setMedicines] = useState([])
  const [icdCodes, setIcdCodes] = useState([])
  const [showEditMedicineModal, setShowEditMedicineModal] = useState(false)
  const [showAddMedicineModal, setShowAddMedicineModal] = useState(false)
  const [editingMedicine, setEditingMedicine] = useState(null)
  const [icdSearch, setIcdSearch] = useState('')
  const [medicineForm, setMedicineForm] = useState({
    name: '',
    genericName: '',
    category: '',
    dosageForms: '',
    commonDoses: '',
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

    // Load medicines from localStorage
    const storedMedicines = localStorage.getItem('admin_medicines')
    if (storedMedicines) {
      setMedicines(JSON.parse(storedMedicines))
    } else {
      setMedicines(initialMedicines)
      localStorage.setItem('admin_medicines', JSON.stringify(initialMedicines))
    }

    // Load ICD codes from localStorage
    const storedICD = localStorage.getItem('admin_icd_codes')
    if (storedICD) {
      setIcdCodes(JSON.parse(storedICD))
    } else {
      setIcdCodes(initialICDCodes)
      localStorage.setItem('admin_icd_codes', JSON.stringify(initialICDCodes))
    }
  }, [])

  const handleEditMedicine = (medicine) => {
    setEditingMedicine(medicine)
    setMedicineForm({
      name: medicine.name,
      genericName: medicine.genericName,
      category: medicine.category,
      dosageForms: medicine.dosageForms,
      commonDoses: medicine.commonDoses,
      status: medicine.status
    })
    setShowEditMedicineModal(true)
  }

  const handleAddMedicine = () => {
    setEditingMedicine(null)
    setMedicineForm({
      name: '',
      genericName: '',
      category: '',
      dosageForms: '',
      commonDoses: '',
      status: 'Active'
    })
    setShowAddMedicineModal(true)
  }

  const handleSaveMedicine = () => {
    if (editingMedicine) {
      // Update existing
      const updated = medicines.map(m => 
        m.id === editingMedicine.id ? { ...m, ...medicineForm } : m
      )
      setMedicines(updated)
      localStorage.setItem('admin_medicines', JSON.stringify(updated))
      setShowEditMedicineModal(false)
    } else {
      // Add new
      const newMedicine = {
        id: Date.now(),
        ...medicineForm
      }
      const updated = [...medicines, newMedicine]
      setMedicines(updated)
      localStorage.setItem('admin_medicines', JSON.stringify(updated))
      setShowAddMedicineModal(false)
    }
    setMedicineForm({
      name: '',
      genericName: '',
      category: '',
      dosageForms: '',
      commonDoses: '',
      status: 'Active'
    })
  }

  const handleDeleteMedicine = (id) => {
    if (window.confirm('Are you sure you want to delete this medicine?')) {
      const updated = medicines.filter(m => m.id !== id)
      setMedicines(updated)
      localStorage.setItem('admin_medicines', JSON.stringify(updated))
    }
  }

  const filteredICDCodes = icdCodes.filter(icd =>
    icd.code.toLowerCase().includes(icdSearch.toLowerCase()) ||
    icd.description.toLowerCase().includes(icdSearch.toLowerCase())
  )

  if (!adminData) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#f9fafb', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 5 }}>
        <CircularProgress sx={{ color: '#7C6FA8' }} />
        <Typography sx={{ ml: 2, color: '#6b7280' }}>Loading...</Typography>
      </Box>
    )
  }

  return (
    <Box sx={{ minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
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
        <Button component={Link} to="/admin/dashboard" sx={{ mb: 3, color: '#7c6fa8', fontSize: '0.95rem', fontWeight: 500, textTransform: 'none', '&:hover': { bgcolor: 'transparent', color: '#6a5aa0' } }}>← Back to Dashboard</Button>
        <Typography component="h2" sx={{ fontFamily: '"Playfair Display", serif', fontSize: '2rem', fontWeight: 600, color: '#1a1a1a', mb: 0.5 }}>Administration</Typography>
        <Typography sx={{ fontSize: '1rem', color: '#6b7280', mb: 3 }}>System security and audit controls</Typography>

        <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
          <Button component={Link} to="/admin/audit-logs" variant="outlined" sx={{ color: '#7c6fa8', borderColor: '#7c6fa8', '&:hover': { borderColor: '#6a5aa0', color: '#6a5aa0', bgcolor: 'rgba(124,111,168,0.04)' } }}>Audit Logs</Button>
          <Button component={Link} to="/admin/access-control" variant="outlined" sx={{ color: '#7c6fa8', borderColor: '#7c6fa8', '&:hover': { borderColor: '#6a5aa0', color: '#6a5aa0', bgcolor: 'rgba(124,111,168,0.04)' } }}>Access Control</Button>
          <Button component={Link} to="/admin/master-data" variant="contained" sx={{ bgcolor: '#7c6fa8', '&:hover': { bgcolor: '#6a5aa0' } }}>Master Data</Button>
        </Box>

        <Paper sx={{ p: 3, borderRadius: 2.5,bgcolor:'#ecebf7', boxShadow: '0 4px 8px rgba(0,0,0,0.05)', mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box sx={{ width: 40, height: 40, bgcolor: '#7C6FA8', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}><FaPills /></Box>
              <Typography component="h4" sx={{ fontFamily: "'Inter', sans-serif", fontSize: '1.1rem', fontWeight: 600, color: '#333333', m: 0 }}>Medicine Formulary</Typography>
            </Box>
            <Button startIcon={<FaPlus />} variant="contained" onClick={handleAddMedicine} sx={{ bgcolor: '#8A6B9D', '&:hover': { bgcolor: '#7A5B8D' }, borderRadius: 1.5, textTransform: 'none' }}>Add Medicine</Button>
          </Box>
<Paper sx={{ borderRadius: 3 }}></Paper>
          <TableContainer>
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow sx={{ bgcolor: '#DCD6F1' }}>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Generic Name</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Category</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Dosage Forms</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Common Doses</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {medicines.map(medicine => (
                  <TableRow key={medicine.id} sx={{ '& td': { borderBottom: '1px solid #bcb8ed', color: '#333333', fontSize: '0.9em' },  '& td': {
      borderBottom: '1px solid #DED8F0', // soft purple divider
    },
    transition: 'background-color 0.25s ease',
    '&:hover': {
      backgroundColor: '#E8E3F7',        // slightly darker purple on hover
    } }}>
                    <TableCell>{medicine.name}</TableCell>
                    <TableCell>{medicine.genericName}</TableCell>
                    <TableCell><Box component="span" sx={{ px: 1, py: 0.5, borderRadius: 1, fontSize: '0.85em', bgcolor: '#f9effc', color: '#ae00ff', border: '1px solid #b086b0' }}>{medicine.category}</Box></TableCell>
                    <TableCell>{medicine.dosageForms}</TableCell>
                    <TableCell>{medicine.commonDoses}</TableCell>
                    <TableCell><Box component="span" sx={{ px: 1, py: 0.5, borderRadius: 1, fontSize: '0.8em', fontWeight: 400, bgcolor: medicine.status === 'Active' ? '#E8F5E9' : '#FFF7E6', color: medicine.status === 'Active' ? '#52C41A' : '#FAAD14' }}>{medicine.status}</Box></TableCell>
                    <TableCell>
                      <IconButton size="small" onClick={() => handleEditMedicine(medicine)} sx={{ color: '#333', bgcolor: '#f3f3f3', mr: 0.5, '&:hover': { bgcolor: '#e8e8e8' } }}><FaEdit /></IconButton>
                      <IconButton size="small" onClick={() => handleDeleteMedicine(medicine.id)} sx={{  color: '#dc3545', bgcolor: 'transparent', '&:hover': { bgcolor: 'rgba(220,53,69,0.08)' } }}><FaTrash /></IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

        <Paper sx={{ p: 3, borderRadius: 2.5,bgcolor:'#ecebf7', boxShadow: '0 4px 8px rgba(0,0,0,0.05)'}}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box sx={{ width: 40, height: 40, bgcolor: '#7C6FA8', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}><FaFileAlt /></Box>
              <Typography component="h4" sx={{ fontFamily: "'Inter', sans-serif", fontSize: '1.1rem', fontWeight: 600, color: '#333333', m: 0 }}>ICD-10 Codes</Typography>
            </Box>
            <TextField size="small" placeholder="Search codes..." value={icdSearch} onChange={(e) => setIcdSearch(e.target.value)} InputProps={{ startAdornment: <InputAdornment position="start"><FaSearch style={{ color: '#6C757D' }} /></InputAdornment> }} sx={{ minWidth: 220, '& .MuiOutlinedInput-root': { borderRadius: 2, borderColor: '#DDDDDD' } }} />
          </Box>
          <TableContainer>
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Code</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Description</TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: '#c9c3ef', color: '#000', fontFamily: "'Playfair Display', serif", fontSize: 14 }}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredICDCodes.map(icd => (
                  <TableRow key={icd.id} sx={{ '& td': { borderBottom: '1px solid #bcb8ed', bgcolor: '#fff', color: '#333333', fontSize: '0.9em' }, '& td': {
      borderBottom: '1px solid #DED8F0', // soft purple divider
    },
    transition: 'background-color 0.25s ease',
    '&:hover': {
      backgroundColor: '#E8E3F7',        // slightly darker purple on hover
    } }}>
                    <TableCell>{icd.code}</TableCell>
                    <TableCell>{icd.description}</TableCell>
                    <TableCell><Box component="span" sx={{ px: 1, py: 0.5, borderRadius: 1, fontSize: '0.8em', fontWeight: 400, bgcolor: icd.status === 'Active' ? '#E8F5E9' : '#FFF7E6', color: icd.status === 'Active' ? '#52C41A' : '#FAAD14' }}>{icd.status}</Box></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>

      <Dialog open={showEditMedicineModal} onClose={() => setShowEditMedicineModal(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 2.5, boxShadow: '0 4px 8px rgba(0,0,0,0.05)' } }}>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', pb: 2, borderBottom: '1px solid #EEEEEE', fontFamily: "'Inter', sans-serif" }}>
          <Box>
            <Typography component="h3" sx={{ fontSize: '1.2em', fontWeight: 600, color: '#333333', m: 0 }}>Edit Medicine</Typography>
            <Typography sx={{ fontSize: '0.85em', color: '#6C757D', mt: 0.5, m: 0 }}>Update medicine information</Typography>
          </Box>
          <IconButton onClick={() => setShowEditMedicineModal(false)} size="small" sx={{ color: '#6C757D' }}><FaTimes /></IconButton>
        </DialogTitle>
        <DialogContent sx={{ '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#8A6B9D' }, '& .MuiInputLabel-root.Mui-focused': { color: '#8A6B9D' } }}>
          <TextField label="Brand Name" value={medicineForm.name} onChange={(e) => setMedicineForm({ ...medicineForm, name: e.target.value })} fullWidth margin="normal" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
          <TextField label="Generic Name" value={medicineForm.genericName} onChange={(e) => setMedicineForm({ ...medicineForm, genericName: e.target.value })} fullWidth margin="normal" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
          <TextField label="Category" value={medicineForm.category} onChange={(e) => setMedicineForm({ ...medicineForm, category: e.target.value })} fullWidth margin="normal" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
          <TextField label="Dosage Forms" value={medicineForm.dosageForms} onChange={(e) => setMedicineForm({ ...medicineForm, dosageForms: e.target.value })} fullWidth margin="normal" placeholder="Tablet, Extended Release" helperText="Separate multiple forms with commas" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
          <TextField label="Common Doses" value={medicineForm.commonDoses} onChange={(e) => setMedicineForm({ ...medicineForm, commonDoses: e.target.value })} fullWidth margin="normal" placeholder="500mg, 850mg, 1000mg" helperText="Separate multiple doses with commas" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
          <FormControl fullWidth margin="normal" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}>
            <InputLabel>Status</InputLabel>
            <Select value={medicineForm.status} label="Status" onChange={(e) => setMedicineForm({ ...medicineForm, status: e.target.value })}>
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="Inactive">Inactive</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2, borderTop: '1px solid #EEEEEE', gap: 1.5 }}>
          <Button onClick={() => setShowEditMedicineModal(false)} variant="outlined" sx={{ color: '#333', borderColor: '#DDDDDD', borderRadius: 1.5, '&:hover': { bgcolor: '#F3F3F3' } }}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveMedicine} sx={{ bgcolor: '#8A6B9D', borderRadius: 1.5, '&:hover': { bgcolor: '#7A5B8D' } }}>Update</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={showAddMedicineModal} onClose={() => setShowAddMedicineModal(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 2.5, boxShadow: '0 4px 8px rgba(0,0,0,0.05)' } }}>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', pb: 2, borderBottom: '1px solid #EEEEEE', fontFamily: "'Inter', sans-serif" }}>
          <Box>
            <Typography component="h3" sx={{ fontSize: '1.2em', fontWeight: 600, color: '#333333', m: 0 }}>Add New Medicine</Typography>
            <Typography sx={{ fontSize: '0.85em', color: '#6C757D', mt: 0.5, m: 0 }}>Add a new medicine to the formulary</Typography>
          </Box>
          <IconButton onClick={() => setShowAddMedicineModal(false)} size="small" sx={{ color: '#6C757D' }}><FaTimes /></IconButton>
        </DialogTitle>
        <DialogContent sx={{ '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#8A6B9D' }, '& .MuiInputLabel-root.Mui-focused': { color: '#8A6B9D' } }}>
          <TextField label="Brand Name" value={medicineForm.name} onChange={(e) => setMedicineForm({ ...medicineForm, name: e.target.value })} fullWidth margin="normal" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
          <TextField label="Generic Name" value={medicineForm.genericName} onChange={(e) => setMedicineForm({ ...medicineForm, genericName: e.target.value })} fullWidth margin="normal" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
          <TextField label="Category" value={medicineForm.category} onChange={(e) => setMedicineForm({ ...medicineForm, category: e.target.value })} fullWidth margin="normal" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
          <TextField label="Dosage Forms" value={medicineForm.dosageForms} onChange={(e) => setMedicineForm({ ...medicineForm, dosageForms: e.target.value })} fullWidth margin="normal" placeholder="Tablet, Extended Release" helperText="Separate multiple forms with commas" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
          <TextField label="Common Doses" value={medicineForm.commonDoses} onChange={(e) => setMedicineForm({ ...medicineForm, commonDoses: e.target.value })} fullWidth margin="normal" placeholder="500mg, 850mg, 1000mg" helperText="Separate multiple doses with commas" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
          <FormControl fullWidth margin="normal" sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}>
            <InputLabel>Status</InputLabel>
            <Select value={medicineForm.status} label="Status" onChange={(e) => setMedicineForm({ ...medicineForm, status: e.target.value })}>
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="Inactive">Inactive</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2, borderTop: '1px solid #EEEEEE', gap: 1.5 }}>
          <Button onClick={() => setShowAddMedicineModal(false)} variant="outlined" sx={{ color: '#333', borderColor: '#DDDDDD', borderRadius: 1.5, '&:hover': { bgcolor: '#F3F3F3' } }}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveMedicine} sx={{ bgcolor: '#8A6B9D', borderRadius: 1.5, '&:hover': { bgcolor: '#7A5B8D' } }}>Add</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default AdminMasterData