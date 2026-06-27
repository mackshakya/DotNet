import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Checkbox from '@mui/material/Checkbox';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import React, { useState } from 'react'
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

//import { Grid } from '../../node_modules/@mui/material/index';
const MaterialUI = () => {
    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const style = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 400,
        bgcolor: 'background.paper',
        border: '2px solid #000',
        boxShadow: 24,
        p: 4,
    };
    return (
        <>
            <Container fixed>
                <Grid container spacing={2} >
                    <Grid size={8} sx={{ border: '1px solid #ccc', padding: 2 }}>
                        <h1>material Grid-8</h1>
                        <Button onClick={handleOpen} variant="contained">Open Modal</Button>
                    </Grid>
                    <Grid size={4} sx={{ border: '1px solid #ccc', padding: 2 }} >
                        <h1>material Grid-2</h1>
                        <Button variant="contained">Hello world</Button>
                    </Grid>
                </Grid>
                <Grid container spacing={3} sx={{marginTop:'10px'} }>
                    <Grid size={12} sx={{ border: '1px solid #ccc', padding: 4 }}>
                        <FormGroup>
                            <FormControlLabel control={<Checkbox defaultChecked />} label="Label" />
                            <FormControlLabel required control={<Checkbox />} label="Required" />
                            <FormControlLabel disabled control={<Checkbox />} label="Disabled" />
                        </FormGroup>
                    </Grid>
                </Grid>

                <Grid container spacing={3} sx={{ marginTop: '10px' }}>
                    <Grid size={12} sx={{ border: '1px solid #ccc', padding: 4 }}>
                        <h3>Date range</h3>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={['DatePicker']}>
                                <DatePicker label="Indigo date picker" />
                            </DemoContainer>
                        </LocalizationProvider>
                    </Grid>
                </Grid>
                <Modal
                    open={open}
                    onClose={handleClose}
                    aria-labelledby="modal-modal-title"
                    aria-describedby="modal-modal-description"
                >
                    <Box sx={style}>
                        <Typography id="modal-modal-title" variant="h6" component="h2">
                            Text in a modal
                        </Typography>
                        <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                            Hello!,Passenger Welcome to Indigo Airlines, 
                        </Typography>
                    </Box>
                </Modal>
                
            </Container>
           
        </>
    )
}


export default React.memo(MaterialUI);