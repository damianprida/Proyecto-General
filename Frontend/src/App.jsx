import { Routes, Route, Navigate } from 'react-router'
import HomeScreen from './Screen/HomeScreen/HomeScreen.jsx'
import LoginScreen from './Screen/LoginScreen/LoginScreen.jsx'
import RegisterScreen from './Screen/RegisterScreen/RegisterScreen.jsx'
import AuthMiddleware from './MiddleWares/AuthMidleeware.jsx'

export default function App() {
  return (
      <Routes>
        <Route path="/" element={<LoginScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/register" element={<RegisterScreen />} />
        <Route element={<AuthMiddleware />}>
          <Route path="/home" element={<HomeScreen />} />
        </Route>
        {/* Cualquier otra URL: en vez de pantalla en blanco, mandamos al login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
  )
}