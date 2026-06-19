import React from 'react';
import { Drawer, List, ListItemButton, ListItemIcon, ListItemText, Typography, Box } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import ArchiveIcon from '@mui/icons-material/Archive';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import DeleteIcon from '@mui/icons-material/Delete';
import { NavLink } from 'react-router-dom';
import { useNotes } from '../store/NotesContext';

const Sidebar = ({ drawerWidth }) => {
    const { notes } = useNotes();
    const uniqueTags = Array.from(new Set((notes || []).flatMap(note => note.tags || []))).filter(Boolean);

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
            }}
        >
            <Box sx={{ p: 3, pt: 4 }}>
                <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary', mb: 4, letterSpacing: '-0.5px' }}>
                    NoteOrbit
                </Typography>
                
                <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 'bold', mb: 1, display: 'block', px: 1 }}>
                    Menu
                </Typography>
                <List disablePadding>
                    <ListItemButton 
                        component={NavLink} 
                        to="/" 
                        end
                        sx={{ 
                            borderRadius: 2, 
                            mb: 0.5, 
                            color: 'text.secondary',
                            '&.active': { 
                                backgroundColor: 'primary.primaryContainer', 
                                color: 'primary.onPrimaryContainer',
                                '& .MuiListItemIcon-root': { color: 'primary.onPrimaryContainer' }
                            } 
                        }}
                    >
                        <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}><DashboardIcon fontSize="small" /></ListItemIcon>
                        <ListItemText primary="All Notes" primaryTypographyProps={{ fontWeight: 600, fontSize: '0.95rem' }} />
                    </ListItemButton>
                    <ListItemButton 
                        component={NavLink} 
                        to="/editor" 
                        sx={{ 
                            borderRadius: 2, 
                            mb: 0.5,
                            color: 'text.secondary',
                            '&.active': { 
                                backgroundColor: 'primary.primaryContainer', 
                                color: 'primary.onPrimaryContainer',
                                '& .MuiListItemIcon-root': { color: 'primary.onPrimaryContainer' }
                            } 
                        }}
                    >
                        <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}><NoteAddIcon fontSize="small" /></ListItemIcon>
                        <ListItemText primary="New Note" primaryTypographyProps={{ fontWeight: 600, fontSize: '0.95rem' }} />
                    </ListItemButton>
                    <ListItemButton 
                        component={NavLink} 
                        to="/archive" 
                        sx={{ 
                            borderRadius: 2, 
                            mb: 0.5,
                            color: 'text.secondary',
                            '&.active': { 
                                backgroundColor: 'primary.primaryContainer', 
                                color: 'primary.onPrimaryContainer',
                                '& .MuiListItemIcon-root': { color: 'primary.onPrimaryContainer' }
                            } 
                        }}
                    >
                        <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}><ArchiveIcon fontSize="small" /></ListItemIcon>
                        <ListItemText primary="Archive" primaryTypographyProps={{ fontWeight: 600, fontSize: '0.95rem' }} />
                    </ListItemButton>
                    <ListItemButton 
                        component={NavLink} 
                        to="/calendar" 
                        sx={{ 
                            borderRadius: 2, 
                            mb: 0.5,
                            color: 'text.secondary',
                            '&.active': { 
                                backgroundColor: 'primary.primaryContainer', 
                                color: 'primary.onPrimaryContainer',
                                '& .MuiListItemIcon-root': { color: 'primary.onPrimaryContainer' }
                            } 
                        }}
                    >
                        <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}><CalendarMonthIcon fontSize="small" /></ListItemIcon>
                        <ListItemText primary="Calendar" primaryTypographyProps={{ fontWeight: 600, fontSize: '0.95rem' }} />
                    </ListItemButton>
                    <ListItemButton 
                        component={NavLink} 
                        to="/trash" 
                        sx={{ 
                            borderRadius: 2, 
                            color: 'text.secondary',
                            '&.active': { 
                                backgroundColor: 'primary.primaryContainer', 
                                color: 'primary.onPrimaryContainer',
                                '& .MuiListItemIcon-root': { color: 'primary.onPrimaryContainer' }
                            } 
                        }}
                    >
                        <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}><DeleteIcon fontSize="small" /></ListItemIcon>
                        <ListItemText primary="Trash" primaryTypographyProps={{ fontWeight: 600, fontSize: '0.95rem' }} />
                    </ListItemButton>
                </List>

                {uniqueTags.length > 0 && (
                    <Box sx={{ mt: 4 }}>
                        <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 'bold', mb: 1, display: 'block', px: 1 }}>
                            Tags
                        </Typography>
                        <List disablePadding>
                            {uniqueTags.map(tag => (
                                <ListItemButton key={tag} sx={{ borderRadius: 2, mb: 0.5, py: 0.5, color: 'text.secondary' }}>
                                    <ListItemIcon sx={{ minWidth: 36, color: 'inherit' }}><LocalOfferIcon sx={{ fontSize: 16 }} /></ListItemIcon>
                                    <ListItemText primary={tag} primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }} />
                                </ListItemButton>
                            ))}
                        </List>
                    </Box>
                )}
            </Box>
        </Drawer>
    );
};

export default Sidebar;
