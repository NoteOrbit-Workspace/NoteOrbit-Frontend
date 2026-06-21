import React, { useState } from 'react';
import { Drawer, List, ListItemButton, ListItemIcon, ListItemText, Typography, Box, Divider, Avatar, Button, IconButton, TextField, Dialog, DialogTitle, DialogContent, DialogActions, useTheme } from '@mui/material';
import { LayoutDashboard, FilePlus, Tag, Archive, Calendar, Trash2, LogOut, Folder, FolderPlus, Orbit } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { useNotes } from '../store/NotesContext';
import { useAuth } from '../store/AuthContext';
import { motion } from 'framer-motion';

const drawerWidth = 260;

const SidebarItem = ({ to, icon, label, end, exactMatchPaths }) => {
    const location = useLocation();
    
    let isActive = false;
    if (end || exactMatchPaths?.includes(location.pathname)) {
        isActive = location.pathname === to;
    } else {
        isActive = location.pathname.startsWith(to) && to !== '/';
    }

    // Special case for root '/' to not highlight when on '/editor' or others, handled by exactMatchPaths ideally, but `end` prop handles it.

    return (
        <ListItemButton 
            component={NavLink} 
            to={to} 
            end={end}
            sx={{ 
                mb: 0.5,
                position: 'relative',
                color: isActive ? 'primary.main' : 'text.secondary',
                zIndex: 1,
                borderRadius: '12px',
                '&:hover': {
                    backgroundColor: isActive ? 'transparent' : 'action.hover'
                }
            }}
        >
            {isActive && (
                <Box
                    component={motion.div}
                    layoutId="sidebar-active-pill"
                    sx={{
                        position: 'absolute',
                        top: 0, left: 0, right: 0, bottom: 0,
                        backgroundColor: 'primary.primaryContainer',
                        borderRadius: '12px',
                        zIndex: -1
                    }}
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
            )}
            <ListItemIcon sx={{ minWidth: 40, color: 'inherit', zIndex: 1 }}>{icon}</ListItemIcon>
            <ListItemText primary={label} primaryTypographyProps={{ fontWeight: isActive ? 700 : 500, fontSize: '0.95rem', zIndex: 1 }} />
        </ListItemButton>
    );
};

const Sidebar = () => {
    const { notes, folders, addFolder } = useNotes();
    const { user, logout } = useAuth();
    const [openFolderDialog, setOpenFolderDialog] = useState(false);
    const [newFolderName, setNewFolderName] = useState('');
    const theme = useTheme();
    
    const allTags = (notes || []).flatMap(note => note.tags || []);
    const uniqueTags = [...new Set(allTags)];

    const handleCreateFolder = async () => {
        if (newFolderName.trim()) {
            await addFolder(newFolderName.trim());
            setNewFolderName('');
            setOpenFolderDialog(false);
        }
    };

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: drawerWidth,
                    boxSizing: 'border-box',
                    borderRight: '1px solid',
                    borderColor: 'divider',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    backgroundColor: 'transparent', // Let parent handle background
                },
            }}
        >
            <Box>
                <Box sx={{ p: 3, display: 'flex', alignItems: 'center' }}>
                    <Orbit size={28} color={theme.palette.primary.main} />
                    <Typography variant="h5" sx={{ fontWeight: 800, color: 'primary.main', letterSpacing: '-0.5px', ml: 1.5 }}>
                        NoteOrbit
                    </Typography>
                </Box>
                
                <List sx={{ px: 2 }}>
                    <SidebarItem to="/" end={true} icon={<LayoutDashboard size={20} />} label="All Notes" />
                    <SidebarItem to="/editor" icon={<FilePlus size={20} />} label="New Note" />
                    
                    {/* Folders Section */}
                    <Box sx={{ mt: 2, mb: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 1 }}>
                        <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 'bold' }}>
                            Folders
                        </Typography>
                        <IconButton size="small" onClick={() => setOpenFolderDialog(true)} sx={{ color: 'text.secondary', transition: 'transform 0.2s', '&:hover': { transform: 'scale(1.1)' } }}>
                            <FolderPlus size={18} />
                        </IconButton>
                    </Box>
                    {(folders || []).map(folder => (
                        <SidebarItem key={folder.id} to={`/folder/${folder.id}`} icon={<Folder size={20} />} label={folder.name} />
                    ))}

                    <Divider sx={{ my: 2 }} />

                    <SidebarItem to="/archive" icon={<Archive size={20} />} label="Archive" />
                    <SidebarItem to="/calendar" icon={<Calendar size={20} />} label="Calendar" />
                    <SidebarItem to="/trash" icon={<Trash2 size={20} />} label="Trash" />
                </List>

                {uniqueTags.length > 0 && (
                    <Box sx={{ mt: 2 }}>
                        <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 'bold', mb: 1, display: 'block', px: 3 }}>
                            Tags
                        </Typography>
                        <List disablePadding sx={{ px: 2, maxHeight: '20vh', overflow: 'auto' }}>
                            {uniqueTags.map(tag => (
                                <ListItemButton key={tag} sx={{ mb: 0.5, py: 0.5, color: 'text.secondary', borderRadius: '8px' }}>
                                    <ListItemIcon sx={{ minWidth: 36, color: 'inherit' }}><Tag size={16} /></ListItemIcon>
                                    <ListItemText primary={tag} primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 500 }} />
                                </ListItemButton>
                            ))}
                        </List>
                    </Box>
                )}
            </Box>

            {user && (
                <Box sx={{ p: 2 }}>
                    <Divider sx={{ mb: 2 }} />
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, px: 1 }}>
                        <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', mr: 1.5, fontSize: '1rem', fontWeight: 600 }}>
                            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                        </Avatar>
                        <Box sx={{ overflow: 'hidden' }}>
                            <Typography variant="body2" sx={{ fontWeight: 600, whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                                {user.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                                {user.email}
                            </Typography>
                        </Box>
                    </Box>
                    <Button 
                        fullWidth 
                        variant="outlined" 
                        color="inherit" 
                        startIcon={<LogOut size={18} />}
                        onClick={logout}
                        sx={{ justifyContent: 'flex-start', color: 'text.secondary', borderColor: 'divider', textTransform: 'none', fontWeight: 600, borderRadius: '12px' }}
                    >
                        Sign out
                    </Button>
                </Box>
            )}

            {/* Create Folder Dialog */}
            <Dialog open={openFolderDialog} onClose={() => setOpenFolderDialog(false)} PaperProps={{ sx: { borderRadius: '24px', p: 1 } }}>
                <DialogTitle sx={{ fontWeight: 700 }}>Create New Folder</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Folder Name"
                        fullWidth
                        variant="outlined"
                        value={newFolderName}
                        onChange={(e) => setNewFolderName(e.target.value)}
                        sx={{ mt: 1, '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                    />
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 2 }}>
                    <Button onClick={() => setOpenFolderDialog(false)} sx={{ borderRadius: '100px' }}>Cancel</Button>
                    <Button onClick={handleCreateFolder} variant="contained" disabled={!newFolderName.trim()} sx={{ borderRadius: '100px', px: 3 }}>Create</Button>
                </DialogActions>
            </Dialog>
        </Drawer>
    );
};

export default Sidebar;
