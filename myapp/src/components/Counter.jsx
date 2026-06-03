import { Button } from '@mui/material'
import React, { useState } from 'react'

const Counter = () => {
    var[a,seta]=useState(0)
    const add=()=>{
        seta(a+1)
    }
    const sub=()=>{
        seta(a-1)
    }
  return (
    <div>
        <h1>Count {a}</h1>
        <Button variant='contained' color='success' onClick={add}>+</Button> &nbsp;&nbsp;
        <Button variant='contained' color='error' onClick={sub}>-</Button> &nbsp;&nbsp;
    </div>
  )
}

export default Counter