import React, { useCallback, useState } from 'react';
import { Container, Typography, Box, Paper, IconButton, Button, ToggleButtonGroup, ToggleButton } from '@mui/material';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import format from 'date-fns/format';
import parse from 'date-fns/parse';
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import enUS from 'date-fns/locale/en-US';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useNotes } from '../store/NotesContext';
import { useNavigate } from 'react-router-dom';
import { useTheme, alpha } from '@mui/material/styles';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, List as ListIcon, CalendarDays } from 'lucide-react';
import { motion } from 'framer-motion';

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

const CustomToolbar = (toolbar) => {
    const theme = useTheme();
    const goToBack = () => toolbar.onNavigate('PREV');
    const goToNext = () => toolbar.onNavigate('NEXT');
    const goToCurrent = () => toolbar.onNavigate('TODAY');

    const label = () => format(toolbar.date, 'MMMM yyyy');

    return (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <IconButton 
                    onClick={goToBack} 
                    sx={{ 
                        backgroundColor: alpha(theme.palette.background.paper, 0.6), 
                        border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                        transition: 'transform 0.2s',
                        '&:hover': { transform: 'scale(1.1)', backgroundColor: theme.palette.background.paper }
                    }}
                >
                    <ChevronLeft size={20} />
                </IconButton>
                <Button 
                    onClick={goToCurrent} 
                    variant="outlined" 
                    sx={{ 
                        borderRadius: 100, 
                        px: 3, 
                        fontWeight: 700,
                        backgroundColor: alpha(theme.palette.background.paper, 0.6),
                        borderColor: alpha(theme.palette.divider, 0.5),
                        color: 'text.primary',
                        '&:hover': { backgroundColor: theme.palette.background.paper, borderColor: 'text.primary' }
                    }}
                >
                    Today
                </Button>
                <IconButton 
                    onClick={goToNext} 
                    sx={{ 
                        backgroundColor: alpha(theme.palette.background.paper, 0.6), 
                        border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                        transition: 'transform 0.2s',
                        '&:hover': { transform: 'scale(1.1)', backgroundColor: theme.palette.background.paper }
                    }}
                >
                    <ChevronRight size={20} />
                </IconButton>
            </Box>
            
            <Typography variant="h4" sx={{ fontWeight: 900, color: 'text.primary', letterSpacing: '-1px' }}>
                {label()}
            </Typography>

            <ToggleButtonGroup
                value={toolbar.view}
                exclusive
                onChange={(e, newView) => {
                    if (newView) toolbar.onView(newView);
                }}
                sx={{ 
                    backgroundColor: alpha(theme.palette.background.paper, 0.5), 
                    borderRadius: '100px', 
                    p: 0.5,
                    border: `1px solid ${alpha(theme.palette.divider, 0.5)}`
                }}
            >
                <ToggleButton value="month" sx={{ borderRadius: '100px !important', px: 2, border: 'none', '&.Mui-selected': { backgroundColor: 'primary.main', color: '#fff' } }}>
                    <CalendarDays size={18} style={{ marginRight: 8 }} /> Month
                </ToggleButton>
                <ToggleButton value="week" sx={{ borderRadius: '100px !important', px: 2, border: 'none', '&.Mui-selected': { backgroundColor: 'primary.main', color: '#fff' } }}>
                    <CalendarIcon size={18} style={{ marginRight: 8 }} /> Week
                </ToggleButton>
                <ToggleButton value="agenda" sx={{ borderRadius: '100px !important', px: 2, border: 'none', '&.Mui-selected': { backgroundColor: 'primary.main', color: '#fff' } }}>
                    <ListIcon size={18} style={{ marginRight: 8 }} /> Agenda
                </ToggleButton>
            </ToggleButtonGroup>
        </Box>
    );
};

const CalendarView = () => {
    const { notes = [] } = useNotes();
    const navigate = useNavigate();
    const theme = useTheme();
    const [currentDate, setCurrentDate] = useState(new Date());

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

    const eventStyleGetter = useCallback((event) => {
        const color = event.resource.color;
        const bgColor = color 
            ? (theme.palette.mode === 'dark' ? alpha(color, 0.5) : color) 
            : theme.palette.primary.main;

        return {
            style: {
                backgroundColor: bgColor,
                borderRadius: '100px', // Pill shape for MD3
                padding: '4px 12px',
                color: '#fff',
                border: 'none',
                fontWeight: 600,
                fontSize: '0.85rem',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s',
                '&:hover': {
                    transform: 'scale(1.02)'
                }
            }
        };
    }, [theme]);

    return (
        <Container maxWidth="xl" sx={{ mt: 2, mb: 4, height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column' }}>
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 3, ml: 1, color: 'text.secondary' }}>
                    Reminders Calendar
                </Typography>
            </motion.div>
            
            <motion.div style={{ flexGrow: 1, display: 'flex' }} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.1 }}>
                <Paper 
                    elevation={0} 
                    sx={{ 
                        flexGrow: 1, 
                        p: { xs: 2, md: 4 }, 
                        borderRadius: '32px', 
                        backgroundColor: theme.palette.mode === 'light' ? 'rgba(243, 237, 247, 0.6)' : 'rgba(20, 18, 24, 0.6)',
                        backdropFilter: 'blur(24px)',
                        border: `1px solid ${alpha(theme.palette.divider, 0.3)}`,
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        '& .rbc-calendar': {
                            fontFamily: "'Outfit', sans-serif",
                            border: 'none',
                        },
                        '& .rbc-month-view, & .rbc-time-view, & .rbc-agenda-view': {
                            border: 'none',
                            borderRadius: '24px',
                            overflow: 'hidden',
                            backgroundColor: theme.palette.background.paper,
                            boxShadow: '0 8px 32px rgba(0,0,0,0.05)'
                        },
                        '& .rbc-header': {
                            border: 'none',
                            padding: '16px 0',
                            fontWeight: 800,
                            color: 'text.secondary',
                            textTransform: 'uppercase',
                            fontSize: '0.8rem',
                            letterSpacing: '1px'
                        },
                        '& .rbc-month-row': {
                            borderTop: 'none',
                            borderBottom: `1px solid ${alpha(theme.palette.divider, 0.4)}`,
                        },
                        '& .rbc-day-bg': {
                            borderLeft: `1px solid ${alpha(theme.palette.divider, 0.4)}`,
                            transition: 'background-color 0.2s',
                        },
                        '& .rbc-day-bg:hover': {
                            backgroundColor: alpha(theme.palette.primary.main, 0.03),
                        },
                        '& .rbc-day-bg + .rbc-day-bg': {
                            borderLeft: `1px solid ${alpha(theme.palette.divider, 0.4)}`,
                        },
                        '& .rbc-today': {
                            backgroundColor: alpha(theme.palette.primary.main, 0.08),
                        },
                        '& .rbc-off-range-bg': {
                            backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.01)' : 'rgba(0,0,0,0.01)',
                        },
                        '& .rbc-event': {
                            backgroundColor: 'transparent',
                            padding: 0
                        }
                    }}
                >
                    <Calendar
                        localizer={localizer}
                        events={events}
                        date={currentDate}
                        onNavigate={(date) => setCurrentDate(date)}
                        startAccessor="start"
                        endAccessor="end"
                        style={{ height: '100%' }}
                        onSelectEvent={handleSelectEvent}
                        views={['month', 'week', 'agenda']}
                        eventPropGetter={eventStyleGetter}
                        components={{
                            toolbar: CustomToolbar
                        }}
                    />
                </Paper>
            </motion.div>
        </Container>
    );
};

export default CalendarView;
