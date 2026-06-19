import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as api from '../services/api';

const NotesContext = createContext();

export const useNotes = () => useContext(NotesContext);

export const NotesProvider = ({ children }) => {
    const [notes, setNotes] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const loadNotes = async () => {
            const data = await api.fetchNotes();
            setNotes(data);
        };
        loadNotes();
    }, []);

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

    return (
        <NotesContext.Provider value={{ notes, addNote, updateNote, deleteNote, getNote, searchQuery, setSearchQuery }}>
            {children}
        </NotesContext.Provider>
    );
};
