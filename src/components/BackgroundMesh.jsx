import React from 'react';
import { Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';

const BackgroundMesh = () => {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';

    return (
        <Box
            sx={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: -1,
                overflow: 'hidden',
                background: isDark 
                    ? 'linear-gradient(to bottom right, #000000, #0a0a0a)' 
                    : 'linear-gradient(to bottom right, #fbfbfb, #f3f3f3)',
                '&::before, &::after': {
                    content: '""',
                    position: 'absolute',
                    width: '200vw',
                    height: '200vh',
                    top: '-50vh',
                    left: '-50vw',
                    zIndex: -1,
                    opacity: isDark ? 0.4 : 0.6,
                    background: isDark 
                        ? 'radial-gradient(circle at 50% 50%, rgba(145, 114, 240, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(82, 196, 240, 0.1) 0%, transparent 40%)'
                        : 'radial-gradient(circle at 50% 50%, rgba(208, 188, 255, 0.4) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(141, 205, 255, 0.3) 0%, transparent 40%)',
                    animation: 'meshDrift 20s infinite alternate ease-in-out',
                },
                '&::after': {
                    animationDuration: '25s',
                    animationDirection: 'alternate-reverse',
                    background: isDark
                        ? 'radial-gradient(circle at 20% 80%, rgba(255, 180, 171, 0.1) 0%, transparent 40%)'
                        : 'radial-gradient(circle at 20% 80%, rgba(255, 180, 171, 0.3) 0%, transparent 40%)',
                },
                '@keyframes meshDrift': {
                    '0%': { transform: 'translate(0, 0) scale(1)' },
                    '50%': { transform: 'translate(-5%, 5%) scale(1.05)' },
                    '100%': { transform: 'translate(5%, -5%) scale(1)' }
                }
            }}
        />
    );
};

export default BackgroundMesh;
