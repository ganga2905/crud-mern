import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link ,useNavigate,useParams} from 'react-router-dom'
const UpdateUser = () => {

    const users={
        name:'',
        email:'',
        address:'',
    }
    const [user,setUser]=useState(users)
    const navigate=useNavigate()
    const{id}=useParams()


    const inputHandler=(e)=>{
        const{name,value}=e.target;
        console.log(name,value);
        

        setUser({...user,[name]:value})
    }

    useEffect(()=>{
        axios.get(`http://localhost:8000/api/user/${id}`)
        .then((response)=>{
            setUser(response.data)
        })
        .catch((err)=>{
            console.log(err.message);
        })
    },[id])

    const handleSubmit= async (e)=>{
        e.preventDefault()
        await axios.put(`http://localhost:8000/api/update/user/${id}`,user)
        .then((response)=>{
            console.log("user created succesfully")
        navigate('/')}
        )
        .catch((error)=>{
            console.log(error.message);
            
        })
    }

  return (
    <div className='app'>
        <div className='container'>
            <Link to="/">Back</Link>
        <h3>Update User</h3>
        <form onSubmit={handleSubmit}>
            <label>Name:</label>
            <input type="text"
            id='name'
            name='name'
            value={user.name}
            placeholder='Enter Your name'
            onChange={inputHandler}/><br/>
         <label>Email:</label>
            <input type="email"
            id='email'
            name='email'
                 value={user.email}
             placeholder='Enter Your name'
             onChange={inputHandler}/><br/>
                <label>Address:</label>
            <input type="text"
            id='address'
            name='address'
                 value={user.address}
             placeholder='Enter Your name'
              onChange={inputHandler}/><br/>
             <button type='submit'>submit</button>
        </form>
        </div>
    </div>
  )
}

export default UpdateUser