import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axiosInstance'

function EmployeeForm() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    employeeName: '',
    email: '',
    department: '',
    skills: '',
    performanceScore: '',
    yearsOfExperience: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    const payload = {
      ...formData,
      skills: formData.skills.split(',').map((skill) => skill.trim()).filter(Boolean),
      performanceScore: Number(formData.performanceScore),
      yearsOfExperience: Number(formData.yearsOfExperience),
    }

    try {
      await api.post('/employees', payload)
      navigate('/employees')
    } catch (err) {
      setError(err.response?.data?.message || 'Employee creation failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <form onSubmit={handleSubmit} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold">Employee Registration Form</h2>
        <p className="mt-2 text-sm text-slate-600">Add employee skills and performance details.</p>

        {error && <p className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="block text-sm font-medium">
            Employee Name
            <input name="employeeName" value={formData.employeeName} onChange={handleChange} className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-cyan-700" required />
          </label>
          <label className="block text-sm font-medium">
            Email
            <input name="email" type="email" value={formData.email} onChange={handleChange} className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-cyan-700" required />
          </label>
          <label className="block text-sm font-medium">
            Department
            <input name="department" value={formData.department} onChange={handleChange} className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-cyan-700" required />
          </label>
          <label className="block text-sm font-medium">
            Skills
            <input name="skills" value={formData.skills} onChange={handleChange} placeholder="React, Node.js, MongoDB" className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-cyan-700" required />
          </label>
          <label className="block text-sm font-medium">
            Performance Score
            <input name="performanceScore" type="number" min="0" max="100" value={formData.performanceScore} onChange={handleChange} className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-cyan-700" required />
          </label>
          <label className="block text-sm font-medium">
            Years of Experience
            <input name="yearsOfExperience" type="number" min="0" value={formData.yearsOfExperience} onChange={handleChange} className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-cyan-700" required />
          </label>
        </div>

        <button type="submit" disabled={loading} className="mt-6 rounded-md bg-cyan-700 px-5 py-2 font-semibold text-white hover:bg-cyan-800 disabled:opacity-60">
          {loading ? 'Saving...' : 'Save Employee'}
        </button>
      </form>
    </main>
  )
}

export default EmployeeForm
