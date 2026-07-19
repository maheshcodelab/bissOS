import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout.jsx'
import { AuthLayout } from './components/AuthLayout.jsx'
import { ProtectedRoute } from './components/ProtectedRoute.jsx'
import { BusinessSetup } from './pages/BusinessSetup.jsx'
import { Dashboard } from './pages/Dashboard.jsx'
import { ForgotPassword } from './pages/ForgotPassword.jsx'
import { Login } from './pages/Login.jsx'
import { Register } from './pages/Register.jsx'

function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/business-setup" element={<BusinessSetup />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default App
