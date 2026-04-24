import './App.css'
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Checkbox from '@mui/material/Checkbox';
import FormGroup from '@mui/material/FormGroup';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import CloseIcon from '@mui/icons-material/Close';
import Avatar from '@mui/material/Avatar';
import logo from './assets/smit.png'
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';



function App() {
  return (
    <>
      <Box component="section" className='box'>
        <Stack spacing={2}>
          <Avatar alt="Remy Sharp" src={logo} sx={{ width: 100, height: 100 }} className='avatar'/>
          <TextField fullWidth id="outlined-search fullWidth " label="Full Name" variant="outlined" className='input-feild' />
          <TextField fullWidth
            id="outlined-password-input"
            label="Password"
            type="password"
            autoComplete="current-password"
            className='input-feild'
          />
          <TextField fullWidth id="outlined-search fullWidth " label="Contact" variant="outlined" className='input-feild' />



          <Box className='group'>
            <Box>
              <FormControl>
                <FormLabel>Gender</FormLabel>
                <RadioGroup
                  defaultValue="female"
                  name="radio-buttons-group"
                >
                  <FormControlLabel value="female" control={<Radio />} label="Female" />
                  <FormControlLabel value="male" control={<Radio />} label="Male" />
                  <FormControlLabel value="other" control={<Radio />} label="Other" />
                </RadioGroup>
              </FormControl>
            </Box>
            <Divider orientation="vertical" flexItem />
            <Box >
              <FormGroup>
                <FormLabel >Hobbies</FormLabel>
                <FormControlLabel control={<Checkbox defaultChecked />} label="Sports" />
                <FormControlLabel control={<Checkbox />} label="Reading" />
                <FormControlLabel control={<Checkbox />} label="Gaming" />
                <FormControlLabel control={<Checkbox />} label="Others" />
              </FormGroup>
            </Box>
          </Box>
          <Divider orientation="horizontal" flexItem />
          <FormControlLabel control={<Checkbox />} label="Terms & Conditions" />
          <Box className="group">
            <Button variant="contained" color='error' startIcon={<CloseIcon />}>Cancel</Button>
            <Button variant="contained" color='success' endIcon={<SendIcon />}>Submit</Button>
          </Box>
        </Stack >
      </Box>
    </>
  )
}

export default App
