import { Button, TextField } from '@mui/material'
import React from 'react'

const Signup = () => {
  return (
    <div>
        <br /><br /><br /><br />
        <h2>SIGN UP</h2>
        <TextField label="Name" variant="outlined" /><br/><br/>
        <TextField label="Email" variant="outlined" /> <br/><br/>
        <TextField label="Password" variant="outlined" /><br/><br/>
        <Button variant="contained">SIGN UP</Button>
    </div>
  )
}

export default Signup