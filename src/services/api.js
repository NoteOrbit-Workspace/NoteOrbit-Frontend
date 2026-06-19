// Mimics a backend API using localStorage
const STORAGE_KEY = 'noteorbit_notes';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchNotes = async () => {
    await delay(200); // Simulate network latency
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
};

export const createNote = async (note) => {
    await delay(200);
    const notes = await fetchNotes();
    const newNote = { ...note, id: Date.now().toString(), date: new Date().toLocaleDateString() };
    const newNotes = [newNote, ...notes];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newNotes));
    return newNote;
};

export const updateNote = async (id, updatedFields) => {
    await delay(200);
    const notes = await fetchNotes();
    let updatedNote = null;
    const newNotes = notes.map(note => {
        if (note.id === id) {
            updatedNote = { ...note, ...updatedFields, date: new Date().toLocaleDateString() };
            return updatedNote;
        }
        return note;
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newNotes));
    return updatedNote;
};

export const deleteNote = async (id) => {
    await delay(200);
    const notes = await fetchNotes();
    const newNotes = notes.filter(note => note.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newNotes));
    return id;
};
