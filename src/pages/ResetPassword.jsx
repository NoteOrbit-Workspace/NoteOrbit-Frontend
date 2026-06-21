import React, { useState } from 'react';
import { Container, Box, Typography, TextField, Button, Paper } from '@mui/material';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import * as api from '../services/api';

const ResetPassword = () => {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { token } = useParams();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            return toast.error("Passwords do not match");
        }
        
        setLoading(true);
        try {
            const res = await api.resetPassword(token, password);
            toast.success(res.message);
            navigate('/login');
        } catch (err) {
            toast.error(err.response?.data?.error || 'Failed to reset password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="sm" sx={{ mt: 10 }}>
            <Paper elevation={3} sx={{ p: 5, borderRadius: 4, textAlign: 'center' }}>
                <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, color: 'primary.main' }}>
                    NoteOrbit
                </Typography>
                
                <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                    Create a new password for your account.
                </Typography>

                <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <TextField 
                        label="New Password" 
                        variant="outlined" 
                        fullWidth 
                        required 
                        type="password"
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                    />
                    <TextField 
                        label="Confirm New Password" 
                        variant="outlined" 
                        fullWidth 
                        required 
                        type="password"
                        value={confirmPassword} 
                        onChange={(e) => setConfirmPassword(e.target.value)} 
                    />
                    <Button 
                        type="submit" 
                        variant="contained" 
                        size="large" 
                        disabled={loading}
                        sx={{ mt: 2, borderRadius: 2, py: 1.5, fontWeight: 600 }}
                    >
                        {loading ? 'Updating...' : 'Update Password'}
                    </Button>
                </Box>

                <Typography variant="body2" sx={{ mt: 4 }}>
                    <Link to="/login" style={{ color: '#6750A4', fontWeight: 600, textDecoration: 'none' }}>Back to login</Link>
                </Typography>
            </Paper>
        </Container>
    );
};

export default ResetPassword;
