import { useMemo, useState } from 'react'
import './App.css'

const initialEmployees = [
  { id: 'EMP001', name: 'Olivia Rhye', email: 'olivia@wissen.com', role: 'Product Designer', department: 'Design', status: 'Active', joined: 'Jun 12, 2024', avatar: 'OR', color: '#f3b899' },
  { id: 'EMP002', name: 'Phoenix Baker', email: 'phoenix@wissen.com', role: 'Engineering Manager', department: 'Engineering', status: 'Active', joined: 'Mar 4, 2023', avatar: 'PB', color: '#a6d3c8' },
  { id: 'EMP003', name: 'Lana Steiner', email: 'lana@wissen.com', role: 'Frontend Developer', department: 'Engineering', status: 'Active', joined: 'Sep 18, 2023', avatar: 'LS', color: '#d8b4d9' },
  { id: 'EMP004', name: 'Demi Wilkinson', email: 'demi@wissen.com', role: 'UX Researcher', department: 'Design', status: 'On Leave', joined: 'Jan 29, 2024', avatar: 'DW', color: '#b8c7e9' },
  { id: 'EMP005', name: 'Candice Wu', email: 'candice@wissen.com', role: 'HR Specialist', department: 'Human Resources', status: 'Active', joined: 'Nov 7, 2022', avatar: 'CW', color: '#e7b9bd' },
  { id: 'EMP006', name: 'Natali Craig', email: 'natali@wissen.com', role: 'Marketing Lead', department: 'Marketing', status: 'Inactive', joined: 'May 21, 2023', avatar: 'NC', color: '#d6c5a1' },
]

