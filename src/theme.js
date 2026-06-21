import { createTheme, alpha } from '@mui/material/styles';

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
            default: mode === 'light' ? '#FEF7FF' : '#000000', // Deep pitch black for Android 17 dark mode
            paper: mode === 'light' ? '#F3EDF7' : '#141218', // Surface Container
        },
        error: {
            main: mode === 'light' ? '#B3261E' : '#F2B8B5',
        }
    },
    typography: {
        fontFamily: "'Outfit', sans-serif",
        h1: { fontWeight: 800, fontSize: '2.5rem' },
        h6: { fontWeight: 800 }, // Bolder hierarchy
        button: { fontWeight: 700, textTransform: 'none', letterSpacing: '0.5px' }
    },
    shape: {
        borderRadius: 28, // Android 17 hyper-rounded
    },
    components: {
        MuiButtonBase: {
            defaultProps: {
                disableRipple: false, // Ensure ripple is enabled
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 100, // Pill shape
                    padding: '12px 32px',
                    minHeight: 48, // Touch friendly
                    transition: 'all 0.3s cubic-bezier(0.2, 0, 0, 1)', // Tighter Android spring
                    '&:hover': {
                        transform: 'scale(1.03)'
                    }
                },
                contained: {
                    boxShadow: 'none',
                    '&:hover': {
                        boxShadow: '0px 4px 12px rgba(0,0,0,0.2)',
                    }
                }
            }
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    boxShadow: 'none',
                    border: '1px solid transparent',
                    backgroundColor: mode === 'light' ? '#F3EDF7' : '#2B2930',
                    transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)', // Spring bounce
                    '&:hover': {
                        boxShadow: mode === 'light' ? '0px 4px 16px rgba(0,0,0,0.06)' : '0px 4px 16px rgba(0,0,0,0.4)',
                        transform: 'translateY(-4px) scale(1.01)'
                    }
                }
            }
        },
        MuiListItemButton: {
            styleOverrides: {
                root: {
                    borderRadius: 100, // Pill shape for sidebar items
                    margin: '4px 8px',
                    transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    '&:hover': {
                        transform: 'scale(1.02) translateX(4px)',
                        backgroundColor: mode === 'light' ? 'rgba(103, 80, 164, 0.08)' : 'rgba(208, 188, 255, 0.08)'
                    }
                }
            }
        },
        MuiDrawer: {
            styleOverrides: {
                paper: {
                    borderRight: 'none',
                    backgroundColor: mode === 'light' ? 'rgba(243, 237, 247, 0.8)' : 'rgba(20, 18, 24, 0.8)', // Translucent sidebar
                    backdropFilter: 'blur(16px)',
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