import React, { useState, useEffect } from 'react';
import { Container, Box, Button, Autocomplete, Chip, InputBase, TextField, Popover, IconButton, Tooltip } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { useNotes } from '../store/NotesContext';
import { toast } from 'react-toastify';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { useTheme } from '@mui/material/styles';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import PaletteIcon from '@mui/icons-material/Palette';

const MD3_COLORS = [
    { value: '', label: 'Default' },
    { value: '#FFB4AB', label: 'Red' },
    { value: '#FFDF99', label: 'Orange' },
    { value: '#E6C400', label: 'Yellow' },
    { value: '#91F086', label: 'Green' },
    { value: '#8DCDFF', label: 'Blue' },
    { value: '#D0BCFF', label: 'Purple' },
    { value: '#F2B8B5', label: 'Pink' }
];

const Editor = () => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [tags, setTags] = useState([]);
    const [dueDate, setDueDate] = useState(null);
    const [color, setColor] = useState('');
    const [colorAnchor, setColorAnchor] = useState(null);
    const { id } = useParams();
    const navigate = useNavigate();
    const { addNote, updateNote, getNote } = useNotes();
    const theme = useTheme();

    useEffect(() => {
        if (id) {
            const noteToEdit = getNote(id);
            if (noteToEdit) {
                setTitle(noteToEdit.title || '');
                setContent(noteToEdit.content || '');
                setTags(Array.isArray(noteToEdit.tags) ? noteToEdit.tags : []);
                setDueDate(noteToEdit.dueDate ? dayjs(noteToEdit.dueDate) : null);
                setColor(noteToEdit.color || '');
            }
        } else {
            setTitle('');
            setContent('');
            setTags([]);
            setDueDate(null);
            setColor('');
        }
    }, [id, getNote]);

    const handleSave = () => {
        const plainTextContent = (content || '').replace(/<[^>]*>?/gm, '').trim();
        if (!title.trim() && !plainTextContent) {
            toast.warning("Title and content cannot be empty.");
            return;
        }

        const noteData = { 
            title, 
            content, 
            tags, 
            dueDate: dueDate ? dueDate.toISOString() : null,
            color 
        };

        if (id) {
            updateNote(id, noteData);
            toast.success("Note updated successfully!");
        } else {
            addNote(noteData);
            toast.success("Note created successfully!");
        }
        navigate('/');
    };

    const modules = React.useMemo(() => ({
        toolbar: [
            [{ 'header': [1, 2, false] }],
            ['bold', 'italic', 'underline', 'strike'],
            [{ 'list': 'ordered'}, { 'list': 'bullet' }],
            ['clean']
        ],
    }), []);

    return (
        <Container maxWidth="md" sx={{ mt: 2, mb: 8 }}>
            <Box sx={{ mb: 3, display: 'flex', justifyContent: 'flex-end' }}>
                <Button 
                    variant="contained" 
                    color="primary" 
                    onClick={handleSave}
                >
                    Save
                </Button>
            </Box>
            <Box component="form" noValidate autoComplete="off" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                
                <InputBase
                    placeholder="Untitled"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    sx={{ 
                        fontSize: { xs: '2.5rem', md: '3.5rem' }, 
                        fontWeight: 800, 
                        lineHeight: 1.2,
                        '& input': { padding: 0 }
                    }}
                />

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                    <DatePicker
                        label="Reminder Date"
                        value={dueDate}
                        onChange={(newValue) => setDueDate(newValue)}
                        slotProps={{ textField: { variant: 'standard', size: 'small', sx: { minWidth: 150 } } }}
                    />

                    <Tooltip title="Change color">
                        <IconButton onClick={(e) => setColorAnchor(e.currentTarget)}>
                            <PaletteIcon />
                        </IconButton>
                    </Tooltip>
                    <Popover
                        open={Boolean(colorAnchor)}
                        anchorEl={colorAnchor}
                        onClose={() => setColorAnchor(null)}
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                    >
                        <Box sx={{ p: 1.5, display: 'flex', gap: 1, flexWrap: 'wrap', maxWidth: 160 }}>
                            {MD3_COLORS.map((c) => (
                                <Box
                                    key={c.label}
                                    onClick={() => { setColor(c.value); setColorAnchor(null); }}
                                    sx={{
                                        width: 32, height: 32, borderRadius: '50%',
                                        backgroundColor: c.value || (theme.palette.mode === 'dark' ? '#333' : '#eee'),
                                        border: '2px solid',
                                        borderColor: color === c.value ? 'primary.main' : 'transparent',
                                        cursor: 'pointer',
                                        '&:hover': { transform: 'scale(1.1)' },
                                        transition: 'all 0.2s'
                                    }}
                                />
                            ))}
                        </Box>
                    </Popover>
                </Box>

                <Autocomplete
                    multiple
                    freeSolo
                    options={[]} 
                    value={tags}
                    onChange={(event, newValue) => setTags(newValue)}
                    renderTags={(value, getTagProps) =>
                        value.map((option, index) => {
                            const { key, ...chipProps } = getTagProps({ index });
                            return <Chip key={key} variant="filled" size="small" label={option} {...chipProps} sx={{ borderRadius: 1, backgroundColor: 'primary.primaryContainer', color: 'primary.onPrimaryContainer' }} />;
                        })
                    }
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            variant="standard"
                            placeholder={tags.length === 0 ? "Add tags..." : ""}
                            InputProps={{
                                ...params.InputProps,
                                disableUnderline: true,
                            }}
                            sx={{ color: 'text.secondary' }}
                        />
                    )}
                />

                <Box sx={{ 
                    mt: 2,
                    '& .ql-toolbar': { 
                        border: 'none', 
                        borderBottom: '1px solid',
                        borderColor: 'divider',
                        padding: '12px 0',
                        mb: 2
                    },
                    '& .ql-container': { 
                        border: 'none', 
                        fontSize: '1.1rem', 
                        fontFamily: 'Inter, sans-serif' 
                    },
                    '& .ql-editor': {
                        padding: '0',
                        minHeight: '500px'
                    },
                    ...(theme.palette.mode === 'dark' ? {
                        '& .ql-stroke': { stroke: '#E6E1E5' },
                        '& .ql-fill': { fill: '#E6E1E5' },
                        '& .ql-picker': { color: '#E6E1E5' },
                    } : {})
                }}>
                    <ReactQuill 
                        theme="snow" 
                        value={content || ''} 
                        onChange={setContent} 
                        modules={modules}
                        placeholder="Just start typing..."
                    />
                </Box>
            </Box>
        </Container>
    );
};

export default Editor;
