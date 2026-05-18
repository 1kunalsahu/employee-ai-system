import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../api/axiosInstance'

function EditEmployee() {
  const { id } = useParams()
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

  useEffect(() => {
    const loadEmployee = async () => {
      try {
        const response = await api.get(`/employees/${id}`)
        const employee = response.data.employee

        setFormData({
          employeeName: employee.employeeName,
          email: employee.email,
          department: employee.department,
          skills: employee.skills.join(', '),
          performanceScore: employee.performanceScore,
          yearsOfExperience: employee.yearsOfExperience,
        })
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load employee')
      }
    }

    loadEmployee()
  }, [id])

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
      await api.put(`/employees/${id}`, payload)
      navigate('/employees')
    } catch (err) {
      setError(err.response?.data?.message || 'Employee update failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <form onSubmit={handleSubmit} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold">Edit Employee</h2>
        <p className="mt-2 text-sm text-slate-600">Update employee skills, score, and experience.</p>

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
            <input name="skills" value={formData.skills} onChange={handleChange} className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-cyan-700" required />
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

        <div className="mt-6 flex gap-3">
          <button type="submit" disabled={loading} className="rounded-md bg-cyan-700 px-5 py-2 font-semibold text-white hover:bg-cyan-800 disabled:opacity-60">
            {loading ? 'Updating...' : 'Update Employee'}
          </button>
          <button type="button" onClick={() => navigate('/employees')} className="rounded-md border border-slate-300 px-5 py-2 font-semibold hover:bg-slate-100">
            Cancel
          </button>
        </div>
      </form>
    </main>
  )
}

export default EditEmployee