const Icon = ({ name, size = 18 }) => {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    building: <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 21V9h6v12M9 13H5M19 13h-4M9 17H5M19 17h-4"/></>,
    briefcase: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/></>,
    calendar: <><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></>,
    chart: <><path d="M3 3v18h18M7 16v-4M12 16V8M17 16v-6"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.42 1.42-.06-.06A1.7 1.7 0 0 0 16.4 18a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V20h-2v-.3A1.7 1.7 0 0 0 11 18.1a1.7 1.7 0 0 0-1.88.34l-.06.06-1.42-1.42.06-.06A1.7 1.7 0 0 0 8 15a1.7 1.7 0 0 0-.6-1H7v-2h.3A1.7 1.7 0 0 0 9 10.5a1.7 1.7 0 0 0-.34-1.88l-.06-.06 1.42-1.42.06.06A1.7 1.7 0 0 0 12 8a1.7 1.7 0 0 0 1-.6V7h2v.3A1.7 1.7 0 0 0 16.5 9a1.7 1.7 0 0 0 1.88-.34l.06-.06 1.42 1.42-.06.06A1.7 1.7 0 0 0 19 12a1.7 1.7 0 0 0 .6 1H20v2h-.3A1.7 1.7 0 0 0 19.4 15z"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    filter: <><path d="M4 5h16M7 12h10M10 19h4"/></>,
    chevron: <path d="M9 18l6-6-6-6"/>,
    down: <path d="M6 9l6 6 6-6"/>,
    dots: <><circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function App() {
  const [employees, setEmployees] = useState(initialEmployees)
  const [search, setSearch] = useState('')
  const [department, setDepartment] = useState('All departments')
  const [selected, setSelected] = useState([])
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', role: '', department: 'Engineering' })

  const filtered = useMemo(() => employees.filter((employee) =>
    (department === 'All departments' || employee.department === department) &&
    `${employee.name} ${employee.email} ${employee.role}`.toLowerCase().includes(search.toLowerCase())
  ), [employees, search, department])

  const toggleSelected = (id) => setSelected((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id])
  const allVisibleSelected = filtered.length > 0 && filtered.every((employee) => selected.includes(employee.id))
  const toggleAll = () => setSelected(allVisibleSelected ? selected.filter((id) => !filtered.some((employee) => employee.id === id)) : [...new Set([...selected, ...filtered.map((employee) => employee.id)])])

  const addEmployee = (event) => {
    event.preventDefault()
    const initials = form.name.split(' ').map((word) => word[0]).join('').slice(0, 2).toUpper()
    setEmployees((items) => [{ id: `EMP${String(items.length + 1).padStart(3, '0')}`, name: form.name, email: form.email, role: form.role, department: form.department, status: 'Active', joined: 'Dec 1, 2026', avatar: initials || 'NE', color: '#b8c7e9' }, ...items])
    setForm({ name: '', email: '', role: '', department: 'Engineering' })
    setModal(false)
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">W</div><span>Wissen<span className="brand-dot">.</span></span></div>
        <nav className="navigation">
          <button><Icon name="grid"/> <span>Overview</span></button>
          <button className="active"><Icon name="users"/> <span>Employees</span><span className="nav-count">{employees.length}</span></button>
          <button><Icon name="building"/> <span>Departments</span></button>
          <button><Icon name="briefcase"/> <span>Positions</span></button>
          <button><Icon name="calendar"/> <span>Attendance</span></button>
          <button><Icon name="chart"/> <span>Reports</span></button>
        </nav>
        <div className="sidebar-footer">
          <button><Icon name="settings"/> <span>Settings</span></button>
          <div className="profile">
            <div className="profile-avatar">AK</div>
            <div className="profile-info"><strong>Alex Kim</strong><span>HR Manager</span></div>
            <Icon name="dots"/>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="breadcrumbs"><span>People</span><Icon name="chevron" size={14}/><strong>Employees</strong></div>
          <div className="topbar-actions"><button className="icon-button" aria-label="Notifications"><Icon name="bell"/></button><div className="top-avatar">AK</div></div>
        </header>

        <div className="content">
          <div className="page-heading">
            <div><h1>Employees</h1><p>Manage and view all employee information.</p></div>
            <button className="primary-button" onClick={() => setModal(true)}><Icon name="plus" size={17}/> Add employee</button>
          </div>

          <section className="stats-grid">
            <article className="stat-card"><div><span className="stat-label">Total employees</span><strong>{employees.length}</strong><small><b>+12%</b> vs last month</small></div><div className="stat-icon purple"><Icon name="users"/></div></article>
            <article className="stat-card"><div><span className="stat-label">Active employees</span><strong>{employees.filter((employee) => employee.status === 'Active').length}</strong><small><b>+8%</b> vs last month</small></div><div className="stat-icon green"><Icon name="users"/></div></article>
            <article className="stat-card"><div><span className="stat-label">On leave</span><strong>{employees.filter((employee) => employee.status === 'On Leave').length}</strong><small><b>2</b> returning soon</small></div><div className="stat-icon orange"><Icon name="calendar"/></div></article>
            <article className="stat-card"><div><span className="stat-label">Departments</span><strong>{new Set(employees.map((employee) => employee.department)).size}</strong><small><b>+1</b> new department</small></div><div className="stat-icon blue"><Icon name="building"/></div></article>
          </section>

          <section className="table-card">
            <div className="table-toolbar">
              <div className="search-box"><Icon name="search" size={17}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search employees..." /></div>
              <div className="toolbar-actions">
                <select value={department} onChange={(event) => setDepartment(event.target.value)} aria-label="Filter by department">
                  <option>All departments</option>
                  {[...new Set(employees.map((employee) => employee.department))].map((item) => <option key={item}>{item}</option>)}
                </select>
                <button className="filter-button"><Icon name="filter" size={17}/> Filters</button>
              </div>
            </div>

            <div className="table-wrap">
              <table>
                <thead><tr><th className="checkbox-cell"><input type="checkbox" checked={allVisibleSelected} onChange={toggleAll}/></th><th>Employee</th><th>Employee ID</th><th>Role</th><th>Department</th><th>Status</th><th>Joined</th><th></th></tr></thead>
                <tbody>
                  {filtered.map((employee) => (
                    <tr key={employee.id}>
                      <td className="checkbox-cell"><input type="checkbox" checked={selected.includes(employee.id)} onChange={() => toggleSelected(employee.id)}/></td>
                      <td><div className="employee"><div className="employee-avatar" style={{ background: employee.color }}>{employee.avatar}</div><div><strong>{employee.name}</strong><span>{employee.email}</span></div></div></td>
                      <td className="muted">{employee.id}</td><td>{employee.role}</td><td>{employee.department}</td>
                      <td><span className={`status ${employee.status.toLowerCase().replace(' ', '-')}`}><i></i>{employee.status}</span></td>
                      <td className="muted">{employee.joined}</td>
                      <td><button className="row-menu" aria-label={`Actions for ${employee.name}`}><Icon name="dots"/></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && <div className="empty-state">No employees found.</div>}
            </div>

            <div className="pagination"><span>Showing 1 to {filtered.length} of {filtered.length} results</span><div className="page-buttons"><button disabled>Previous</button><button className="current">1</button><button>2</button><button>Next</button></div></div>
          </section>
        </div>
      </main>

      {modal && <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setModal(false)}>
        <form className="modal" onSubmit={addEmployee}>
          <div className="modal-heading"><div><h2>Add employee</h2><p>Create a new employee profile.</p></div><button type="button" className="close-button" onClick={() => setModal(false)}>×</button></div>
          <label>Full name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="e.g. Maya Chen"/></label>
          <label>Email address<input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="maya@wissen.com"/></label>
          <label>Role<input required value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })} placeholder="e.g. Product Manager"/></label>
          <label>Department<select value={form.department} onChange={(event) => setForm({ ...form, department: event.target.value })}><option>Engineering</option><option>Design</option><option>Marketing</option><option>Human Resources</option></select></label>
          <div className="modal-actions"><button type="button" className="cancel-button" onClick={() => setModal(false)}>Cancel</button><button className="primary-button" type="submit">Add employee</button></div>
        </form>
      </div>}
    </div>
  )
}

export default App
