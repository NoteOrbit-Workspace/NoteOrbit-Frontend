import { createTheme } from '@mui/material/styles';

export const getTheme = (mode) => createTheme({
    palette: {
        mode,
        primary: {
            main: mode === 'light' ? '#6750A4' : '#D0BCFF', // MD3 Purple
            onPrimary: mode === 'light' ? '#FFFFFF' : '#381E72',
            primaryContainer: mode === 'light' ? '#EADDFF' : '#4F378B',
            onPrimaryContainer: mode === 'light' ? '#21005D' : '#EADDFF',
        },
        secondary: {
            main: mode === 'light' ? '#625B71' : '#CCC2DC',
            secondaryContainer: mode === 'light' ? '#E8DEF8' : '#4A4458',
        },
        background: {
            default: mode === 'light' ? '#FEF7FF' : '#141218',
            paper: mode === 'light' ? '#F3EDF7' : '#2B2930', // Surface Container
        },
        error: {
            main: mode === 'light' ? '#B3261E' : '#F2B8B5',
        }
    },
    typography: {
        fontFamily: 'Inter, sans-serif',
        h1: { fontWeight: 800, fontSize: '2.5rem' },
        h6: { fontWeight: 600 },
        button: { fontWeight: 600, textTransform: 'none' }
    },
    shape: {
        borderRadius: 16, // MD3 standard for cards
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 20,
                    padding: '8px 24px',
                },
                contained: {
                    boxShadow: 'none',
                    '&:hover': {
                        boxShadow: '0px 1px 3px rgba(0,0,0,0.2)',
                    }
                }
            }
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    boxShadow: 'none',
                    border: mode === 'light' ? '1px solid transparent' : '1px solid transparent',
                    backgroundColor: mode === 'light' ? '#F3EDF7' : '#2B2930',
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                        boxShadow: mode === 'light' ? '0px 4px 12px rgba(0,0,0,0.1)' : '0px 4px 12px rgba(0,0,0,0.5)',
                        transform: 'translateY(-2px)'
                    }
                }
            }
        },
        MuiDrawer: {
            styleOverrides: {
                paper: {
                    borderRight: 'none',
                    backgroundColor: mode === 'light' ? '#F3EDF7' : '#2B2930', // Sidebar surface
                }
            }
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: mode === 'light' ? '#FEF7FF' : '#141218',
                    color: mode === 'light' ? '#1C1B1F' : '#E6E1E5',
                    boxShadow: 'none',
                }
            }
        }
    }
});