import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Auth from './pages/Auth'
import { useEffect } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setUserData } from './redux/userSlice'
import InterviewPages from './pages/InterviewPage'
import InterviewHistory from './pages/InterviewHistory'
import Pricing from './pages/Pricing'
import InterviewReport from './pages/InterviewReport'

export const serverUrl =
  import.meta.env.VITE_SERVER_URL ||
  (import.meta.env.DEV
    ? "http://localhost:8000"
    : "https://interviewiq-ai-1-60o1.onrender.com");

function App() {

  const dispatch = useDispatch()

  useEffect(() =>{
    const getUser = async () => {
      try {
        const result = await axios.get(serverUrl + "/api/user/current-user",
          {withCredentials:true})
          dispatch(setUserData(result.data))


      } catch (error) {
        if (error.response?.status !== 401) {
          console.log(error)
        }
        dispatch(setUserData(null))
      }
    }
    getUser()
  },[dispatch]) 


  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/auth' element={<Auth/>}/>
      <Route path='/interview' element={<InterviewPages/>}/>
      <Route path='/history' element={<InterviewHistory/>}/>
      <Route path='/pricing' element={<Pricing/>}/>
      <Route path='/report/:id' element={<InterviewReport/>}/>

    </Routes>
  )
}

export default App
