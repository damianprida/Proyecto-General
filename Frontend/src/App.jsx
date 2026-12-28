import { Routes, Route, Navigate } from 'react-router'
import HomeScreen from './Screen/HomeScreen/HomeScreen.jsx'
import LoginScreen from './Screen/LoginScreen/LoginScreen.jsx'
import RegisterScreen from './Screen/RegisterScreen/RegisterScreen.jsx'
import ResendVerificationEmailScreen from './Screen/ResendVerificationEmailScreen/ResendVerificationEmailScreen.jsx'
import EmailVerifiedScreen from './Screen/EmailVerifiedScreen/EmailVerifiedScreen.jsx'
import ForgotPasswordScreen from './Screen/ForgotPasswordScreen/ForgotPasswordScreen.jsx'
import ResetPasswordScreen from './Screen/ResetPasswordScreen/ResetPasswordScreen.jsx'
import WorkspaceScreen from './Screen/WorkspaceScreen/WorkspaceScreen.jsx'
import CreateWorkspaceScreen from './Screen/CreateWorkspaceScreen/CreateWorkspaceScreen.jsx'
import AuthMiddleware from './MiddleWares/AuthMidleeware.jsx'

export default function App() {
  return (
      <Routes>
        <Route path="/" element={<LoginScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/register" element={<RegisterScreen />} />
        <Route path="/resend-verification-email" element={<ResendVerificationEmailScreen />} />
        <Route path="/email-verified/:verificationToken" element={<EmailVerifiedScreen />} />
        <Route path="/forgot-password" element={<ForgotPasswordScreen />} />
        <Route path="/reset-password/:resetToken" element={<ResetPasswordScreen />} />
        <Route element={<AuthMiddleware />}>
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/workspace/:workspace_id" element={<WorkspaceScreen />} />
          <Route path="/create-workspace" element={<CreateWorkspaceScreen />} />
        </Route>
        {/* Cualquier otra URL: en vez de pantalla en blanco, mandamos al login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
  )
}