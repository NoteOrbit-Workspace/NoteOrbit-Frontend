import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import Editor from './pages/Editor';
import CalendarView from './pages/CalendarView';
import { NotesProvider } from './store/NotesContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ThemeModeProvider } from './store/ThemeContext';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

function App() {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <ThemeModeProvider>
        <NotesProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<MainLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="archive" element={<Dashboard showArchived={true} />} />
                <Route path="trash" element={<Dashboard showDeleted={true} />} />
                <Route path="calendar" element={<CalendarView />} />
                <Route path="editor" element={<Editor />} />
                <Route path="editor/:id" element={<Editor />} />
              </Route>
            </Routes>
          </BrowserRouter>
          <ToastContainer position="bottom-right" autoClose={3000} />
        </NotesProvider>
      </ThemeModeProvider>
    </LocalizationProvider>
  );
}

export default App;