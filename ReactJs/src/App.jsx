import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import HomePage from './Home/home.jsx'
import LoginPage from './Home/login.jsx'
import RegisterPage from './Home/register.jsx'
import RegisterInternautePage from './Home/registerInternaute.jsx'
import RegisterPatientPage from './Home/registerPatient.jsx'
import ForgotPasswordPage from './Home/forgotPassword.jsx'
import ResetPasswordPage from './Home/resetPassword.jsx'
import SuperAdminPage from './SuperAdmin/dashboardSuperAdmin.jsx'
import InternautePage from './Internaute/dashboardInternaute.jsx'
import ProfileInternautePage from './Internaute/profileInternaute.jsx'
import PatientPage from './Patient/dashboardPatient.jsx'
import ProfilePatientPage from './Patient/profilePatient.jsx'
import ErrorPage from './Home/error.jsx'

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/registerInternaute" element={<RegisterInternautePage />} />
        <Route path="/registerPatient" element={<RegisterPatientPage />} />
        <Route path="/forgotPassword" element={<ForgotPasswordPage />} />
        <Route path="/resetPassword/:resetToken" element={<ResetPasswordPage />} />
        <Route path="/superAdmin" element={<SuperAdminPage />}>
        </Route>
        <Route path="/internaute" element={<InternautePage />}>
          <Route path="profile" element={<ProfileInternautePage />} />
        </Route>
        <Route path="/patient" element={<PatientPage />}>
          <Route path="profile" element={<ProfilePatientPage />} />
        </Route>
        <Route path="/error" element={<ErrorPage />} />
      </Routes>
    </Router>
  )
}

export default App
