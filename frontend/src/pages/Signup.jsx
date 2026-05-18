import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api/axiosInstance'

function Signup() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await api.post('/auth/signup', formData)
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('user', JSON.stringify(response.data.user))
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold">Create Account</h1>
        <p className="mt-2 text-sm text-slate-600">Create your admin account to manage employees.</p>

        {error && <p className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}

        <label className="mt-6 block text-sm font-medium">Name</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-cyan-700"
          required
        />

        <label className="mt-4 block text-sm font-medium">Email</label>
        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-cyan-700"
          required
        />

        <label className="mt-4 block text-sm font-medium">Password</label>
        <input
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-cyan-700"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-md bg-cyan-700 px-4 py-2 font-semibold text-white hover:bg-cyan-800 disabled:opacity-60"
        >
          {loading ? 'Creating...' : 'Signup'}
        </button>

        <p className="mt-4 text-center text-sm text-slate-600">
          Already registered? <Link to="/login" className="font-semibold text-cyan-700">Login</Link>
        </p>
      </form>
    </main>
  )
}

export default Signup
