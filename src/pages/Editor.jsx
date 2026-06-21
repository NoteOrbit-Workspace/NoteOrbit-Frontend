import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Container, Box, Button, Autocomplete, Chip, InputBase, TextField, Popover, IconButton, Tooltip, MenuItem, Select, FormControl, InputLabel, Menu, Paper } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { useNotes } from '../store/NotesContext';
import { toast } from 'react-toastify';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { useTheme, alpha } from '@mui/material/styles';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import { Palette, Download } from 'lucide-react';
import GlowButton from '../components/GlowButton';
import * as api from '../services/api';
import html2pdf from 'html2pdf.js';
import TurndownService from 'turndown';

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
    const [folderId, setFolderId] = useState('');
    const [colorAnchor, setColorAnchor] = useState(null);
    const [exportAnchorEl, setExportAnchorEl] = useState(null);
    const { id } = useParams();
    const navigate = useNavigate();
    const { addNote, updateNote, getNote, folders } = useNotes();
    const theme = useTheme();
    const quillRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        if (id) {
            const noteToEdit = getNote(id);
            if (noteToEdit) {
                setTitle(noteToEdit.title || '');
                setContent(noteToEdit.content || '');
                setTags(Array.isArray(noteToEdit.tags) ? noteToEdit.tags : []);
                setDueDate(noteToEdit.dueDate ? dayjs(noteToEdit.dueDate) : null);
                setColor(noteToEdit.color || '');
                setFolderId(noteToEdit.folderId || '');
            }
        } else {
            setTitle('');
            setContent('');
            setTags([]);
            setDueDate(null);
            setColor('');
            setFolderId('');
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
            color,
            folderId: folderId || null
        };

        if (id) {
            updateNote(id, noteData);
            toast.success("Note updated successfully!");
        } else {
            addNote(noteData);
            toast.success("Note created successfully!");
        }
        navigate(folderId ? `/folder/${folderId}` : '/');
    };

    const handleExportPDF = () => {
        setExportAnchorEl(null);
        toast.info("Generating PDF...");
        const element = document.createElement('div');
        element.innerHTML = `<h1>${title || 'Untitled Note'}</h1>${content}`;
        const opt = {
            margin: 1,
            filename: `${title || 'note'}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        html2pdf().from(element).set(opt).save().then(() => toast.success("Exported to PDF"));
    };

    const handleExportMD = () => {
        setExportAnchorEl(null);
        const turndownService = new TurndownService();
        const markdown = `# ${title || 'Untitled Note'}\n\n${turndownService.turndown(content)}`;
        const blob = new Blob([markdown], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${title || 'note'}.md`;
        a.click();
        toast.success("Exported to Markdown");
    };

    const imageHandler = useCallback(() => {
        const input = document.createElement('input');
        input.setAttribute('type', 'file');
        input.setAttribute('accept', 'image/*');
        input.click();

        input.onchange = async () => {
            const file = input.files[0];
            if (file) {
                try {
                    toast.info("Uploading image...");
                    const url = await api.uploadImage(file);
                    const quill = quillRef.current.getEditor();
                    const range = quill.getSelection();
                    quill.insertEmbed(range.index, 'image', url);
                    toast.success("Image uploaded!");
                } catch (error) {
                    toast.error("Failed to upload image.");
                }
            }
        };
    }, []);

    const modules = useMemo(() => ({
        toolbar: {
            container: [
                [{ 'header': [1, 2, false] }],
                ['bold', 'italic', 'underline', 'strike'],
                [{ 'list': 'ordered' }, { 'list': 'bullet' }, { 'list': 'check' }],
                ['image', 'clean']
            ],
            handlers: {
                image: imageHandler
            }
        }
    }), [imageHandler]);

    return (
        <Container maxWidth="md" sx={{ mt: 4, mb: 8 }}>
            <Paper elevation={0} sx={{ 
                p: { xs: 3, md: 5 }, 
                borderRadius: '32px',
                backgroundColor: theme.palette.mode === 'light' ? 'rgba(243, 237, 247, 0.6)' : 'rgba(20, 18, 24, 0.6)',
                backdropFilter: 'blur(16px)',
                border: '1px solid transparent',
                transition: 'all 0.3s ease',
            }}>
            <Box sx={{ mb: 3, display: 'flex', justifyContent: 'flex-end', gap: 2, alignItems: 'center' }}>
                <GlowButton
                    variant="outlined"
                    color="secondary"
                    onClick={(e) => setExportAnchorEl(e.currentTarget)}
                    sx={{ borderRadius: 100, px: 2, borderColor: 'divider', color: 'text.secondary' }}
                >
                    <Download size={18} style={{ marginRight: 8 }} />
                    Export
                </GlowButton>
                <Menu
                    anchorEl={exportAnchorEl}
                    open={Boolean(exportAnchorEl)}
                    onClose={() => setExportAnchorEl(null)}
                >
                    <MenuItem onClick={handleExportPDF}>Export as PDF</MenuItem>
                    <MenuItem onClick={handleExportMD}>Export as Markdown</MenuItem>
                </Menu>

                {folders.length > 0 && (
                    <FormControl variant="outlined" size="small" sx={{ minWidth: 150 }}>
                        <InputLabel>Folder</InputLabel>
                        <Select
                            value={folderId}
                            onChange={(e) => setFolderId(e.target.value)}
                            label="Folder"
                            sx={{ borderRadius: 100 }}
                        >
                            <MenuItem value=""><em>None</em></MenuItem>
                            {folders.map(f => (
                                <MenuItem key={f.id} value={f.id}>{f.name}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                )}
                <GlowButton
                    variant="contained"
                    color="primary"
                    onClick={handleSave}
                    sx={{ borderRadius: 100, px: 4, fontWeight: 700, boxShadow: '0 4px 14px rgba(103, 80, 164, 0.4)' }}
                >
                    Save Note
                </GlowButton>
            </Box>
            <Box component="form" noValidate autoComplete="off" sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>

                <InputBase
                    placeholder="Untitled"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    sx={{
                        fontSize: { xs: '2.5rem', md: '3.5rem' },
                        fontWeight: 900,
                        lineHeight: 1.2,
                        '& input': { padding: 0, fontFamily: "'Outfit', sans-serif" }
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
                            <Palette size={20} />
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
                        borderBottom: `1px solid ${alpha(theme.palette.divider, 0.4)}`,
                        padding: '12px 0',
                        mb: 2,
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 1
                    },
                    '& .ql-toolbar button': {
                        borderRadius: '8px',
                        transition: 'all 0.2s',
                        '&:hover': {
                            backgroundColor: alpha(theme.palette.primary.main, 0.1)
                        }
                    },
                    '& .ql-container': {
                        border: 'none',
                        fontSize: '1.1rem',
                        fontFamily: "'Outfit', sans-serif"
                    },
                    '& .ql-editor': {
                        padding: '0',
                        minHeight: '500px',
                        lineHeight: 1.6
                    },
                    ...(theme.palette.mode === 'dark' ? {
                        '& .ql-stroke': { stroke: '#E6E1E5' },
                        '& .ql-fill': { fill: '#E6E1E5' },
                        '& .ql-picker': { color: '#E6E1E5' },
                    } : {})
                }}>
                    <ReactQuill
                        ref={quillRef}
                        theme="snow"
                        value={content || ''}
                        onChange={setContent}
                        modules={modules}
                        placeholder="Just start typing..."
                    />
                </Box>
            </Box>
        </Paper>
        </Container >
    );
};

export default Editor;
