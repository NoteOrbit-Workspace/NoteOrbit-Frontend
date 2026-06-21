import React, { createContext, useContext, useState, useEffect } from 'react';
import * as api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUser = async () => {
            const token = localStorage.getItem('noteorbit_token');
            if (token) {
                try {
                    const userData = await api.getMe();
                    setUser(userData);
                } catch (err) {
                    console.error("Invalid token:", err);
                    localStorage.removeItem('noteorbit_token');
                }
            }
            setLoading(false);
        };
        loadUser();
    }, []);

    const login = async (email, password) => {
        const data = await api.login(email, password);
        localStorage.setItem('noteorbit_token', data.token);
        setUser(data.user);
    };

    const register = async (name, email, password) => {
        const data = await api.register(name, email, password);
        localStorage.setItem('noteorbit_token', data.token);
        setUser(data.user);
    };

    const logout = () => {
        localStorage.removeItem('noteorbit_token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
