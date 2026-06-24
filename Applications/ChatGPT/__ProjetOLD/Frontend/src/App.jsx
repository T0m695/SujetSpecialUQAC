import { Routes, Route, Link } from 'react-router-dom'
import Register from './components/Register'
import Login from './components/Login'
import Profile from './components/Profile'
import ResetPassword from './components/ResetPassword'

export default function App() {
  return (
    <div className="container">
      <nav>
        <Link to="/">Register</Link>
        <Link to="/login">Login</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/reset">Reset Password</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/reset" element={<ResetPassword />} />
      </Routes>
    </div>
  )
}