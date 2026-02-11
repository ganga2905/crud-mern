import React from 'react'
import User from './User'
// import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import AddUser from './AddUser';
import UpdateUser from './UpdateUser';
import { BrowserRouter,Routes,Route } from 'react-router-dom';

const App=()=>{

  return(
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<User/>}/>
        <Route path='/add' element={<AddUser/>}/>
          <Route path='/update/:id' element={<UpdateUser/>}/>
      </Routes>
      </BrowserRouter>

    </div>
  )
}
export default App

