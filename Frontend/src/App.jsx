import React from 'react'
import {Routes, Route } from 'react-router'
import HomeScreen from './Screen/HomeScreen/HomeScreen.jsx'
import LoginScreen from './Screen/LoginScreen/LoginScreen.jsx'
import RegisterScreen from './Screen/RegisterScreen/RegisterScreen.jsx'

export default function App() {
  return (
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/register" element={<RegisterScreen />} />
        <Route path="/home" element={<HomeScreen />} />
      </Routes>
  )
}