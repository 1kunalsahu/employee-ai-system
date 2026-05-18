import { NavLink, Outlet, useNavigate } from 'react-router-dom'

const linkClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium ${
    isActive ? 'bg-cyan-700 text-white' : 'text-slate-600 hover:bg-slate-100'
  }`

function Navbar() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">
              Employee AI System
            </p>
            <h1 className="text-xl font-bold">Performance Analytics</h1>
          </div>
          <nav className="flex flex-wrap items-center gap-2">
            <NavLink to="/" className={linkClass} end>
              Dashboard
            </NavLink>
            <NavLink to="/employees" className={linkClass}>
              Employees
            </NavLink>
            <NavLink to="/employees/new" className={linkClass}>
              Add Employee
            </NavLink>
            <NavLink to="/ai-recommendations" className={linkClass}>
              AI Recommendations
            </NavLink>
          </nav>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-600">{user.name}</span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-100"
            >
              Logout
            </button>
          </div>
        </div>
      </header>
      <Outlet />
    </div>
  )
}

export default Navbar
