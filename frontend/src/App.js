import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import LoginPage from './code/LoginPage';
import RegisterPage from './code/RegisterPage';
import StudentData from './code/StudentDdata';
import StudentOperations from './code/StudentOperations';
import PredictMarks from './code/Predictmarks';
import DashboardLayout from './code/DashboardLayout';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("access_token")
  );

  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route
          path="/login"
          element={
            !isLoggedIn ? (
              <LoginPage setIsLoggedIn={setIsLoggedIn} />
            ) : (
              <Navigate to="/dashboard" replace />
            )
          }
        />

        {/* Register */}
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Dashboard */}
        <Route
          path="/dashboard"
          element={
            isLoggedIn ? <DashboardLayout /> : <Navigate to="/login" replace />
          }
        >
          <Route path="students" element={<StudentData />} />
          <Route path="operations" element={<StudentOperations />} />
          <Route path="predict" element={<PredictMarks />} />
          <Route index element={<Navigate to="students" replace />} />
        </Route>

        {/* Default */}
        <Route path="/" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
