import React, { useRef } from 'react';
import { Button } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';

const GlowButton = ({ children, sx, component = Button, colorStr = '#ffffff', ...props }) => {
    const theme = useTheme();
    const buttonRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!buttonRef.current) return;
        const rect = buttonRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        buttonRef.current.style.setProperty('--x', `${x}px`);
        buttonRef.current.style.setProperty('--y', `${y}px`);
    };

    const Component = component;

    return (
        <Component
            ref={buttonRef}
            onMouseMove={handleMouseMove}
            sx={{
                position: 'relative',
                overflow: 'hidden',
                zIndex: 1,
                transition: 'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: `radial-gradient(circle 100px at var(--x, 50%) var(--y, 50%), ${alpha(colorStr, 0.25)}, transparent 100%)`,
                    opacity: 0,
                    transition: 'opacity 0.3s',
                    zIndex: 0,
                    pointerEvents: 'none'
                },
                '&:hover::before': {
                    opacity: 1,
                },
                '& > *': {
                    zIndex: 1, // Ensure children are above the glow
                },
                ...sx
            }}
            {...props}
        >
            {children}
        </Component>
    );
};

export default GlowButton;
