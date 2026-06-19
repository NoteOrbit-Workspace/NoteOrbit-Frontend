import React from 'react';
import { Typography, Container, Box, Button, Paper, InputBase } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import NoteCard from '../components/NoteCard';
import { useNotes } from '../store/NotesContext';
import { toast } from 'react-toastify';
import Masonry from '@mui/lab/Masonry';
import DescriptionIcon from '@mui/icons-material/Description';

const Dashboard = ({ showArchived = false, showDeleted = false }) => {
    const { notes = [], updateNote, deleteNote, searchQuery } = useNotes();
    const navigate = useNavigate();

    const filteredNotes = notes.filter(note => {
        const isNoteArchived = Boolean(note.isArchived);
        const isNoteDeleted = Boolean(note.isDeleted);

        if (showDeleted) {
            if (!isNoteDeleted) return false;
        } else {
            if (isNoteDeleted) return false;
            if (showArchived && !isNoteArchived) return false;
            if (!showArchived && isNoteArchived) return false;
        }

        const query = (searchQuery || '').toLowerCase();
        const matchesTitle = (note.title || '').toLowerCase().includes(query);
        const matchesContent = (note.content || '').toLowerCase().includes(query);
        const matchesTags = Array.isArray(note.tags) && note.tags.some(tag => (tag || '').toLowerCase().includes(query));
        
        return matchesTitle || matchesContent || matchesTags;
    });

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

    const renderMasonry = (notesToRender) => (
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
                />
            ))}
        </Masonry>
    );

    return (
        <Container maxWidth="xl" sx={{ mt: 2, mb: 4 }}>
            {!showArchived && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 6 }}>
                    <Paper 
                        elevation={0}
                        onClick={() => navigate('/editor')}
                        sx={{ 
                            p: '12px 24px', 
                            display: 'flex', 
                            alignItems: 'center', 
                            width: '100%', 
                            maxWidth: 600, 
                            borderRadius: 3,
                            cursor: 'text',
                            border: '1px solid',
                            borderColor: 'divider',
                            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                            transition: 'box-shadow 0.2s ease',
                            '&:hover': { boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }
                        }}
                    >
                        <InputBase
                            sx={{ ml: 1, flex: 1, fontSize: '1.1rem' }}
                            placeholder="Take a note..."
                            inputProps={{ 'aria-label': 'take a note', readOnly: true }}
                        />
                    </Paper>
                </Box>
            )}

            {showArchived && (
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 4, ml: 1, color: 'text.secondary' }}>
                    Archived Notes
                </Typography>
            )}

            {filteredNotes.length === 0 ? (
                <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0.6 }}>
                    <DescriptionIcon sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary">
                        {searchQuery ? "No notes found matching your search." : (showArchived ? "Your archive is empty." : "Notes you add appear here")}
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
        </Container>
    );
};

export default Dashboard;