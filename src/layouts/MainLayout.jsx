import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Box } from '@mui/material';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { AnimatePresence, motion } from 'framer-motion';

const drawerWidth = 260;

const pageVariants = {
    initial: { opacity: 0, scale: 0.98, y: 15, filter: 'blur(8px)' },
    in: { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' },
    out: { opacity: 0, scale: 1.02, y: -15, filter: 'blur(8px)' }
};

const pageTransition = {
    type: 'spring',
    stiffness: 300,
    damping: 24,
    mass: 0.8
};

const MainLayout = () => {
    const location = useLocation();

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: 'transparent' }}>
            <Sidebar drawerWidth={drawerWidth} />
            <Box component="main" sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', width: `calc(100% - ${drawerWidth}px)` }}>
                <Navbar />
                <Box sx={{ flexGrow: 1, overflowX: 'hidden' }}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial="initial"
                            animate="in"
                            exit="out"
                            variants={pageVariants}
                            transition={pageTransition}
                            style={{ minHeight: '100%' }}
                        >
                            <Outlet />
                        </motion.div>
                    </AnimatePresence>
                </Box>
            </Box>
        </Box>
    );
};

export default MainLayout;
