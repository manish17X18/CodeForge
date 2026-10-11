import './App.css'
import SignUp from './components/auth/SignUp'
import Navbar from './components/Navbar'
import OtpVerification from './components/auth/OtpVerification'
import { Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './components/auth/Login'
import {Navigate} from 'react-router-dom'
import Homepage from './components/Homepage'
import type{ RootState } from './store/store'
import { useSelector } from 'react-redux'
import Problem from './components/Problem'
function App() {
  const { user,token } = useSelector((state: RootState) => state.auth)
  const isAuthenticated=!!user && !!token;
  return (
    <div className=''>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace/>}/>
        <Route path='/home' element={<Homepage/>}/>
        {
          !isAuthenticated&&(
            <>
              <Route path='/login' element={<Login/>}/>
              <Route path='/sign-in' element={<SignUp/>}/>
              <Route path='/otp-verification' element={<OtpVerification/>}/>
            </>
          )
        }
        <Route path='/problem/:title' element={<Problem/>}/>
        
        <Route element={<ProtectedRoute/>}>
          <Route path='/home/:username' element={<Homepage/>}/>
        </Route>

        <Route path='*' element={<div>404 Not Found</div>}/>
      </Routes>
    </div>
  )
}

export default App
