import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import ChangePassword from './pages/ChangePassword'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import DoctorDashboard from './pages/DoctorDashboard'
import SchedulePage from './pages/SchedulePage'
import PatientsPage from './pages/PatientsPage'
import PatientDetailPage from './pages/PatientDetailPage'
import DoctorEditProfile from "./pages/DoctorEditProfile";
import NursePatientsPage from './pages/NursePatientsPage'
import NurseLabEntryPage from './pages/NurseLabEntryPage'
import PatientDashboard from './pages/PatientDashboard'
import PatientMedicalHistory from './pages/PatientMedicalHistory'
import PatientMedicalVisits from './pages/PatientMedicalVisits'
import PatientLabResults from './pages/PatientLabResults'
import PatientImmunizations from './pages/PatientImmunizations'
import PatientSurgicalHistory from './pages/PatientSurgicalHistory'
import AdminDashboard from './pages/AdminDashboard'
import DoctorDetail from './pages/DoctorDetail'
import AdminAuditLogs from './pages/AdminAuditLogs'
import AdminAccessControl from './pages/AdminAccessControl'
import AdminMasterData from './pages/AdminMasterData'
import AdminUserManagement from './pages/AdminUserManagement'
import ContactAdministrator from './pages/ContactAdministrator'
import PatientClinicalNotesPage from './pages/PatientClinicalNotesPage'
import PatientHistoryPage from './pages/PatientHistoryPage'
import PatientLabResultsPage from './pages/PatientLabResultsPage'
import VerifyOTP from './pages/Verify'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/roles" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/doctor/:doctorId/dashboard" element={<DoctorDashboard />} />
        <Route path="/doctor/:doctorId/schedule" element={<SchedulePage />} />
        <Route path="/doctor/:doctorId/patients" element={<PatientsPage />} />
        <Route path="/doctor/:doctorId/patient/:patientId/clinical-notes" element={<PatientClinicalNotesPage />} />
        <Route path="/doctor/:doctorId/patient/:patientId" element={<PatientDetailPage />} />
        <Route path="/nurse/patients" element={<NursePatientsPage />} />
        <Route path="/nurse/patient/:patientId/lab-entry" element={<NurseLabEntryPage />} />
        <Route path="/doctor/:id" element={<DoctorDetail />} />
<Route path="/doctor/:doctorId/edit-profile" element={<DoctorEditProfile />} />
        <Route path="/patient/dashboard" element={<PatientDashboard />} />
        <Route path="/patient/medical-history" element={<PatientMedicalHistory />} />
          <Route path="/doctor/:doctorId/patient/:patientId/history" element={<PatientHistoryPage />} />
        <Route path="/doctor/:doctorId/patient/:patientId/lab-results" element={<PatientLabResultsPage />} />
        <Route path="/patient/medical-visits" element={<PatientMedicalVisits />} />
        <Route path="/patient/lab-results" element={<PatientLabResults />} />
        <Route path="/patient/immunizations" element={<PatientImmunizations />} />
        <Route path="/patient/surgical-history" element={<PatientSurgicalHistory />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/audit-logs" element={<AdminAuditLogs />} />
        <Route path="/admin/access-control" element={<AdminAccessControl />} />
        <Route path="/admin/master-data" element={<AdminMasterData />} />
        <Route path="/admin/user-management" element={<AdminUserManagement />} />
        <Route path="/contact-admin/:role" element={<ContactAdministrator />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App