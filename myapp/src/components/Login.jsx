import { Button, TextField } from '@mui/material'
import React from 'react'

const Login = () => {
  return (
    <div>
        <br /><br /><br /><br />
        <h2>LOG IN</h2>
        <TextField label="Email" variant="outlined" /> <br/><br/>
        <TextField label="Password" variant="outlined" /><br/><br/>
        <Button variant="contained">LOG IN</Button>
        <br /><br /><br /><br />
    </div>
  )
}

export default Login