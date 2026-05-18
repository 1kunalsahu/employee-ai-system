import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axiosInstance'

function Dashboard() {
  const [employees, setEmployees] = useState([])

  useEffect(() => {
    const loadEmployees = async () => {
      const response = await api.get('/employees')
      setEmployees(response.data.employees)
    }

    loadEmployees()
  }, [])

  const topEmployee = employees[0]
  const averageScore =
    employees.length === 0
      ? 0
      : Math.round(employees.reduce((sum, employee) => sum + employee.performanceScore, 0) / employees.length)

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-bold">Dashboard</h2>
          <p className="mt-2 text-slate-600">Track employees, performance scores, and AI insights.</p>
        </div>
        <Link to="/employees/new" className="rounded-md bg-cyan-700 px-4 py-2 text-center font-semibold text-white hover:bg-cyan-800">
          Add Employee
        </Link>
      </div>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total Employees</p>
          <p className="mt-2 text-3xl font-bold">{employees.length}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Average Score</p>
          <p className="mt-2 text-3xl font-bold">{averageScore}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Top Performer</p>
          <p className="mt-2 text-2xl font-bold">{topEmployee?.employeeName || 'No data'}</p>
        </div>
      </section>

      <section className="mt-8 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-lg font-semibold">Employee Rankings</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 text-slate-500">
              <tr>
                <th className="py-3">Rank</th>
                <th>Name</th>
                <th>Department</th>
                <th>Score</th>
                <th>Experience</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee, index) => (
                <tr key={employee._id} className="border-b border-slate-100">
                  <td className="py-3 font-semibold">#{index + 1}</td>
                  <td>{employee.employeeName}</td>
                  <td>{employee.department}</td>
                  <td>{employee.performanceScore}</td>
                  <td>{employee.yearsOfExperience} years</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}

export default Dashboard
