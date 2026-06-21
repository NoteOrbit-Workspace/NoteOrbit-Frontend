import React, { useEffect, useState } from 'react';
import { Command } from 'cmdk';
import { Dialog, Box, Typography, alpha, useTheme } from '@mui/material';
import { Search, FileText, Folder, Moon, Sun, Monitor } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useNotes } from '../store/NotesContext';
import { useThemeMode } from '../store/ThemeContext';
import './CommandPalette.css'; // We will create this for cmdk styles

const CommandPalette = ({ open, setOpen }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const { notes, folders } = useNotes();
    const { mode, setMode } = useThemeMode();

    // Toggle the menu when ⌘K or Ctrl+K is pressed
    useEffect(() => {
        const down = (e) => {
            if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen((open) => !open);
            }
        };

        document.addEventListener('keydown', down);
        return () => document.removeEventListener('keydown', down);
    }, [setOpen]);

    const runCommand = (command) => {
        setOpen(false);
        command();
    };

    return (
        <Dialog
            open={open}
            onClose={() => setOpen(false)}
            fullWidth
            maxWidth="sm"
            PaperProps={{
                sx: {
                    borderRadius: '24px',
                    overflow: 'hidden',
                    backgroundColor: alpha(theme.palette.background.paper, 0.7),
                    backdropFilter: 'blur(32px)',
                    border: `1px solid ${theme.palette.mode === 'dark' ? alpha('#fff', 0.1) : alpha('#000', 0.1)}`,
                    boxShadow: '0 32px 64px -16px rgba(0, 0, 0, 0.2)',
                    m: 2,
                    alignSelf: 'flex-start',
                    mt: '15vh'
                }
            }}
            slotProps={{
                backdrop: {
                    sx: {
                        backdropFilter: 'blur(8px)',
                        backgroundColor: alpha(theme.palette.background.default, 0.4),
                    }
                }
            }}
        >
            <Command label="Global Command Menu" className="cmdk-root" theme={theme.palette.mode}>
                <Box sx={{ display: 'flex', alignItems: 'center', px: 3, borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}` }}>
                    <Search size={20} color={theme.palette.text.secondary} />
                    <Command.Input 
                        placeholder="Search notes, folders, or commands..." 
                        autoFocus
                    />
                </Box>

                <Command.List>
                    <Command.Empty>No results found.</Command.Empty>

                    <Command.Group heading="Notes">
                        {(notes || []).map(note => (
                            <Command.Item 
                                key={note.id} 
                                onSelect={() => runCommand(() => navigate(`/editor/${note.id}`))}
                            >
                                <FileText size={16} />
                                <span>{note.title || 'Untitled Note'}</span>
                            </Command.Item>
                        ))}
                    </Command.Group>

                    <Command.Group heading="Folders">
                        {(folders || []).map(folder => (
                            <Command.Item 
                                key={folder.id} 
                                onSelect={() => runCommand(() => navigate(`/folder/${folder.id}`))}
                            >
                                <Folder size={16} />
                                <span>{folder.name}</span>
                            </Command.Item>
                        ))}
                    </Command.Group>

                    <Command.Group heading="Theme">
                        <Command.Item onSelect={() => runCommand(() => setMode('light'))}>
                            <Sun size={16} />
                            <span>Light Mode</span>
                        </Command.Item>
                        <Command.Item onSelect={() => runCommand(() => setMode('dark'))}>
                            <Moon size={16} />
                            <span>Dark Mode</span>
                        </Command.Item>
                        <Command.Item onSelect={() => runCommand(() => setMode('system'))}>
                            <Monitor size={16} />
                            <span>System Default</span>
                        </Command.Item>
                    </Command.Group>
                </Command.List>
            </Command>
        </Dialog>
    );
};

export default CommandPalette;
