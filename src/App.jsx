import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BackgroundMesh from './components/BackgroundMesh';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import Editor from './pages/Editor';
import CalendarView from './pages/CalendarView';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import ProtectedRoute from './components/ProtectedRoute';
import { NotesProvider } from './store/NotesContext';
import { AuthProvider } from './store/AuthContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ThemeModeProvider } from './store/ThemeContext';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

function App() {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <ThemeModeProvider>
        <AuthProvider>
          <NotesProvider>
            <BrowserRouter>
              <BackgroundMesh />
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password/:token" element={<ResetPassword />} />
                
                {/* Protected Routes */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/" element={<MainLayout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="archive" element={<Dashboard showArchived={true} />} />
                    <Route path="trash" element={<Dashboard showDeleted={true} />} />
                    <Route path="folder/:folderId" element={<Dashboard />} />
                    <Route path="calendar" element={<CalendarView />} />
                    <Route path="editor" element={<Editor />} />
                    <Route path="editor/:id" element={<Editor />} />
                  </Route>
                </Route>
              </Routes>
            </BrowserRouter>
            <ToastContainer position="bottom-right" autoClose={3000} />
          </NotesProvider>
        </AuthProvider>
      </ThemeModeProvider>
    </LocalizationProvider>
  );
}

export default App;