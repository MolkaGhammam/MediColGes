import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css"; 
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Container } from 'react-bootstrap';
import { ChatContextProvider } from './context/ChatContext';  // Assurez-vous d'importer ChatContextProvider
import HomePage from './Home/home.jsx';
import LoginPage from './Home/login.jsx';
import RegisterPage from './Home/register.jsx';
import Chat from './Home/Chat/Chat.jsx';
import RegisterInternautePage from './Home/registerInternaute.jsx';
import RegisterPatientPage from './Home/registerPatient.jsx';
import ForgotPasswordPage from './Home/forgotPassword.jsx';
import ResetPasswordPage from './Home/resetPassword.jsx';
import SuperAdminPage from './SuperAdmin/dashboardSuperAdmin.jsx';
import InternautePage from './Internaute/dashboardInternaute.jsx';
import ProfileInternautePage from './Internaute/profileInternaute.jsx';
import PatientPage from './Patient/dashboardPatient.jsx';
import ProfilePatientPage from './Patient/profilePatient.jsx';

function App() {
  return (  
    <Router>
        {/* Utilisez ChatContextProvider pour envelopper votre application */}
        <ChatContextProvider>
          <Container>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/registerInternaute" element={<RegisterInternautePage />} />
              <Route path="/registerPatient" element={<RegisterPatientPage />} />
              <Route path="/forgotPassword" element={<ForgotPasswordPage />} />
              <Route path="/resetPassword/:resetToken" element={<ResetPasswordPage />} />
              <Route path="/superAdmin" element={<SuperAdminPage />} />
              <Route path="/internaute" element={<InternautePage />} >
                <Route path="profile" element={<ProfileInternautePage />} />
              </Route>
              <Route path="/patient" element={<PatientPage />} >
                <Route path="profile" element={<ProfilePatientPage />} />
              </Route>
              <Route path="*" element={<h1>Not Found</h1>} />
            </Routes>
          </Container>
        </ChatContextProvider>
    </Router>
  )
}

export default App;
