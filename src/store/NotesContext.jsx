import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as api from '../services/api';
import { useAuth } from './AuthContext';

const NotesContext = createContext();

export const useNotes = () => useContext(NotesContext);

export const NotesProvider = ({ children }) => {
    const [notes, setNotes] = useState([]);
    const [folders, setFolders] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        const loadData = async () => {
            if (user) {
                const [notesData, foldersData] = await Promise.all([
                    api.fetchNotes(),
                    api.fetchFolders()
                ]);
                setNotes(notesData);
                setFolders(foldersData);
            } else {
                setNotes([]);
                setFolders([]);
            }
        };
        loadData();
    }, [user]);

    const addNote = async (note) => {
        const newNote = await api.createNote(note);
        setNotes((prevNotes) => [newNote, ...prevNotes]);
    };

    const updateNote = async (id, updatedFields) => {
        const updatedNote = await api.updateNote(id, updatedFields);
        setNotes((prevNotes) => prevNotes.map(note => note.id === id ? updatedNote : note));
    };

    const deleteNote = async (id) => {
        await api.deleteNote(id);
        setNotes((prevNotes) => prevNotes.filter(note => note.id !== id));
    };

    const getNote = useCallback((id) => {
        return notes.find(note => note.id === id);
    }, [notes]);

    const addFolder = async (name) => {
        const newFolder = await api.createFolder(name);
        setFolders((prev) => [newFolder, ...prev]);
        return newFolder;
    };

    const removeFolder = async (id) => {
        await api.deleteFolder(id);
        setFolders((prev) => prev.filter(f => f.id !== id));
    };

    return (
        <NotesContext.Provider value={{ 
            notes, addNote, updateNote, deleteNote, getNote, 
            searchQuery, setSearchQuery,
            folders, addFolder, removeFolder
        }}>
            {children}
        </NotesContext.Provider>
    );
};
