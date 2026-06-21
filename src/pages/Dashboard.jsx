import React from 'react';
import { motion } from 'framer-motion';
import { Typography, Container, Box, Button, Paper, InputBase, Fab } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import NoteCard from '../components/NoteCard';
import { useNotes } from '../store/NotesContext';
import { toast } from 'react-toastify';
import Masonry from '@mui/lab/Masonry';
import { FileText, Plus } from 'lucide-react';
import GlowButton from '../components/GlowButton';

const Dashboard = ({ showArchived = false, showDeleted = false }) => {
    const { notes = [], folders = [], updateNote, deleteNote, searchQuery } = useNotes();
    const navigate = useNavigate();
    const { folderId } = useParams();

    const filteredNotes = notes.filter(note => {
        const isNoteArchived = Boolean(note.isArchived);
        const isNoteDeleted = Boolean(note.isDeleted);

        if (showDeleted) {
            if (!isNoteDeleted) return false;
        } else {
            if (isNoteDeleted) return false;
            if (showArchived && !isNoteArchived) return false;
            if (!showArchived && isNoteArchived) return false;
            if (folderId && note.folderId !== folderId) return false;
        }

        const query = (searchQuery || '').toLowerCase();
        const matchesTitle = (note.title || '').toLowerCase().includes(query);
        const matchesContent = (note.content || '').toLowerCase().includes(query);
        const matchesTags = Array.isArray(note.tags) && note.tags.some(tag => (tag || '').toLowerCase().includes(query));
        
        return matchesTitle || matchesContent || matchesTags;
    });

    const activeFolder = folderId ? folders.find(f => f.id === folderId) : null;

    const handleDelete = (id) => {
        if (showDeleted) {
            deleteNote(id);
            toast.info("Note permanently deleted.");
        } else {
            updateNote(id, { isDeleted: true });
            toast.info("Note moved to Trash.");
        }
    };

    const handleRestore = (note) => {
        updateNote(note.id, { isDeleted: false });
        toast.success("Note restored.");
    };

    const handleArchiveToggle = (note) => {
        const newStatus = !note.isArchived;
        updateNote(note.id, { isArchived: newStatus });
        toast.success(newStatus ? "Note archived." : "Note unarchived.");
    };

    const handlePinToggle = (note) => {
        updateNote(note.id, { isPinned: !note.isPinned });
    };

    const pinnedNotes = filteredNotes.filter(note => note.isPinned);
    const unpinnedNotes = filteredNotes.filter(note => !note.isPinned);

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 40, scale: 0.95 },
        show: { 
            opacity: 1, 
            y: 0, 
            scale: 1,
            transition: { type: 'spring', stiffness: 300, damping: 24 } 
        }
    };

    const renderMasonry = (notesToRender) => (
        <motion.div variants={containerVariants} initial="hidden" animate="show">
            <Masonry columns={{ xs: 1, sm: 2, md: 3, lg: 4 }} spacing={3}>
            {notesToRender.map((note) => (
                <NoteCard 
                    key={note.id}
                    title={note.title} 
                    content={note.content} 
                    date={note.date} 
                    tags={note.tags}
                    isArchived={note.isArchived}
                    isPinned={note.isPinned}
                    isDeleted={note.isDeleted}
                    dueDate={note.dueDate}
                    color={note.color}
                    onArchiveToggle={() => handleArchiveToggle(note)}
                    onPinToggle={() => handlePinToggle(note)}
                    onRestore={() => handleRestore(note)}
                    onEdit={() => navigate(`/editor/${note.id}`)}
                    onDelete={() => handleDelete(note.id)}
                    variants={itemVariants}
                />
            ))}
            </Masonry>
        </motion.div>
    );

    return (
        <Container maxWidth="xl" sx={{ mt: 2, mb: 4, position: 'relative', minHeight: '80vh' }}>
            {showArchived && (
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 4, ml: 1, color: 'text.secondary' }}>
                    Archived Notes
                </Typography>
            )}

            {activeFolder && (
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 4, ml: 1, color: 'text.primary' }}>
                    {activeFolder.name}
                </Typography>
            )}

            {filteredNotes.length === 0 ? (
                <Box 
                    component={motion.div}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    sx={{ mt: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0.8 }}
                >
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <FileText size={120} color="currentColor" strokeWidth={1} style={{ marginBottom: '24px', opacity: 0.5 }} />
                    </motion.div>
                    <Typography variant="h5" color="text.secondary" fontWeight={600}>
                        {searchQuery ? "No notes found matching your search." : (showArchived ? "Your archive is empty." : (activeFolder ? "This folder is empty." : "Your beautiful thoughts go here."))}
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mt: 1, opacity: 0.6 }}>
                        {!searchQuery && !showArchived && !activeFolder && "Click the New Note button below to get started."}
                    </Typography>
                </Box>
            ) : (
                <Box>
                    {pinnedNotes.length > 0 && (
                        <Box sx={{ mb: 4 }}>
                            <Typography variant="overline" sx={{ ml: 2, mb: 2, display: 'block', fontWeight: 700, color: 'text.secondary' }}>
                                Pinned
                            </Typography>
                            {renderMasonry(pinnedNotes)}
                        </Box>
                    )}
                    
                    {pinnedNotes.length > 0 && unpinnedNotes.length > 0 && (
                        <Typography variant="overline" sx={{ ml: 2, mb: 2, display: 'block', fontWeight: 700, color: 'text.secondary' }}>
                            Others
                        </Typography>
                    )}
                    
                    {unpinnedNotes.length > 0 && renderMasonry(unpinnedNotes)}
                </Box>
            )}

            <GlowButton
                component={Fab}
                variant="extended" 
                color="primary" 
                aria-label="add" 
                onClick={() => navigate('/editor')}
                sx={{ 
                    position: 'fixed', 
                    bottom: 32, 
                    right: 32,
                    px: 3,
                    py: 3,
                    borderRadius: 100,
                    boxShadow: '0px 4px 20px rgba(103, 80, 164, 0.4)',
                    '&:hover': {
                        transform: 'scale(1.05) translateY(-4px)',
                        boxShadow: '0px 8px 32px rgba(103, 80, 164, 0.6)'
                    }
                }}
            >
                <Plus size={20} style={{ marginRight: 8 }} />
                New Note
            </GlowButton>
        </Container>
    );
};

export default Dashboard;