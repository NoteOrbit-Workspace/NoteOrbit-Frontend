import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, Typography, IconButton, Box, CardActions, Chip, Tooltip, LinearProgress } from '@mui/material';
import { Edit3, Trash2, Archive, ArchiveRestore, Pin, PinOff, Calendar, RotateCcw, XCircle } from 'lucide-react';
import { useTheme, alpha } from '@mui/material/styles';

const NoteCard = forwardRef(({ title, content, date, tags = [], isArchived, isPinned, isDeleted, dueDate, color, onEdit, onDelete, onArchiveToggle, onPinToggle, onRestore, ...props }, ref) => {
    const theme = useTheme();
    
    // Determine background style
    const bgColor = color 
        ? (theme.palette.mode === 'dark' ? alpha(color, 0.15) : alpha(color, 0.3)) 
        : (theme.palette.mode === 'dark' ? alpha('#141218', 0.4) : alpha('#f3edf7', 0.4));

    // Parse Checklists
    const checkedMatch = (content || '').match(/<li data-list="checked">/g);
    const uncheckedMatch = (content || '').match(/<li data-list="unchecked">/g);
    const checkedCount = checkedMatch ? checkedMatch.length : 0;
    const uncheckedCount = uncheckedMatch ? uncheckedMatch.length : 0;
    const totalChecklistItems = checkedCount + uncheckedCount;
    const progress = totalChecklistItems > 0 ? (checkedCount / totalChecklistItems) * 100 : 0;

    return (
        <Card component={motion.div} ref={ref} {...props} sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            backgroundColor: bgColor,
            backdropFilter: 'blur(24px)',
            border: `1px solid ${theme.palette.mode === 'light' ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.05)'}`,
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.05)',
            transition: 'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease',
            '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 48px 0 rgba(0, 0, 0, 0.12)',
            }
        }}>
            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                    <Typography variant="h6" component="div" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
                        {title}
                    </Typography>
                    {!isDeleted && (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Tooltip title={isPinned ? "Unpin" : "Pin"}>
                                <IconButton size="small" onClick={onPinToggle} sx={{ ml: 1, color: isPinned ? 'primary.main' : 'text.secondary' }}>
                                    {isPinned ? <Pin size={18} fill="currentColor" /> : <PinOff size={18} />}
                                </IconButton>
                            </Tooltip>
                        </Box>
                    )}
                </Box>
                
                {(tags?.length > 0 || dueDate) && (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                        {dueDate && (
                            <Chip 
                                icon={<Calendar size={14} />}
                                label={new Date(dueDate).toLocaleDateString()} 
                                size="small" 
                                variant="outlined" 
                                color="primary"
                                sx={{ borderRadius: 1, fontWeight: 600 }} 
                            />
                        )}
                        {tags?.map((tag, index) => (
                            <Chip 
                                key={index} 
                                label={tag} 
                                size="small" 
                                variant="filled" 
                                sx={{ 
                                    backgroundColor: 'secondary.secondaryContainer', 
                                    color: 'secondary.onSecondaryContainer', 
                                    borderRadius: 1, 
                                    fontSize: '0.75rem', 
                                    fontWeight: 500 
                                }} 
                            />
                        ))}
                    </Box>
                )}

                <Box 
                    sx={{ 
                        mt: 1, 
                        display: '-webkit-box', 
                        WebkitLineClamp: 4, 
                        WebkitBoxOrient: 'vertical', 
                        overflow: 'hidden',
                        color: 'text.secondary',
                        typography: 'body2',
                        '& p': { margin: 0, padding: 0 } // Basic reset for quill paragraphs
                    }}
                    dangerouslySetInnerHTML={{ __html: content }}
                />

                {totalChecklistItems > 0 && (
                    <Box sx={{ mt: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                            <Typography variant="caption" color="text.secondary" fontWeight="bold">
                                Checklist
                            </Typography>
                            <Typography variant="caption" color="text.secondary" fontWeight="bold">
                                {checkedCount} / {totalChecklistItems}
                            </Typography>
                        </Box>
                        <LinearProgress 
                            variant="determinate" 
                            value={progress} 
                            sx={{ borderRadius: 1, height: 6, backgroundColor: alpha(theme.palette.primary.main, 0.2) }}
                        />
                    </Box>
                )}

            </CardContent>
            <CardActions sx={{ justifyContent: 'space-between', pt: 0, px: 2, pb: 2 }}>
                <Typography variant="caption" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
                    {date}
                </Typography>
                <Box>
                    {isDeleted ? (
                        <>
                            <Tooltip title="Restore">
                                <IconButton size="small" color="primary" onClick={onRestore}>
                                    <RotateCcw size={18} />
                                </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete Forever">
                                <IconButton size="small" color="error" onClick={onDelete}>
                                    <XCircle size={18} />
                                </IconButton>
                            </Tooltip>
                        </>
                    ) : (
                        <>
                            <Tooltip title={isArchived ? "Unarchive" : "Archive"}>
                                <IconButton size="small" sx={{ color: 'text.secondary' }} aria-label="archive" onClick={onArchiveToggle}>
                                    {isArchived ? <ArchiveRestore size={18} /> : <Archive size={18} />}
                                </IconButton>
                            </Tooltip>
                            <Tooltip title="Edit">
                                <IconButton size="small" color="primary" aria-label="edit" onClick={onEdit}>
                                    <Edit3 size={18} />
                                </IconButton>
                            </Tooltip>
                            <Tooltip title="Move to Trash">
                                <IconButton size="small" color="error" aria-label="delete" onClick={onDelete}>
                                    <Trash2 size={18} />
                                </IconButton>
                            </Tooltip>
                        </>
                    )}
                </Box>
            </CardActions>
        </Card>
    );
});

export default NoteCard;
