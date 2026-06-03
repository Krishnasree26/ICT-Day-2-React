import { Button } from '@mui/material'
import React, { useEffect, useState } from 'react'

const Name = () => {
    var[a,newa]=useState()
    const one=()=>{
        newa('Java')
    }
    const two=()=>{
        newa('Python')
    }
    const three=()=>{
        newa('React')
    }
    useEffect(()=>{
        one()
    },[])

  return (
    <div>
        <h1>Welcome {a}</h1>
        <Button variant='contained' onClick={one}>Java</Button> &nbsp;&nbsp;
        <Button variant='contained' onClick={two}>Python</Button> &nbsp;&nbsp;
        <Button variant='contained' onClick={three}>React</Button> &nbsp;&nbsp;
    </div>
  )
}

export default Name