import { useEffect, useMemo, useState } from 'react'
import './App.css'

const initialEmployees = [
  { id: 'EMP001', name: 'Olivia Rhye', email: 'olivia@wissen.com', role: 'Product Designer', department: 'Design', status: 'Active', joined: 'Jun 12, 2024', avatar: 'OR', color: '#f3b899' },
  { id: 'EMP002', name: 'Phoenix Baker', email: 'phoenix@wissen.com', role: 'Engineering Manager', department: 'Engineering', status: 'Active', joined: 'Mar 4, 2023', avatar: 'PB', color: '#a6d3c8' },
  { id: 'EMP003', name: 'Lana Steiner', email: 'lana@wissen.com', role: 'Frontend Developer', department: 'Engineering', status: 'Active', joined: 'Sep 18, 2023', avatar: 'LS', color: '#d8b4d9' },
  { id: 'EMP004', name: 'Demi Wilkinson', email: 'demi@wissen.com', role: 'UX Researcher', department: 'Design', status: 'On Leave', joined: 'Jan 29, 2024', avatar: 'DW', color: '#b8c7e9' },
  { id: 'EMP005', name: 'Candice Wu', email: 'candice@wissen.com', role: 'HR Specialist', department: 'Human Resources', status: 'Active', joined: 'Nov 7, 2022', avatar: 'CW', color: '#e7b9bd' },
  { id: 'EMP006', name: 'Natali Craig', email: 'natali@wissen.com', role: 'Marketing Lead', department: 'Marketing', status: 'Inactive', joined: 'May 21, 2023', avatar: 'NC', color: '#d6c5a1' },
]

const emptyForm = { name: '', email: '', role: '', department: 'Engineering', status: 'Active' }

