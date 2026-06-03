import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        <AppBar>
            <Toolbar>
                <h3>My App</h3>&nbsp;&nbsp;&nbsp;
                <Link to='/login'>
                <Button color="secondary" variant="contained" >Login</Button>
                </Link>&nbsp; &nbsp;
                <Link to='/'>
                <Button variant="contained" color="secondary">Sign up</Button>
                </Link> &nbsp;&nbsp;
                <Link to='/stateBasics'>
                <Button variant="contained" color="secondary">State</Button>
                </Link>&nbsp;&nbsp;
                <Link to='/Counter'>
                <Button variant="contained" color="secondary">Counter</Button>
                </Link>&nbsp;&nbsp;
                <Link to='/name'>
                <Button variant="contained" color="secondary">Name</Button>
                </Link>&nbsp;&nbsp;
                <Link to='/api'>
                <Button variant="contained" color="secondary">API</Button>
                </Link>&nbsp;&nbsp;
                <Link to='/product'>
                <Button variant="contained" color="secondary">Product</Button>
                </Link>&nbsp;&nbsp;
            </Toolbar>
        </AppBar>
        <br /><br /><br />
    </div>
  )
}

export default Navbar