import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axiosInstance'

function EmployeeList() {
  const [employees, setEmployees] = useState([])
  const [filters, setFilters] = useState({ keyword: '', department: '', skill: '', minScore: '' })

  const loadEmployees = async () => {
    const response = await api.get('/employees')
    setEmployees(response.data.employees)
  }

  useEffect(() => {
    loadEmployees()
  }, [])

  const handleFilterChange = (event) => {
    setFilters({ ...filters, [event.target.name]: event.target.value })
  }

  const handleSearch = async (event) => {
    event.preventDefault()
    const response = await api.get('/employees/search', { params: filters })
    setEmployees(response.data.employees)
  }

  const handleDelete = async (id) => {
    await api.delete(`/employees/${id}`)
    loadEmployees()
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h2 className="text-3xl font-bold">Employee List</h2>
      <p className="mt-2 text-slate-600">Search, filter, rank, and manage employee records.</p>

      <form onSubmit={handleSearch} className="mt-6 grid gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-5">
        <input name="keyword" value={filters.keyword} onChange={handleFilterChange} placeholder="Name or email" className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-cyan-700" />
        <input name="department" value={filters.department} onChange={handleFilterChange} placeholder="Department" className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-cyan-700" />
        <input name="skill" value={filters.skill} onChange={handleFilterChange} placeholder="Skill" className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-cyan-700" />
        <input name="minScore" type="number" value={filters.minScore} onChange={handleFilterChange} placeholder="Min score" className="rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-cyan-700" />
        <button type="submit" className="rounded-md bg-cyan-700 px-4 py-2 font-semibold text-white hover:bg-cyan-800">Search</button>
      </form>

      <section className="mt-6 grid gap-4">
        {employees.map((employee, index) => (
          <article key={employee._id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-sm font-semibold text-cyan-700">Rank #{index + 1}</p>
                <h3 className="mt-1 text-xl font-bold">{employee.employeeName}</h3>
                <p className="text-sm text-slate-600">{employee.email}</p>
              </div>
              <div className="flex gap-2">
                <Link to={`/employees/edit/${employee._id}`} className="rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-100">
                  Edit
                </Link>
                <button onClick={() => handleDelete(employee._id)} className="rounded-md border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50">
                  Delete
                </button>
              </div>
            </div>
            <div className="mt-4 grid gap-3 text-sm md:grid-cols-4">
              <p><span className="font-semibold">Department:</span> {employee.department}</p>
              <p><span className="font-semibold">Score:</span> {employee.performanceScore}</p>
              <p><span className="font-semibold">Experience:</span> {employee.yearsOfExperience} years</p>
              <p><span className="font-semibold">Skills:</span> {employee.skills.join(', ')}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}

export default EmployeeList
