import React, { useState } from 'react';
import { Container, Box, Typography, TextField, Button, Paper } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import * as api from '../services/api';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await api.forgotPassword(email);
            toast.success(res.message);
            setSuccess(true);
        } catch (err) {
            toast.error(err.response?.data?.error || 'Failed to request password reset');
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
                
                {success ? (
                    <Box sx={{ mt: 4, mb: 4 }}>
                        <Typography variant="h6" color="success.main" sx={{ mb: 2, fontWeight: 700 }}>
                            Reset Link Generated!
                        </Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                            Please check your backend terminal for the password reset link (since this is a mock email setup).
                        </Typography>
                        <Button 
                            component={Link} 
                            to="/login" 
                            variant="outlined" 
                            size="large" 
                            sx={{ borderRadius: 2, py: 1.5, fontWeight: 600 }}
                        >
                            Return to Login
                        </Button>
                    </Box>
                ) : (
                    <>
                        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                            Enter your email address and we'll send you a link to reset your password.
                        </Typography>

                        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                            <TextField 
                                label="Email Address" 
                                variant="outlined" 
                                fullWidth 
                                required 
                                type="email"
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                            />
                            <Button 
                                type="submit" 
                                variant="contained" 
                                size="large" 
                                disabled={loading}
                                sx={{ mt: 2, borderRadius: 2, py: 1.5, fontWeight: 600 }}
                            >
                                {loading ? 'Sending...' : 'Send Reset Link'}
                            </Button>
                        </Box>
                    </>
                )}

                <Typography variant="body2" sx={{ mt: 4 }}>
                    Remembered your password? <Link to="/login" style={{ color: '#6750A4', fontWeight: 600, textDecoration: 'none' }}>Back to login</Link>
                </Typography>
            </Paper>
        </Container>
    );
};

export default ForgotPassword;
