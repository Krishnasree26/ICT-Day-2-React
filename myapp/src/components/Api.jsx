import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'

const Api = () => {
    const[user,setuser]=useState([])

    axios.get("https://jsonplaceholder.typicode.com/users")
    .then((res)=>{
       // console.log(res.data)
        setuser(res.data)
        console.log(user)
    })
  return (
    <div>
        <br /><br /><br /><br />
        <TableContainer>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>Username</TableCell>
                        <TableCell>Email</TableCell>
                        <TableCell>Street</TableCell>
                        <TableCell>City</TableCell>
                        <TableCell>Company Name</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {user.map((val)=>{
                        return(
                            <TableRow>
                        <TableCell>{val.name}</TableCell>
                        <TableCell>{val.username}</TableCell>
                        <TableCell>{val.email}</TableCell>
                        <TableCell>{val.address.street}</TableCell>
                        <TableCell>{val.address.city}</TableCell>
                        <TableCell>{val.company.name}</TableCell>
                    </TableRow>
                        )
                    })}
                    
                </TableBody>
            </Table>
        </TableContainer>
    </div>
  )
}

export default Api