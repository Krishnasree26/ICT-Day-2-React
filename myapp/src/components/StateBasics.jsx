import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const StateBasics = () => {
    var[name,setName]=useState("Anne")
    var[a,aName]=useState()
    const inputHandler=(e)=>{
        console.log(e.target.value)
        setName(e.target.value)
    }
    const subHandle=()=>{
        aName(name)
    }
  return (
    <div>
        <br /><br /><br /><br />
        <h1>Welcome {a}</h1><br /><br />
        <TextField label="Enter your name" onChange={inputHandler}/><br /><br />
        <Button variant='contained' onClick={subHandle}> Submit</Button>
    </div>
  )
}

export default StateBasics