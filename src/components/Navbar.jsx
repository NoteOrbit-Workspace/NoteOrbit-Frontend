import React, { useState } from 'react';
import { AppBar, Toolbar, Box, IconButton, Typography } from '@mui/material';
import { styled, alpha, useTheme } from '@mui/material/styles';
import { Search, Moon, Sun } from 'lucide-react';
import { useThemeMode } from '../store/ThemeContext';
import CommandPalette from './CommandPalette';

const SearchButton = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: 24, // Pill-shape for MD3
  backgroundColor: theme.palette.mode === 'light' ? alpha(theme.palette.common.black, 0.05) : alpha(theme.palette.common.white, 0.1),
  '&:hover': {
    backgroundColor: theme.palette.mode === 'light' ? alpha(theme.palette.common.black, 0.08) : alpha(theme.palette.common.white, 0.15),
    cursor: 'pointer',
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(1, 2),
  transition: 'all 0.2s ease',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: '40ch',
  },
}));

const CmdKBadge = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'light' ? alpha(theme.palette.common.black, 0.1) : alpha(theme.palette.common.white, 0.15),
  borderRadius: '6px',
  padding: '2px 8px',
  fontSize: '0.75rem',
  fontWeight: 700,
  marginLeft: 'auto',
  color: theme.palette.text.secondary
}));

const Navbar = () => {
    const { mode, toggleTheme } = useThemeMode();
    const theme = useTheme();
    const [cmdOpen, setCmdOpen] = useState(false);
    
    return (
        <>
            <AppBar 
                position="sticky" 
                elevation={0} 
                sx={{ 
                    backgroundColor: alpha(theme.palette.background.default, 0.5),
                    backdropFilter: 'blur(24px)',
                    borderBottom: '1px solid', 
                    borderColor: 'divider', 
                    zIndex: (theme) => theme.zIndex.drawer + 1 
                }}
            >
                <Toolbar sx={{ justifyContent: 'space-between', minHeight: '70px !important' }}>
                    <SearchButton onClick={() => setCmdOpen(true)}>
                        <Search size={18} color={theme.palette.text.secondary} />
                        <Typography variant="body2" sx={{ ml: 1.5, color: 'text.secondary', fontWeight: 500 }}>
                            Search your notes...
                        </Typography>
                        <CmdKBadge>⌘ K</CmdKBadge>
                    </SearchButton>
                    
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <IconButton onClick={toggleTheme} color="inherit" sx={{ ml: 2, backgroundColor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: '12px' }}>
                            {mode === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </IconButton>
                    </Box>
                </Toolbar>
            </AppBar>

            <CommandPalette open={cmdOpen} setOpen={setCmdOpen} />
        </>
    );
};

export default Navbar;
