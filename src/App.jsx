import { useEffect } from 'react'

import './App.css'
import {useSelector,useDispatch}from 'react-redux'
import { fetchUser } from './userSlice'
function App() {
  const dispatch=useDispatch();
const {userData,loading,error}=useSelector((state)=>state.user);

useEffect(()=>{
  dispatch(fetchUser());
},[dispatch])

if(loading)return<p>loading..</p>
if(error)return <p>{error}</p>
if(!userData)return <p>No user data</p>;
  return (
  <div>
    <h2>Users Info</h2>
    {userData.map(user => (
      <div key={user.id}>
        <p><b>Name:</b> {user.name}</p>
        <p><b>Email:</b> {user.email}</p>
      </div>
    ))}
  </div>
  )
}

export default App