const Icon = ({ name, size = 18 }) => {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    building: <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 21V9h6v12M9 13H5M19 13h-4M9 17H5M19 17h-4"/></>,
    briefcase: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/></>,
    calendar: <><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></>,
    chart: <path d="M3 3v18h18M7 16v-4M12 16V8M17 16v-6"/>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.4-2.4 1a7 7 0 0 0-1.7-1L14.5 3h-5L9 6.1a7 7 0 0 0-1.7 1l-2.4-1-2 3.4 2 1.5a7 7 0 0 0 0 2l-2 1.5 2 3.4 2.4-1a7 7 0 0 0 1.7 1l.5 3.1h5l.5-3.1a7 7 0 0 0 1.7-1l2.4 1 2-3.4-2-1.5c.1-.3.1-.7.1-1z"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    filter: <><path d="M4 5h16M7 12h10M10 19h4"/></>,
    down: <path d="M6 9l6 6 6-6"/>,
    dots: <><circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    chevron: <path d="M9 18l6-6-6-6"/>,
    download: <><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></>,
}
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function App() {
  const [employees, setEmployees] = useState(() => {
    try { return JSON.parse(localStorage.getItem('wissen-employees')) || initialEmployees } catch { return initialEmployees }
  })
  const [search, setSearch] = useState('')
  const [department, setDepartment] = useState('All departments')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [selected, setSelected] = useState([])
  const [modal, setModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [openMenu, setOpenMenu] = useState(null)
  const [sortKey, setSortKey] = useState('name')
  const [sortDirection, setSortDirection] = useState('asc')
  const [page, setPage] = useState(1)
  const [toast, setToast] = useState('')
  const [form, setForm] = useState(emptyForm)
  const pageSize = 5

  useEffect(() => localStorage.setItem('wissen-employees', JSON.stringify(employees)), [employees])
  useEffect(() => {
    if (!toast) return
    const timeout = setTimeout(() => setToast(''), 2600)
    return () => clearTimeout(timeout)
  }, [toast])

  const departments = useMemo(() => [...new Set(employees.map((employee) => employee.department))].sort(), [employees])
  const filtered = useMemo(() => {
    const result = employees.filter((employee) =>
      (department === 'All departments' || employee.department === department) &&
      (statusFilter === 'All statuses' || employee.status === statusFilter) &&
      `${employee.name} ${employee.email} ${employee.role} ${employee.id}`.toLowerCase().includes(search.toLowerCase())
    )
    return result.sort((a, b) => {
      const left = String(a[sortKey] || '').toLowerCase()
      const right = String(b[sortKey] || '').toLowerCase()
      return sortDirection === 'asc' ? left.localeCompare(right) : right.localeCompare(left)
    })
  }, [employees, department, statusFilter, search, sortKey, sortDirection])

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const visibleEmployees = filtered.slice((page - 1) * pageSize, page * pageSize)

  const allVisibleSelected = visibleEmployees.length > 0 && visibleEmployees.every((employee) => selected.includes(employee.id))
  const toggleAll = () => setSelected(allVisibleSelected
    ? selected.filter((id) => !visibleEmployees.some((employee) => employee.id === id))
    : [...new Set([...selected, ...visibleEmployees.map((employee) => employee.id)])])
  const toggleSelected = (id) => setSelected((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id])

  const openAdd = () => {
    setEditingId(null)
    setForm(emptyForm)
    setModal(true)
  }
  const openEdit = (employee) => {
    setEditingId(employee.id)
    setForm({ name: employee.name, email: employee.email, role: employee.role, department: employee.department, status: employee.status })
    setOpenMenu(null)
    setModal(true)
  }
  const saveEmployee = (event) => {
    event.preventDefault()
    const initials = form.name.trim().split(/\s+/).map((word) => word[0]).join('').slice(0, 2).toUpperCase()
    if (editingId) {
      setEmployees((items) => items.map((employee) => employee.id === editingId
        ? { ...employee, ...form, name: form.name.trim(), email: form.email.trim(), role: form.role.trim(), avatar: initials || employee.avatar }
        : employee))
      setToast('Employee updated successfully')
    } else {
      const nextNumber = employees.reduce((highest, employee) => Math.max(highest, Number(employee.id.replace(/\D/g, '')) || 0), 0) + 1
      setEmployees((items) => [{
        id: `EMP${String(nextNumber).padStart(3, '0')}`,
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        role: form.role.trim(),
        joined: new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date()),
        avatar: initials || 'NE',
        color: '#b8c7e9',
      }, ...items])
      setToast('Employee added successfully')
    }
    setModal(false)
    setEditingId(null)
    setForm(emptyForm)
  }

  const deleteEmployee = (id) => {
    setEmployees((items) => items.filter((employee) => employee.id !== id))
    setSelected((items) => items.filter((item) => item !== id))
    setPage(1)
    setOpenMenu(null)
    setToast('Employee deleted')
  }

  const deleteSelected = () => {
    if (!selected.length) return
    setEmployees((items) => items.filter((employee) => !selected.includes(employee.id)))
    setToast(`${selected.length} employee${selected.length === 1 ? '' : 's'} deleted`)
    setSelected([])
    setPage(1)
  }

  const exportCsv = () => {
    const headers = ['Employee ID', 'Name', 'Email', 'Role', 'Department', 'Status', 'Joined']
    const rows = filtered.map((employee) => [employee.id, employee.name, employee.email, employee.role, employee.department, employee.status, employee.joined])
    const csv = [headers, ...rows].map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'employees.csv'
    link.click()
    URL.revokeObjectURL(url)
    setToast('Employee list exported')
  }

  const sortBy = (key) => {
    if (sortKey === key) setSortDirection((direction) => direction === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDirection('asc') }
  }

  const resetFilters = () => {
    setSearch('')
    setDepartment('All departments')
    setStatusFilter('All statuses')
    setPage(1)
  }

  return (
    <div className="app-shell" onClick={() => openMenu && setOpenMenu(null)}>
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">W</div><span>Wissen<span className="brand-dot">.</span></span></div>
        <nav className="navigation">
          <button onClick={() => setToast('Overview is available in the employee summary')}><Icon name="grid"/> <span>Overview</span></button>
          <button className="active"><Icon name="users"/> <span>Employees</span><span className="nav-count">{employees.length}</span></button>
          <button onClick={() => setToast(`${departments.length} departments available`)}><Icon name="building"/> <span>Departments</span></button>
          <button onClick={() => setToast(`${new Set(employees.map((employee) => employee.role)).size} positions available`)}><Icon name="briefcase"/> <span>Positions</span></button>
          <button onClick={() => setToast(`${employees.filter((employee) => employee.status === 'On Leave').length} employees are on leave`)}><Icon name="calendar"/> <span>Attendance</span></button>
          <button onClick={exportCsv}><Icon name="chart"/> <span>Reports</span></button>
        </nav>
        <div className="sidebar-footer">
          <button onClick={() => setToast('Settings are managed from the employee profile')}><Icon name="settings"/> <span>Settings</span></button>
          <div className="profile"><div className="profile-avatar">AK</div><div className="profile-info"><strong>Alex Kim</strong><span>HR Manager</span></div><Icon name="dots"/></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="breadcrumbs"><span>People</span><Icon name="chevron" size={14}/><strong>Employees</strong></div>
          <div className="topbar-actions"><button className="icon-button" aria-label="Notifications" onClick={() => setToast('You have no new notifications')}><Icon name="bell"/></button><div className="top-avatar">AK</div></div>
        </header>

        <div className="content">
          <div className="page-heading">
            <div><h1>Employees</h1><p>Manage and view all employee information.</p></div>
            <div className="heading-actions">
              {selected.length > 0 && <button className="danger-button" onClick={deleteSelected}>Delete ({selected.length})</button>}
              <button className="secondary-button" onClick={exportCsv}><Icon name="download" size={16}/> Export</button>
              <button className="primary-button" onClick={openAdd}><Icon name="plus" size={17}/> Add employee</button>
            </div>
          </div>

          <section className="stats-grid">
            <article className="stat-card"><div><span className="stat-label">Total employees</span><strong>{employees.length}</strong><small><b>+12%</b> vs last month</small></div><div className="stat-icon purple"><Icon name="users"/></div></article>
            <article className="stat-card"><div><span className="stat-label">Active employees</span><strong>{employees.filter((employee) => employee.status === 'Active').length}</strong><small><b>+8%</b> vs last month</small></div><div className="stat-icon green"><Icon name="users"/></div></article>
            <article className="stat-card"><div><span className="stat-label">On leave</span><strong>{employees.filter((employee) => employee.status === 'On Leave').length}</strong><small><b>Returning soon</b></small></div><div className="stat-icon orange"><Icon name="calendar"/></div></article>
            <article className="stat-card"><div><span className="stat-label">Departments</span><strong>{departments.length}</strong><small><b>Active</b> teams</small></div><div className="stat-icon blue"><Icon name="building"/></div></article>
          </section>

          <section className="table-card">
            <div className="table-toolbar">
              <div className="search-box"><Icon name="search" size={17}/><input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1) }} placeholder="Search employees..." /></div>
              <div className="toolbar-actions">
                <select value={department} onChange={(event) => { setDepartment(event.target.value); setPage(1) }} aria-label="Filter by department"><option>All departments</option>{departments.map((item) => <option key={item}>{item}</option>)}</select>
                <select value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPage(1) }} aria-label="Filter by status"><option>All statuses</option><option>Active</option><option>On Leave</option><option>Inactive</option></select>
                {(search || department !== 'All departments' || statusFilter !== 'All statuses') && <button className="filter-button" onClick={resetFilters}>Clear</button>}
              </div>
            </div>

            <div className="table-wrap">
              <table>
                <thead><tr>
                  <th className="checkbox-cell"><input type="checkbox" checked={allVisibleSelected} onChange={toggleAll}/></th>
                  <th><button className="sort-button" onClick={() => sortBy('name')}>Employee</button></th>
                  <th><button className="sort-button" onClick={() => sortBy('id')}>Employee ID</button></th>
                  <th><button className="sort-button" onClick={() => sortBy('role')}>Role</button></th>
                  <th><button className="sort-button" onClick={() => sortBy('department')}>Department</button></th>
                  <th><button className="sort-button" onClick={() => sortBy('status')}>Status</button></th>
                  <th><button className="sort-button" onClick={() => sortBy('joined')}>Joined</button></th><th></th>
                </tr></thead>
                <tbody>{visibleEmployees.map((employee) => (
                  <tr key={employee.id}>
                    <td className="checkbox-cell"><input type="checkbox" checked={selected.includes(employee.id)} onChange={() => toggleSelected(employee.id)}/></td>
                    <td><div className="employee"><div className="employee-avatar" style={{ background: employee.color }}>{employee.avatar}</div><div><strong>{employee.name}</strong><span>{employee.email}</span></div></div></td>
                    <td className="muted">{employee.id}</td><td>{employee.role}</td><td>{employee.department}</td>
                    <td><span className={`status ${employee.status.toLowerCase().replace(' ', '-')}`}><i></i>{employee.status}</span></td>
                    <td className="muted">{employee.joined}</td>
                    <td className="menu-cell"><button className="row-menu" aria-label={`Actions for ${employee.name}`} onClick={(event) => { event.stopPropagation(); setOpenMenu(openMenu === employee.id ? null : employee.id) }}><Icon name="dots"/></button>
                      {openMenu === employee.id && <div className="row-dropdown" onClick={(event) => event.stopPropagation()}><button onClick={() => openEdit(employee)}>Edit employee</button><button className="delete-link" onClick={() => deleteEmployee(employee.id)}>Delete employee</button></div>}
                    </td>
                  </tr>
                ))}</tbody>
              </table>
              {filtered.length === 0 && <div className="empty-state">No employees found. <button onClick={resetFilters}>Clear filters</button></div>}
            </div>

            <div className="pagination">
              <span>Showing {filtered.length ? (page - 1) * pageSize + 1 : 0} to {Math.min(page * pageSize, filtered.length)} of {filtered.length} results</span>
              <div className="page-buttons"><button disabled={page === 1} onClick={() => setPage((value) => value - 1)}>Previous</button>{Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button key={number} className={page === number ? 'current' : ''} onClick={() => setPage(number)}>{number}</button>)}<button disabled={page === pageCount} onClick={() => setPage((value) => value + 1)}>Next</button></div>
            </div>
          </section>
        </div>
      </main>

      {modal && <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setModal(false)}>
        <form className="modal" onSubmit={saveEmployee}>
          <div className="modal-heading"><div><h2>{editingId ? 'Edit employee' : 'Add employee'}</h2><p>{editingId ? 'Update employee profile.' : 'Create a new employee profile.'}</p></div><button type="button" className="close-button" onClick={() => setModal(false)}>×</button></div>
          <label>Full name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="e.g. Maya Chen"/></label>
          <label>Email address<input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="maya@wissen.com"/></label>
          <label>Role<input required value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })} placeholder="e.g. Product Manager"/></label>
          <div className="modal-grid"><label>Department<select value={form.department} onChange={(event) => setForm({ ...form, department: event.target.value })}>{['Engineering', 'Design', 'Marketing', 'Human Resources', ...departments.filter((item) => !['Engineering', 'Design', 'Marketing', 'Human Resources'].includes(item))].map((item) => <option key={item}>{item}</option>)}</select></label><label>Status<select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}><option>Active</option><option>On Leave</option><option>Inactive</option></select></label></div>
          <div className="modal-actions"><button type="button" className="cancel-button" onClick={() => setModal(false)}>Cancel</button><button className="primary-button" type="submit">{editingId ? 'Save changes' : 'Add employee'}</button></div>
        </form>
      </div>}
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

export default App
