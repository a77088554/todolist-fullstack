import { useEffect, useState } from 'react'
import './App.css'
import { Navigate, Route, Routes } from 'react-router'
import Layout from './pages/Layout'
import Home from './pages/Home'
import Mission from './pages/Mission'
import  SignIn  from './pages/SignInAndUser'
import User from './pages/user'

function App() {
  const [isSignIn, setIsSignIn] = useState(false);
  const user = '小歐';

  useEffect(()=>{
    let userIndex;
    const cookie = document.cookie.split('; ');
    cookie.map((item, index)=>item.includes('username')? userIndex = index: '');
    if(cookie[userIndex]){
      setIsSignIn(true);
    }
  },[])
  

  return (
    <Routes>
      <Route element={<Layout isSignIn={isSignIn} user={user}/>}> 
        <Route index element={<Navigate to='/home' replace/>}/>

        <Route path='home' element={<Home isSignIn={isSignIn} setIsSignIn={setIsSignIn}/>}/>
        <Route path='mission' element={<Mission isSignIn={isSignIn}/>}/>
        {
          isSignIn ?
          <Route path='user' element={<User user={user} setIsSignIn={setIsSignIn}/>}/> :
          <Route path='signin' element={<SignIn isSignIn={isSignIn} setIsSignIn={setIsSignIn}/>}/>
        }
        {/* <Route path='signin' element={<SignIn isSignIn={isSignIn} setIsSignIn={setIsSignIn}/>}/> */}
        
      </Route>
    </Routes>
  )
}

export default App
