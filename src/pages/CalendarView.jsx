import React from 'react';
import { Container, Typography, Box, Paper } from '@mui/material';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import format from 'date-fns/format';
import parse from 'date-fns/parse';
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import enUS from 'date-fns/locale/en-US';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useNotes } from '../store/NotesContext';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';

const locales = {
    'en-US': enUS,
};

const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek,
    getDay,
    locales,
});

const CalendarView = () => {
    const { notes = [] } = useNotes();
    const navigate = useNavigate();
    const theme = useTheme();

    // Only get notes that have a due date and are not archived/deleted
    const events = notes
        .filter(note => note.dueDate && !note.isArchived && !note.isDeleted)
        .map(note => ({
            id: note.id,
            title: note.title || 'Untitled Note',
            start: new Date(note.dueDate),
            end: new Date(note.dueDate),
            allDay: true,
            resource: note,
        }));

    const handleSelectEvent = (event) => {
        navigate(`/editor/${event.id}`);
    };

    return (
        <Container maxWidth="xl" sx={{ mt: 2, mb: 4, height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h5" sx={{ fontWeight: 800, mb: 3, ml: 1, color: 'text.secondary' }}>
                Reminders Calendar
            </Typography>
            <Paper 
                elevation={2} 
                sx={{ 
                    flexGrow: 1, 
                    p: 2, 
                    borderRadius: 3, 
                    overflow: 'hidden',
                    // Custom styles to make react-big-calendar look modern and match theme
                    '& .rbc-calendar': {
                        fontFamily: 'Inter, sans-serif',
                        border: 'none',
                    },
                    '& .rbc-month-view': {
                        border: 'none',
                    },
                    '& .rbc-header': {
                        border: 'none',
                        borderBottom: `1px solid ${theme.palette.divider}`,
                        padding: '10px 0',
                        fontWeight: 600,
                        color: 'text.secondary',
                    },
                    '& .rbc-month-row': {
                        borderTop: 'none',
                        borderBottom: `1px solid ${theme.palette.divider}`,
                    },
                    '& .rbc-day-bg': {
                        borderLeft: `1px solid ${theme.palette.divider}`,
                    },
                    '& .rbc-day-bg + .rbc-day-bg': {
                        borderLeft: `1px solid ${theme.palette.divider}`,
                    },
                    '& .rbc-event': {
                        backgroundColor: 'primary.main',
                        borderRadius: 1,
                        border: 'none',
                        p: '2px 6px',
                        fontWeight: 500,
                        fontSize: '0.8rem',
                    },
                    '& .rbc-today': {
                        backgroundColor: 'primary.primaryContainer',
                        color: 'primary.onPrimaryContainer',
                    },
                    '& .rbc-off-range-bg': {
                        backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                    },
                    '& .rbc-toolbar button': {
                        color: 'text.primary',
                        borderColor: 'divider',
                    },
                    '& .rbc-toolbar button:active, & .rbc-toolbar button.rbc-active': {
                        backgroundColor: 'primary.primaryContainer',
                        color: 'primary.onPrimaryContainer',
                        borderColor: 'primary.main',
                        boxShadow: 'none',
                    },
                    '& .rbc-toolbar button:hover': {
                        backgroundColor: 'action.hover',
                    }
                }}
            >
                <Calendar
                    localizer={localizer}
                    events={events}
                    startAccessor="start"
                    endAccessor="end"
                    style={{ height: '100%' }}
                    onSelectEvent={handleSelectEvent}
                    views={['month', 'week', 'agenda']}
                />
            </Paper>
        </Container>
    );
};

export default CalendarView;
