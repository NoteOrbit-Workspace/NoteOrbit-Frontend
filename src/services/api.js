// Mimics a backend API using localStorage
import axios from 'axios';

const API_URL = 'http://localhost:5001/api';

// Set up interceptor to attach JWT token to all requests
axios.interceptors.request.use(config => {
    const token = localStorage.getItem('noteorbit_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// --- Auth Endpoints ---

export const register = async (name, email, password) => {
    const response = await axios.post(`${API_URL}/auth/register`, { name, email, password });
    return response.data;
};

export const login = async (email, password) => {
    const response = await axios.post(`${API_URL}/auth/login`, { email, password });
    return response.data;
};

export const getMe = async () => {
    const response = await axios.get(`${API_URL}/auth/me`);
    return response.data.user;
};

export const forgotPassword = async (email) => {
    const response = await axios.post(`${API_URL}/auth/forgot-password`, { email });
    return response.data;
};

export const resetPassword = async (token, password) => {
    const response = await axios.post(`${API_URL}/auth/reset-password/${token}`, { password });
    return response.data;
};

// --- Note Endpoints ---

export const fetchNotes = async () => {
    try {
        const response = await axios.get(`${API_URL}/notes`);
        return response.data;
    } catch (error) {
        console.error("Error fetching notes:", error);
        return [];
    }
};

export const createNote = async (note) => {
    try {
        const response = await axios.post(`${API_URL}/notes`, note);
        return response.data;
    } catch (error) {
        console.error("Error creating note:", error);
        throw error;
    }
};

export const updateNote = async (id, updatedFields) => {
    try {
        const response = await axios.patch(`${API_URL}/notes/${id}`, updatedFields);
        return response.data;
    } catch (error) {
        console.error("Error updating note:", error);
        throw error;
    }
};

export const deleteNote = async (id) => {
    try {
        await axios.delete(`${API_URL}/notes/${id}`);
        return id;
    } catch (error) {
        console.error("Error deleting note:", error);
        throw error;
    }
};

// --- Folder Endpoints ---

export const fetchFolders = async () => {
    try {
        const response = await axios.get(`${API_URL}/folders`);
        return response.data;
    } catch (error) {
        console.error("Error fetching folders:", error);
        return [];
    }
};

export const createFolder = async (name) => {
    const response = await axios.post(`${API_URL}/folders`, { name });
    return response.data;
};

export const deleteFolder = async (id) => {
    await axios.delete(`${API_URL}/folders/${id}`);
    return id;
};

// --- Upload Endpoints ---

export const uploadImage = async (file) => {
    const formData = new FormData();
    formData.append('image', file);
    const response = await axios.post(`${API_URL}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data.url;
};
