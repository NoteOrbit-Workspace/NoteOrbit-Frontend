import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Paper, Container } from '@mui/material';
import { useAuth } from '../store/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { Orbit } from 'lucide-react';
import { alpha, useTheme } from '@mui/material/styles';

const Register = () => {
    const theme = useTheme();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(name, email, password);
            navigate('/');
        } catch (err) {
            toast.error(err.response?.data?.error || 'Registration failed');
        }
    };

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', width: '100vw', overflow: 'hidden' }}>
            {/* Left Side - Brand Presentation */}
            <Box sx={{ 
                flex: 1, 
                display: { xs: 'none', md: 'flex' }, 
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'flex-start',
                p: 10,
                position: 'relative'
            }}>
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                        <Orbit size={48} color={theme.palette.primary.main} />
                        <Typography variant="h2" sx={{ fontWeight: 900, ml: 2, letterSpacing: '-1px' }}>
                            NoteOrbit
                        </Typography>
                    </Box>
                    <Typography variant="h4" sx={{ fontWeight: 400, color: 'text.secondary', lineHeight: 1.4, maxWidth: '500px' }}>
                        Join us and start organizing your thoughts beautifully.
                    </Typography>
                </motion.div>
            </Box>

            {/* Right Side - Form */}
            <Box sx={{ 
                flex: 1, 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center',
                p: { xs: 2, md: 4 }
            }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.5, type: 'spring' }}
                    style={{ width: '100%', maxWidth: '440px' }}
                >
                    <Paper elevation={0} sx={{ 
                        p: { xs: 4, md: 6 }, 
                        borderRadius: '32px', 
                        backgroundColor: theme.palette.mode === 'dark' ? alpha('#141218', 0.6) : alpha('#ffffff', 0.6),
                        backdropFilter: 'blur(40px)',
                        border: `1px solid ${theme.palette.mode === 'light' ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.05)'}`,
                        boxShadow: '0 24px 48px -12px rgba(0, 0, 0, 0.1)',
                    }}>
                        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, display: { md: 'none' } }}>
                            NoteOrbit
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                            Create an account
                        </Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                            Enter your details to get started.
                        </Typography>

                        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                            <TextField 
                                label="Full Name" 
                                variant="outlined" 
                                fullWidth 
                                required 
                                value={name} 
                                onChange={(e) => setName(e.target.value)} 
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '16px' } }}
                            />
                            <TextField 
                                label="Email Address" 
                                variant="outlined" 
                                fullWidth 
                                required 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '16px' } }}
                            />
                            <TextField 
                                label="Password" 
                                type="password" 
                                variant="outlined" 
                                fullWidth 
                                required 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '16px' } }}
                            />
                            
                            <Button 
                                type="submit" 
                                variant="contained" 
                                size="large" 
                                sx={{ mt: 2, borderRadius: '100px', py: 1.5, fontWeight: 700, boxShadow: '0 8px 16px rgba(103, 80, 164, 0.25)' }}
                            >
                                Sign Up
                            </Button>
                        </Box>

                        <Typography variant="body2" sx={{ mt: 4, textAlign: 'center' }}>
                            Already have an account? <Link to="/login" style={{ color: theme.palette.primary.main, fontWeight: 700, textDecoration: 'none' }}>Sign In</Link>
                        </Typography>
                    </Paper>
                </motion.div>
            </Box>
        </Box>
    );
};

export default Register;
