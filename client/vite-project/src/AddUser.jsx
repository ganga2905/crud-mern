import axios from 'axios'
import React, { useState } from 'react'
import { Link ,useNavigate} from 'react-router-dom'
import './App.css'
const AddUser = () => {

    const users={
        name:'',
        email:'',
        address:'',
    }
    const [user,setUser]=useState(users)
    const navigate=useNavigate()

    const inputHandler=(e)=>{
        const{name,value}=e.target;
        console.log(name,value);
        

        setUser({...user,[name]:value})
    }
    const handleSubmit= async (e)=>{
        e.preventDefault()
        await axios.post("http://localhost:8000/api/user",user)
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
        <h3>Add New User</h3>
        <form onSubmit={handleSubmit}>
            <label>Name:</label>
            <input type="text"
            id='name'
            name='name'
            placeholder='Enter Your name'
            onChange={inputHandler}/><br/><br/>
         <label>Email:</label>
            <input type="email"
            id='email'
            name='email'
             placeholder='Enter Your name'
             onChange={inputHandler}/><br/><br/>
                <label>Address:</label>
            <input type="text"
            id='address'
            name='address'
             placeholder='Enter Your name'
              onChange={inputHandler}/><br/><br/>
             <button type='submit' className='button'>submit</button>
        </form>

    </div>

    </div>

  )
}

export default AddUser