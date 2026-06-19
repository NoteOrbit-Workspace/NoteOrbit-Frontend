import React, { forwardRef } from 'react';
import { Card, CardContent, Typography, IconButton, Box, CardActions, Chip, Tooltip } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ArchiveIcon from '@mui/icons-material/Archive';
import UnarchiveIcon from '@mui/icons-material/Unarchive';
import PushPinIcon from '@mui/icons-material/PushPin';
import PushPinOutlinedIcon from '@mui/icons-material/PushPinOutlined';
import EventIcon from '@mui/icons-material/Event';
import RestoreIcon from '@mui/icons-material/Restore';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import { useTheme, alpha } from '@mui/material/styles';

const NoteCard = forwardRef(({ title, content, date, tags = [], isArchived, isPinned, isDeleted, dueDate, color, onEdit, onDelete, onArchiveToggle, onPinToggle, onRestore, ...props }, ref) => {
    const theme = useTheme();
    
    // Determine background style
    const bgColor = color 
        ? (theme.palette.mode === 'dark' ? alpha(color, 0.2) : alpha(color, 0.6)) 
        : 'background.paper';

    return (
        <Card ref={ref} {...props} sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            borderRadius: 3, 
            boxShadow: 2,
            backgroundColor: bgColor,
            transition: 'all 0.3s ease-in-out',
            border: color ? '1px solid transparent' : '1px solid',
            borderColor: color ? 'transparent' : 'divider',
            '&:hover': {
                boxShadow: 6,
                transform: 'translateY(-2px)'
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
                                    {isPinned ? <PushPinIcon fontSize="small" /> : <PushPinOutlinedIcon fontSize="small" />}
                                </IconButton>
                            </Tooltip>
                        </Box>
                    )}
                </Box>
                
                {(tags?.length > 0 || dueDate) && (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                        {dueDate && (
                            <Chip 
                                icon={<EventIcon fontSize="small" />}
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
                                    <RestoreIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete Forever">
                                <IconButton size="small" color="error" onClick={onDelete}>
                                    <DeleteForeverIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        </>
                    ) : (
                        <>
                            <Tooltip title={isArchived ? "Unarchive" : "Archive"}>
                                <IconButton size="small" sx={{ color: 'text.secondary' }} aria-label="archive" onClick={onArchiveToggle}>
                                    {isArchived ? <UnarchiveIcon fontSize="small" /> : <ArchiveIcon fontSize="small" />}
                                </IconButton>
                            </Tooltip>
                            <Tooltip title="Edit">
                                <IconButton size="small" color="primary" aria-label="edit" onClick={onEdit}>
                                    <EditIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                            <Tooltip title="Move to Trash">
                                <IconButton size="small" color="error" aria-label="delete" onClick={onDelete}>
                                    <DeleteIcon fontSize="small" />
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
