import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import './User.css'

const User = () => {
    const[user,setUser]=useState([])

    useEffect(()=>{
        const fetchData= async()=>{
            try{
              const response = await axios.get("http://localhost:8000/api/users");
              setUser(response.data)
            }
            catch(error){
                console.log("error while fetching data",error);
            }
        }
        fetchData();
    },[])

    const deleteUser=async (userId)=>{
        await axios.delete(`http://localhost:8000/api/delete/user/${userId}`)
        .then((res)=>{
            setUser((pre)=>pre.filter((user)=>user._id!==userId))
        })
        .catch((err)=>console.log(err.message)
        )
    }

  return (
    <div>
        <Link to="/add">ADD </Link>
        {
            user.length===0 && <h3>No Data to Display</h3>
        }
        <table>
            <thead>
                <tr>
                    <th>S.No</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Address</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {
                    user.map((user,index)=>{
                   return(
                  <tr key={index}>
                    <td>{index+1}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.address}</td>
                    <td>
                        <Link to={`/update/`+user._id}>ed</Link>
                         <button className='tbtn' onClick={()=>deleteUser(user._id)}>delete</button>
                     </td>   
                </tr>

                        )
                    })
                }
            </tbody>
        </table>

    </div>
  )
}

export default User