import { useState } from 'react'
import api from '../api'

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: ''
  })

  const handleSubmit = async e => {
    e.preventDefault()

    const res = await api.post('/auth/register', form)

    localStorage.setItem('token', res.data.token)

    alert('Registered successfully')
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>

      <input
        type="text"
        placeholder="Name"
        onChange=