import { useEffect, useState } from 'react'
import { BrowserRouter, NavLink, Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import {
  Bell, Building2, CalendarDays, ChevronDown, CircleDollarSign,
  LayoutDashboard, Menu, Search, Settings, Target, TrendingUp, UserRound,
  UsersRound, ClipboardCheck, X, Plus, Download, Pencil,
  Trash2, Eye, LogOut, CheckCircle2
} from 'lucide-react'
import './App.css'

const seedEmployees = [
  { id:'EMP001', firstName:'Olivia', lastName:'Rhye', name:'Olivia Rhye', email:'olivia@wissen.com', phone:'+1 555 0101', department:'Design', designation:'Product Designer', status:'Active', joined:'2024-06-12', dob:'1995-08-14', gender:'Female', address:'Austin, TX', manager:'Alex Kim', type:'Full-time', salary:72000, emergencyName:'Sam Rhye', emergencyPhone:'+1 555 0191', avatar:'OR' },
  { id:'EMP002', firstName:'Phoenix', lastName:'Baker', name:'Phoenix Baker', email:'phoenix@wissen.com', phone:'+1 555 0102', department:'Engineering', designation:'Engineering Manager', status:'Active', joined:'2023-03-04', dob:'1992-11-22', gender:'Male', address:'Seattle, WA', manager:'Alex Kim', type:'Full-time', salary:115000, emergencyName:'Robin Baker', emergencyPhone:'+1 555 0192', avatar:'PB' },
  { id:'EMP003', firstName:'Lana', lastName:'Steiner', name:'Lana Steiner', email:'lana@wissen.com', phone:'+1 555 0103', department:'Engineering', designation:'Frontend Developer', status:'Active', joined:'2023-09-18', dob:'1997-02-10', gender:'Female', address:'Denver, CO', manager:'Phoenix Baker', type:'Full-time', salary:88000, emergencyName:'Mia Steiner', emergencyPhone:'+1 555 0193', avatar:'LS' },
  { id:'EMP004', firstName:'Demi', lastName:'Wilkinson', name:'Demi Wilkinson', email:'demi@wissen.com', phone:'+1 555 0104', department:'Design', designation:'UX Researcher', status:'On Leave', joined:'2024-01-29', dob:'1994-05-27', gender:'Female', address:'Boston, MA', manager:'Olivia Rhye', type:'Contract', salary:68000, emergencyName:'Lee Wilkinson', emergencyPhone:'+1 555 0194', avatar:'DW' },
  { id:'EMP005', firstName:'Candice', lastName:'Wu', name:'Candice Wu', email:'candice@wissen.com', phone:'+1 555 0105', department:'Human Resources', designation:'HR Specialist', status:'Active', joined:'2022-11-07', dob:'1991-07-09', gender:'Female', address:'Chicago, IL', manager:'Alex Kim', type:'Full-time', salary:65000, emergencyName:'Tyler Wu', emergencyPhone:'+1 555 0195', avatar:'CW' },
  { id:'EMP006', firstName:'Natali', lastName:'Craig', name:'Natali Craig', email:'natali@wissen.com', phone:'+1 555 0106', department:'Marketing', designation:'Marketing Lead', status:'Inactive', joined:'2023-05-21', dob:'1993-12-03', gender:'Female', address:'New York, NY', manager:'Alex Kim', type:'Full-time', salary:92000, emergencyName:'Kai Craig', emergencyPhone:'+1 555 0196', avatar:'NC' },
]
const seedDepartments = [
  { id:'D001', name:'Engineering', head:'Phoenix Baker', status:'Active', description:'Builds and maintains core products and platforms.' },
  { id:'D002', name:'Design', head:'Olivia Rhye', status:'Active', description:'Creates intuitive, accessible customer experiences.' },
  { id:'D003', name:'Human Resources', head:'Candice Wu', status:'Active', description:'Supports employee experience and organizational growth.' },
  { id:'D004', name:'Marketing', head:'Natali Craig', status:'Active', description:'Leads brand, growth, and customer communication.' },
]
const emptyEmployee = { id:'', firstName:'', lastName:'', email:'', phone:'', department:'Engineering', designation:'', dob:'', gender:'Prefer not to say', address:'', manager:'', joined:'', type:'Full-time', status:'Active', salary:'', emergencyName:'', emergencyPhone:'' }

function useStoredState(key, initial) {
  const [value,setValue] = useState(() => { try { return JSON.parse(localStorage.getItem(key)) || initial } catch { return initial } })
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key,value])
  return [value,setValue]
}

function Modal({ title, onClose, children, wide=false }) {
  return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}><div className={`modal ${wide?'modal-wide':''}`} role="dialog" aria-modal="true">
    <div className="modal-heading"><div><h2>{title}</h2></div><button className="icon-button" onClick={onClose} aria-label="Close"><X size={18}/></button></div>{children}
  </div></div>
}

function App() {
  const [employees,setEmployees] = useStoredState('wissen-employees',seedEmployees)
  const [departments,setDepartments] = useStoredState('wissen-departments',seedDepartments)
  const [attendance,setAttendance] = useStoredState('wissen-attendance',[
    { id:'A1', employeeId:'EMP001', date:'2026-12-01', checkIn:'09:02', checkOut:'17:41', status:'Present' },
    { id:'A2', employeeId:'EMP002', date:'2026-12-01', checkIn:'09:18', checkOut:'18:02', status:'Late' },
    { id:'A3', employeeId:'EMP003', date:'2026-12-01', checkIn:'08:55', checkOut:'17:25', status:'Present' },
  ])
  const [leaveRequests,setLeaveRequests] = useStoredState('wissen-leaves',[
    { id:'L1', employeeId:'EMP004', type:'Casual Leave', start:'2026-12-02', end:'2026-12-03', reason:'Personal appointment', status:'Pending' },
  ])
  const [payroll,setPayroll] = useStoredState('wissen-payroll',employees.map(e => ({ id:`P${e.id}`, employeeId:e.id, month:'December', year:'2026', basic:e.salary/12, allowances:1200, deductions:450, status:'Draft' })))
  const [performance,setPerformance] = useStoredState('wissen-performance',[
    { id:'R1', employeeId:'EMP001', period:'Q4 2026', rating:'4.5', goals:'Improve design system adoption', achievements:'Delivered 3 major workflow improvements', comments:'Consistent, thoughtful work.', areas:'Project estimation', status:'Completed' },
  ])
  const [settings,setSettings] = useStoredState('wissen-settings',{ company:'Wissen Test', idPrefix:'EMP', role:'Admin', theme:'Light' })
  const [role,setRole] = useStoredState('wissen-role','Admin')
  const [sidebarOpen,setSidebarOpen] = useState(false)
  const [toast,setToast] = useState('')
  const notify = (message) => setToast(message)
  useEffect(() => { if(!toast)return; const t=setTimeout(()=>setToast(''),2600); return()=>clearTimeout(t) },[toast])

  const navItems = [
    ['Dashboard','/',LayoutDashboard],['Employees','/employees',UsersRound],['Departments','/departments',Building2],
    ['Attendance','/attendance',ClipboardCheck],['Leave Management','/leave',CalendarDays],['Payroll','/payroll',CircleDollarSign],
    ['Performance','/performance',Target],['Reports','/reports',TrendingUp],['Settings','/settings',Settings],
  ]

  return <BrowserRouter><div className="ems-shell">
    <aside className={`sidebar ${sidebarOpen?'open':''}`}>
      <div className="brand"><div className="brand-mark">W</div><div><strong>Wissen<span>.</span></strong><small>HR Management</small></div></div>
      <button className="sidebar-close" onClick={()=>setSidebarOpen(false)}><X size={20}/></button>
      <nav>{navItems.map(([label,path,Icon]) => {
        const restricted = role==='Employee' && !['Dashboard','Employees'].includes(label)
        return restricted ? null : <NavLink key={label} to={path} end={path==='/'} onClick={()=>setSidebarOpen(false)}><Icon size={18}/><span>{label}</span></NavLink>
      })}</nav>
      <div className="sidebar-profile"><div className="avatar">AK</div><div><strong>Alex Kim</strong><span>{role}</span></div><ChevronDown size={16}/></div>
    </aside>
    {sidebarOpen && <button className="backdrop" aria-label="Close menu" onClick={()=>setSidebarOpen(false)} />}
    <main className="main">
      <Topbar setSidebarOpen={setSidebarOpen} role={role} setRole={setRole} notify={notify}/>
      <Routes>
        <Route path="/" element={<Dashboard employees={employees} departments={departments} attendance={attendance} leaveRequests={leaveRequests}/>} />
        <Route path="/employees" element={<Employees employees={employees} setEmployees={setEmployees} departments={departments} notify={notify}/>} />
        <Route path="/employees/:id" element={<EmployeeProfile employees={employees} attendance={attendance} leaveRequests={leaveRequests} performance={performance}/>} />
        <Route path="/departments" element={<Departments departments={departments} setDepartments={setDepartments} employees={employees} notify={notify}/>} />
        <Route path="/attendance" element={<Attendance attendance={attendance} setAttendance={setAttendance} employees={employees} notify={notify}/>} />
        <Route path="/leave" element={<Leave leaveRequests={leaveRequests} setLeaveRequests={setLeaveRequests} employees={employees} notify={notify} role={role}/>} />
        <Route path="/payroll" element={<Payroll payroll={payroll} setPayroll={setPayroll} employees={employees} notify={notify}/>} />
        <Route path="/performance" element={<Performance performance={performance} setPerformance={setPerformance} employees={employees} notify={notify}/>} />
        <Route path="/reports" element={<Reports employees={employees} departments={departments} attendance={attendance} leaveRequests={leaveRequests} payroll={payroll}/>} />
        <Route path="/settings" element={<SettingsPage settings={settings} setSettings={setSettings} role={role} setRole={setRole} notify={notify}/>} />
        <Route path="*" element={<Navigate to="/" replace/>}/>
      </Routes>
    </main>
    {toast && <div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
  </div></BrowserRouter>
}

function Topbar({setSidebarOpen,role,setRole,notify}) {
  const [profile,setProfile]=useState(false)
  return <header className="topbar"><button className="mobile-menu" onClick={()=>setSidebarOpen(true)}><Menu size={21}/></button><div className="top-search"><Search size={16}/><input placeholder="Search employees, departments..." onChange={(e)=>e.target.value && notify(`Searching for "${e.target.value}"`)}/></div><div className="top-actions"><button className="icon-button" onClick={()=>notify('You have no new notifications')}><Bell size={18}/></button><div className="top-profile" onClick={()=>setProfile(!profile)}><div className="avatar small">AK</div><div><strong>Alex Kim</strong><span>{role}</span></div><ChevronDown size={15}/>{profile&&<div className="profile-menu"><button onClick={()=>notify('Profile opened')}>My profile</button><button onClick={()=>notify('Account settings opened')}>Account settings</button><button onClick={()=>setRole(role==='Admin'?'Employee':'Admin')}><LogOut size={14}/> Switch demo role</button></div>}</div></div></header>
}

function PageHeading({title,subtitle,actions}) {
  return <div className="page-heading"><div><h1>{title}</h1><p>{subtitle}</p></div>{actions&&<div className="heading-actions">{actions}</div>}</div>
}
function StatCard({label,value,note,icon:Icon,kind='purple'}) {
  return <article className="stat-card"><div><span>{label}</span><strong>{value}</strong><small>{note}</small></div><div className={`stat-icon ${kind}`}><Icon size={19}/></div></article>
}

function Dashboard({employees,departments,attendance,leaveRequests}) {
  const active=employees.filter(e=>e.status==='Active').length
  const onLeave=employees.filter(e=>e.status==='On Leave').length
  const departmentCounts=departments.map(d=>({name:d.name,count:employees.filter(e=>e.department===d.name).length}))
  const recent=[...employees].sort((a,b)=>b.joined.localeCompare(a.joined)).slice(0,4)
  return <div className="content"><PageHeading title="Dashboard" subtitle="Company-wide employee overview"/><div className="stats-grid">
    <StatCard label="Total Employees" value={employees.length} note="+12% this month" icon={UsersRound}/>
    <StatCard label="Active Employees" value={active} note="+8% this month" icon={UserRound} kind="green"/>
    <StatCard label="Employees on Leave" value={onLeave} note={`${leaveRequests.filter(l=>l.status==='Pending').length} pending requests`} icon={CalendarDays} kind="orange"/>
    <StatCard label="Departments" value={departments.length} note="Across the organization" icon={Building2} kind="blue"/>
  </div>
  <div className="dashboard-grid">
    <section className="panel"><div className="panel-heading"><div><h2>Attendance Overview</h2><p>Today, December 1</p></div><button>View details</button></div><div className="attendance-bar"><div><span>Present</span><strong>{attendance.filter(a=>a.status==='Present').length}</strong></div><div><span>Late</span><strong>{attendance.filter(a=>a.status==='Late').length}</strong></div><div><span>Absent</span><strong>{Math.max(0,employees.length-attendance.length)}</strong></div></div><div className="attendance-line"><div style={{width:`${(attendance.filter(a=>a.status==='Present').length/employees.length)*100}%`}}></div></div></section>
    <section className="panel"><div className="panel-heading"><div><h2>Department Distribution</h2><p>Employees by team</p></div></div><div className="department-bars">{departmentCounts.map(d=><div key={d.name}><div className="bar-label"><span>{d.name}</span><strong>{d.count}</strong></div><div className="bar-track"><i style={{width:`${Math.max(8,d.count*18)}%`}}/></div></div>)}</div></section>
  </div>
  <div className="dashboard-grid bottom">
    <section className="panel"><div className="panel-heading"><div><h2>Recently Added</h2><p>Latest employee profiles</p></div></div><div className="activity-list">{recent.map(e=><div className="activity-row" key={e.id}><div className="avatar colored">{e.avatar}</div><div><strong>{e.name}</strong><span>{e.designation}</span></div><time>{formatDate(e.joined)}</time></div>)}</div></section>
    <section className="panel"><div className="panel-heading"><div><h2>Upcoming Birthdays</h2><p>Celebrate this month</p></div></div><div className="activity-list">{employees.slice(0,4).map((e,i)=><div className="activity-row" key={e.id}><div className="avatar colored">{e.avatar}</div><div><strong>{e.name}</strong><span>{e.department}</span></div><time>{['Dec 3','Dec 7','Dec 12','Dec 18'][i]}</time></div>)}</div></section>
  </div></div>
}

function formatDate(value) { if(!value)return '—'; const d=new Date(value.includes('T')||value.includes('-')?value:'2026-12-01'); return isNaN(d)?value:d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}) }

function Employees({employees,setEmployees,departments,notify}) {
  const navigate=useNavigate()
  const [search,setSearch]=useState(''),[department,setDepartment]=useState('All departments'),[status,setStatus]=useState('All statuses'),[selected,setSelected]=useState([]),[modal,setModal]=useState(false),[editing,setEditing]=useState(null),[page,setPage]=useState(1),[sort,setSort]=useState({key:'name',dir:'asc'}),[error,setError]=useState('')
  const [form,setForm]=useState(emptyEmployee)
  const pageSize=5
  const openAdd=()=>{setEditing(null);setForm({...emptyEmployee,id:`EMP${String(Math.max(0,...employees.map(e=>Number(e.id.replace(/\D/g,''))||0))+1).padStart(3,'0')}`});setError('');setModal(true)}
  const openEdit=e=>{setEditing(e.id);setForm({...e,firstName:e.firstName||e.name?.split(' ')[0]||'',lastName:e.lastName||e.name?.split(' ').slice(1).join('')||''});setError('');setModal(true)}
  const save=e=>{
    e.preventDefault()
    if(employees.some(x=>x.id===form.id&&x.id!==editing)){setError('Employee ID already exists');return}
    if(employees.some(x=>x.email.toLowerCase()===form.email.toLowerCase()&&x.id!==editing)){setError('Email address already exists');return}
    if(!form.firstName.trim()||!form.lastName.trim()||!form.email.trim()||!form.designation.trim()){setError('Please complete all required fields');return}
    const item={...form,name:`${form.firstName.trim()} ${form.lastName.trim()}`,salary:Number(form.salary)||0,avatar:`${form.firstName[0]}${form.lastName[0]}`.toUpperCase()}
    if(editing)setEmployees(es=>es.map(x=>x.id===editing?item:x));else setEmployees(es=>[item,...es])
    setModal(false);notify(editing?'Employee updated successfully':'Employee added successfully')
  }
  const remove=e=>{setEmployees(es=>es.filter(x=>x.id!==e));setSelected(s=>s.filter(id=>id!==e));notify('Employee deleted')}
  const exportCsv=()=>{
    const rows=[['Employee ID','Name','Email','Phone','Department','Designation','Status','Joining Date'],...employees.map(e=>[e.id,e.name,e.email,e.phone,e.department,e.designation,e.status,e.joined])]
    const csv=rows.map(r=>r.map(v=>`"${String(v||'').replace(/"/g,'""')}"`).join(',')).join('\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download='employees.csv';a.click();URL.revokeObjectURL(url);notify('Employee report exported')
  }
  let filtered=employees.filter(e=>(department==='All departments'||e.department===department)&&(status==='All statuses'||e.status===status)&&`${e.name} ${e.email} ${e.id} ${e.designation}`.toLowerCase().includes(search.toLowerCase()))
  filtered=[...filtered].sort((a,b)=>{const av=String(a[sort.key]||'').toLowerCase(),bv=String(b[sort.key]||'').toLowerCase();return sort.dir==='asc'?av.localeCompare(bv):bv.localeCompare(av)})
  const pages=Math.max(1,Math.ceil(filtered.length/pageSize)),visible=filtered.slice((page-1)*pageSize,page*pageSize)
  const allVisible=visible.length&&visible.every(e=>selected.includes(e.id))
  return <div className="content"><PageHeading title="Employees" subtitle="Manage employee profiles and employment details" actions={<><button className="secondary-button" onClick={exportCsv}><Download size={16}/>Export</button><button className="primary-button" onClick={openAdd}><Plus size={16}/>Add employee</button></>}/>
    {selected.length>0&&<div className="bulk-bar"><span>{selected.length} selected</span><button onClick={()=>{setEmployees(es=>es.filter(e=>!selected.includes(e.id)));setSelected([]);notify('Selected employees deleted')}}><Trash2 size={15}/>Delete selected</button></div>}
    <section className="table-card"><div className="table-toolbar"><div className="search-box"><Search size={17}/><input value={search} onChange={e=>{setSearch(e.target.value);setPage(1)}} placeholder="Search employees..."/></div><div className="toolbar-actions"><select value={department} onChange={e=>{setDepartment(e.target.value);setPage(1)}}><option>All departments</option>{departments.map(d=><option key={d.id}>{d.name}</option>)}</select><select value={status} onChange={e=>{setStatus(e.target.value);setPage(1)}}><option>All statuses</option><option>Active</option><option>On Leave</option><option>Inactive</option></select></div></div>
      <div className="table-wrap"><table><thead><tr><th className="checkbox-cell"><input type="checkbox" checked={!!allVisible} onChange={()=>setSelected(allVisible?selected.filter(id=>!visible.some(e=>e.id===id)):[...new Set([...selected,...visible.map(e=>e.id)])])}/></th><th><button onClick={()=>setSort(s=>({key:'name',dir:s.key==='name'&&s.dir==='asc'?'desc':'asc'}))}>Employee</button></th><th>Employee ID</th><th>Department</th><th>Designation</th><th>Status</th><th>Joining Date</th><th></th></tr></thead><tbody>{visible.map(e=><tr key={e.id}>
        <td className="checkbox-cell"><input type="checkbox" checked={selected.includes(e.id)} onChange={()=>setSelected(s=>s.includes(e.id)?s.filter(id=>id!==e.id):[...s,e.id])}/></td>
        <td><button className="employee-link" onClick={()=>navigate(`/employees/${e.id}`)}><div className="avatar colored">{e.avatar}</div><div><strong>{e.name}</strong><span>{e.email}</span></div></button></td>
        <td className="muted">{e.id}</td><td>{e.department}</td><td>{e.designation}</td><td><span className={`status ${e.status.toLowerCase().replace(' ','-')}`}><i/>{e.status}</span></td><td className="muted">{formatDate(e.joined)}</td>
        <td><div className="row-actions"><button title="View" onClick={()=>navigate(`/employees/${e.id}`)}><Eye size={15}/></button><button title="Edit" onClick={()=>openEdit(e)}><Pencil size={15}/></button><button title="Delete" onClick={()=>remove(e.id)}><Trash2 size={15}/></button></div></td>
      </tr>)}</tbody></table>{visible.length===0&&<div className="empty-state">No employees found.</div>}</div>
      <div className="pagination"><span>Showing {visible.length?((page-1)*pageSize)+1:0} to {Math.min(page*pageSize,filtered.length)} of {filtered.length}</span><div className="page-buttons"><button disabled={page===1} onClick={()=>setPage(page-1)}>Previous</button>{Array.from({length:pages},(_,i)=>i+1).map(n=><button key={n} className={n===page?'current':''} onClick={()=>setPage(n)}>{n}</button>)}<button disabled={page===pages} onClick={()=>setPage(page+1)}>Next</button></div></div>
    </section>
    {modal&&<Modal title={editing?'Edit Employee':'Add Employee'} onClose={()=>setModal(false)} wide><form onSubmit={save}>
      {error&&<div className="form-error">{error}</div>}<div className="form-grid">
      <label>Employee ID<input required value={form.id} disabled={!!editing} onChange={e=>setForm({...form,id:e.target.value.toUpperCase()})}/></label>
      <label>First Name<input required value={form.firstName} onChange={e=>setForm({...form,firstName:e.target.value})}/></label>
      <label>Last Name<input required value={form.lastName} onChange={e=>setForm({...form,lastName:e.target.value})}/></label>
      <label>Email<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
      <label>Phone<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label>
      <label>Date of Birth<input type="date" value={form.dob} onChange={e=>setForm({...form,dob:e.target.value})}/></label>
      <label>Gender<select value={form.gender} onChange={e=>setForm({...form,gender:e.target.value})}><option>Male</option><option>Female</option><option>Non-binary</option><option>Prefer not to say</option></select></label>
      <label>Address<input value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/></label>
      <label>Department<select value={form.department} onChange={e=>setForm({...form,department:e.target.value})}>{departments.map(d=><option key={d.id}>{d.name}</option>)}</select></label>
      <label>Designation<input required value={form.designation} onChange={e=>setForm({...form,designation:e.target.value})}/></label>
      <label>Reporting Manager<input value={form.manager} onChange={e=>setForm({...form,manager:e.target.value})}/></label>
      <label>Joining Date<input required type="date" value={form.joined} onChange={e=>setForm({...form,joined:e.target.value})}/></label>
      <label>Employment Type<select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option>Full-time</option><option>Part-time</option><option>Contract</option><option>Intern</option></select></label>
      <label>Employment Status<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option>Active</option><option>On Leave</option><option>Inactive</option></select></label>
      <label>Salary<input type="number" min="0" value={form.salary} onChange={e=>setForm({...form,salary:e.target.value})}/></label>
      <label>Emergency Contact Name<input value={form.emergencyName} onChange={e=>setForm({...form,emergencyName:e.target.value})}/></label>
      <label>Emergency Contact Number<input value={form.emergencyPhone} onChange={e=>setForm({...form,emergencyPhone:e.target.value})}/></label>
      </div><div className="modal-actions"><button type="button" className="cancel-button" onClick={()=>setModal(false)}>Cancel</button><button className="primary-button">{editing?'Save changes':'Add employee'}</button></div>
    </form></Modal>}
  </div>
}

function EmployeeProfile({employees,attendance,leaveRequests,performance}) {
  const {id}=useParams(),navigate=useNavigate(),[tab,setTab]=useState('Personal')
  const employee=employees.find(e=>e.id===id)
  if(!employee)return <div className="content"><div className="empty-state">Employee not found. <button onClick={()=>navigate('/employees')}>Back to employees</button></div></div>
  const employeeAttendance=attendance.filter(a=>a.employeeId===employee.id)
  const employeeLeaves=leaveRequests.filter(l=>l.employeeId===employee.id)
  const employeeReviews=performance.filter(r=>r.employeeId===employee.id)
  const sections={
    Personal:[['Full Name',employee.name],['Email',employee.email],['Phone',employee.phone],['Date of Birth',formatDate(employee.dob)],['Gender',employee.gender],['Address',employee.address]],
    Employment:[['Employee ID',employee.id],['Department',employee.department],['Designation',employee.designation],['Manager',employee.manager],['Joining Date',formatDate(employee.joined)],['Employment Type',employee.type],['Status',employee.status]],
    Contact:[['Work Email',employee.email],['Phone',employee.phone],['Address',employee.address],['Emergency Contact',employee.emergencyName],['Emergency Number',employee.emergencyPhone]],
    Salary:[['Annual Salary',`$${Number(employee.salary||0).toLocaleString()}`],['Monthly Salary',`$${Math.round(Number(employee.salary||0)/12).toLocaleString()}`],['Pay Cycle','Monthly'],['Currency','USD']],
  }
  return <div className="content"><button className="back-button" onClick={()=>navigate('/employees')}>← Back to employees</button><div className="profile-header"><div className="avatar profile-avatar colored">{employee.avatar}</div><div><h1>{employee.name}</h1><p>{employee.designation} · {employee.department}</p></div><span className={`status ${employee.status.toLowerCase().replace(' ','-')}`}><i/>{employee.status}</span></div>
    <div className="tabs">{['Personal','Employment','Contact','Salary','Attendance History','Leave History','Performance History'].map(t=><button key={t} className={tab===t?'active':''} onClick={()=>setTab(t)}>{t}</button>)}</div>
    <section className="panel profile-panel">{sections[tab]?<div className="detail-grid">{sections[tab].map(([label,value])=><div key={label}><span>{label}</span><strong>{value||'—'}</strong></div>)}</div>:
      tab==='Attendance History'?<SimpleTable headers={['Date','Check In','Check Out','Status']} rows={employeeAttendance.map(a=>[a.date,a.checkIn,a.checkOut,a.status])}/>:
      tab==='Leave History'?<SimpleTable headers={['Type','Start','End','Status']} rows={employeeLeaves.map(l=>[l.type,l.start,l.end,l.status])}/>:
      <SimpleTable headers={['Period','Rating','Goals','Status']} rows={employeeReviews.map(r=>[r.period,r.rating,r.goals,r.status])}/>}</section>
  </div>
}

function SimpleTable({headers,rows}) {
  return <div className="table-wrap"><table><thead><tr>{headers.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{rows.length?rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>):<tr><td colSpan={headers.length}>No records available.</td></tr>}</tbody></table></div>
}

function Departments({departments,setDepartments,employees,notify}) {
  const [modal,setModal]=useState(false),[editing,setEditing]=useState(null),[form,setForm]=useState({name:'',head:'',description:'',status:'Active'})
  const open=e=>{setEditing(e?.id||null);setForm(e?{name:e.name,head:e.head,description:e.description,status:e.status}:{name:'',head:'',description:'',status:'Active'});setModal(true)}
  const save=e=>{e.preventDefault();if(!form.name.trim()){return}if(editing)setDepartments(ds=>ds.map(d=>d.id===editing?{...d,...form}:d));else setDepartments(ds=>[...ds,{id:`D${String(ds.length+1).padStart(3,'0')}`,...form}]);setModal(false);notify(editing?'Department updated':'Department added')}
  const remove=d=>{if(employees.some(e=>e.department===d.name)){notify('Reassign employees before deleting this department');return}setDepartments(ds=>ds.filter(x=>x.id!==d.id));notify('Department deleted')}
  return <div className="content"><PageHeading title="Departments" subtitle="Organize teams and department leadership" actions={<button className="primary-button" onClick={()=>open()}><Plus size={16}/>Add department</button>}/>
    <div className="department-grid">{departments.map(d=><article className="department-card" key={d.id}><div className="department-card-head"><div className="stat-icon blue"><Building2 size={20}/></div><div className="row-actions"><button onClick={()=>open(d)}><Pencil size={15}/></button><button onClick={()=>remove(d)}><Trash2 size={15}/></button></div></div><h2>{d.name}</h2><p>{d.description}</p><div className="department-meta"><div><span>Department Head</span><strong>{d.head||'Not assigned'}</strong></div><div><span>Employees</span><strong>{employees.filter(e=>e.department===d.name).length}</strong></div></div><span className={`status ${d.status==='Active'?'active':'inactive'}`}><i/>{d.status}</span></article>)}</div>
    {modal&&<Modal title={editing?'Edit Department':'Add Department'} onClose={()=>setModal(false)}><form onSubmit={save}><div className="form-grid single"><label>Department Name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Department Head<input value={form.head} onChange={e=>setForm({...form,head:e.target.value})}/></label><label>Description<textarea rows="3" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label><label>Status<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option>Active</option><option>Inactive</option></select></label></div><div className="modal-actions"><button type="button" className="cancel-button" onClick={()=>setModal(false)}>Cancel</button><button className="primary-button">Save department</button></div></form></Modal>}
  </div>
}

function Attendance({attendance,setAttendance,employees,notify}) {
  const [date,setDate]=useState('2026-12-01'),[status,setStatus]=useState('All statuses'),[search,setSearch]=useState('')
  const employeeName=id=>employees.find(e=>e.id===id)?.name||id
  const visible=attendance.filter(a=>(date===''||a.date===date)&&(status==='All statuses'||a.status===status)&&employeeName(a.employeeId).toLowerCase().includes(search.toLowerCase()))
  const checkIn=()=>{const employeeId=employees[0]?.id;if(!employeeId)return;const today=new Date().toISOString().slice(0,10);const now=new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',hour12:false});setAttendance(items=>[...items,{id:`A${Date.now()}`,employeeId,date:today,checkIn:now,checkOut:'—',status:'Present'}]);notify('Check-in recorded')}
  return <div className="content"><PageHeading title="Attendance" subtitle="Monitor daily check-ins and attendance status" actions={<button className="primary-button" onClick={checkIn}><Plus size={16}/>Check in</button>}/>
    <div className="stats-grid"><StatCard label="Present" value={attendance.filter(a=>a.status==='Present').length} note="Today" icon={CheckCircle2} kind="green"/><StatCard label="Late" value={attendance.filter(a=>a.status==='Late').length} note="Needs review" icon={ClipboardCheck} kind="orange"/><StatCard label="Absent" value={attendance.filter(a=>a.status==='Absent').length} note="Today" icon={UsersRound} kind="purple"/><StatCard label="On Leave" value={attendance.filter(a=>a.status==='On Leave').length} note="Approved" icon={CalendarDays} kind="blue"/></div>
    <section className="table-card"><div className="table-toolbar"><div className="search-box"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search employee..."/></div><div className="toolbar-actions"><input type="date" value={date} onChange={e=>setDate(e.target.value)} aria-label="Attendance date"/><select value={status} onChange={e=>setStatus(e.target.value)}><option>All statuses</option><option>Present</option><option>Absent</option><option>Late</option><option>Half-Day</option><option>On Leave</option></select></div></div><SimpleTable headers={['Employee','Date','Check In','Check Out','Status']} rows={visible.map(a=>[employeeName(a.employeeId),a.date,a.checkIn,a.checkOut,a.status])}/></section>
  </div>
}

function Leave({leaveRequests,setLeaveRequests,employees,notify,role}) {
  const [modal,setModal]=useState(false),[form,setForm]=useState({employeeId:'',type:'Casual Leave',start:'',end:'',reason:''}),[error,setError]=useState('')
  const name=id=>employees.find(e=>e.id===id)?.name||id
  const save=e=>{e.preventDefault();if(!form.employeeId||!form.start||!form.end||form.end<form.start){setError('Select an employee and valid date range');return}const overlap=leaveRequests.some(l=>l.employeeId===form.employeeId&&l.status!=='Rejected'&&l.status!=='Cancelled'&&form.start<=l.end&&form.end>=l.start);if(overlap){setError('Leave overlaps with an existing request');return}setLeaveRequests(ls=>[...ls,{id:`L${Date.now()}`,...form,status:'Pending'}]);setModal(false);setError('');notify('Leave request submitted')}
  const update=(id,status)=>{setLeaveRequests(ls=>ls.map(l=>l.id===id?{...l,status}:l));notify(`Leave request ${status.toLowerCase()}`)}
  return <div className="content"><PageHeading title="Leave Management" subtitle="Apply, review, and approve employee leave" actions={<button className="primary-button" onClick={()=>setModal(true)}><Plus size={16}/>Apply for leave</button>}/>
    <div className="stats-grid"><StatCard label="Pending" value={leaveRequests.filter(l=>l.status==='Pending').length} note="Awaiting approval" icon={CalendarDays} kind="orange"/><StatCard label="Approved" value={leaveRequests.filter(l=>l.status==='Approved').length} note="This year" icon={CheckCircle2} kind="green"/><StatCard label="Rejected" value={leaveRequests.filter(l=>l.status==='Rejected').length} note="This year" icon={X} kind="purple"/><StatCard label="Cancelled" value={leaveRequests.filter(l=>l.status==='Cancelled').length} note="This year" icon={Trash2} kind="blue"/></div>
    <section className="table-card"><SimpleTable headers={['Employee','Leave Type','Start','End','Reason','Status','Actions']} rows={leaveRequests.map(l=>[name(l.employeeId),l.type,l.start,l.end,l.reason,l.status,role==='Employee'?(l.status==='Pending'?<button className="table-action" onClick={()=>update(l.id,'Cancelled')}>Cancel</button>: '—'):<><button className="table-action" onClick={()=>update(l.id,'Approved')}>Approve</button><button className="table-action danger" onClick={()=>update(l.id,'Rejected')}>Reject</button></>])}/></section>
    {modal&&<Modal title="Apply for Leave" onClose={()=>setModal(false)}><form onSubmit={save}>{error&&<div className="form-error">{error}</div>}<div className="form-grid single"><label>Employee<select value={form.employeeId} onChange={e=>setForm({...form,employeeId:e.target.value})}><option value="">Select employee</option>{employees.map(e=><option key={e.id} value={e.id}>{e.name}</option>)}</select></label><label>Leave Type<select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>{['Casual Leave','Sick Leave','Earned Leave','Unpaid Leave','Maternity Leave','Paternity Leave'].map(t=><option key={t}>{t}</option>)}</select></label><div className="form-grid"><label>Start Date<input type="date" value={form.start} onChange={e=>setForm({...form,start:e.target.value})}/></label><label>End Date<input type="date" value={form.end} onChange={e=>setForm({...form,end:e.target.value})}/></label></div><label>Reason<textarea rows="3" value={form.reason} onChange={e=>setForm({...form,reason:e.target.value})}/></label></div><div className="modal-actions"><button type="button" className="cancel-button" onClick={()=>setModal(false)}>Cancel</button><button className="primary-button">Submit request</button></div></form></Modal>}
  </div>
}

function Payroll({payroll,setPayroll,employees,notify}) {
  const [search,setSearch]=useState(''),[month,setMonth]=useState('December')
  const name=id=>employees.find(e=>e.id===id)?.name||id
  const visible=payroll.filter(p=>(month==='All'||p.month===month)&&name(p.employeeId).toLowerCase().includes(search.toLowerCase()))
  const setStatus=(id,status)=>{setPayroll(ps=>ps.map(p=>p.id===id?{...p,status}:p));notify(`Payroll marked ${status.toLowerCase()}`)}
  const total=visible.reduce((sum,p)=>sum+Number(p.basic)+Number(p.allowances)-Number(p.deductions),0)
  return <div className="content"><PageHeading title="Payroll" subtitle="Monthly employee salary and payroll records" actions={<button className="primary-button" onClick={()=>notify('Payroll CSV ready to export')}><Download size={16}/>Export payroll</button>}/>
    <div className="stats-grid"><StatCard label="Net Payroll" value={`$${Math.round(total).toLocaleString()}`} note={month} icon={CircleDollarSign} kind="purple"/><StatCard label="Processed" value={payroll.filter(p=>p.status==='Paid').length} note="Paid employees" icon={CheckCircle2} kind="green"/><StatCard label="Draft" value={payroll.filter(p=>p.status==='Draft').length} note="Needs review" icon={ClipboardCheck} kind="orange"/><StatCard label="Employees" value={payroll.length} note="In payroll" icon={UsersRound} kind="blue"/></div>
    <section className="table-card"><div className="table-toolbar"><div className="search-box"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search employee..."/></div><div className="toolbar-actions"><select value={month} onChange={e=>setMonth(e.target.value)}><option>December</option><option>All</option></select></div></div><div className="table-wrap"><table><thead><tr><th>Employee</th><th>Basic Salary</th><th>Allowances</th><th>Deductions</th><th>Net Salary</th><th>Status</th><th></th></tr></thead><tbody>{visible.map(p=><tr key={p.id}><td><strong>{name(p.employeeId)}</strong></td><td>${Number(p.basic).toLocaleString()}</td><td>${Number(p.allowances).toLocaleString()}</td><td>${Number(p.deductions).toLocaleString()}</td><td><strong>${(Number(p.basic)+Number(p.allowances)-Number(p.deductions)).toLocaleString()}</strong></td><td><span className={`status ${p.status==='Paid'?'active':'on-leave'}`}><i/>{p.status}</span></td><td>{p.status==='Draft'&&<button className="table-action" onClick={()=>setStatus(p.id,'Paid')}>Mark paid</button>}</td></tr>)}</tbody></table></div></section>
  </div>
}

function Performance({performance,setPerformance,employees,notify}) {
  const [modal,setModal]=useState(false),[form,setForm]=useState({employeeId:'',period:'',rating:'',goals:'',achievements:'',comments:'',areas:'',status:'Draft'})
  const name=id=>employees.find(e=>e.id===id)?.name||id
  const save=e=>{e.preventDefault();setPerformance(rs=>[...rs,{id:`R${Date.now()}`,...form}]);setModal(false);setForm({employeeId:'',period:'',rating:'',goals:'',achievements:'',comments:'',areas:'',status:'Draft'});notify('Performance review created')}
  return <div className="content"><PageHeading title="Performance" subtitle="Create and review employee performance" actions={<button className="primary-button" onClick={()=>setModal(true)}><Plus size={16}/>New review</button>}/>
    <div className="performance-grid">{performance.map(r=><article className="panel review-card" key={r.id}><div className="review-head"><div><strong>{name(r.employeeId)}</strong><span>{r.period}</span></div><span className="rating">{r.rating}/5</span></div><div className="review-section"><span>Goals</span><p>{r.goals}</p></div><div className="review-section"><span>Achievements</span><p>{r.achievements}</p></div><div className="review-section"><span>Manager Comments</span><p>{r.comments}</p></div><span className={`status ${r.status==='Completed'?'active':'on-leave'}`}><i/>{r.status}</span></article>)}</div>
    {modal&&<Modal title="Create Performance Review" onClose={()=>setModal(false)} wide><form onSubmit={save}><div className="form-grid"><label>Employee<select required value={form.employeeId} onChange={e=>setForm({...form,employeeId:e.target.value})}><option value="">Select employee</option>{employees.map(e=><option key={e.id} value={e.id}>{e.name}</option>)}</select></label><label>Review Period<input required value={form.period} onChange={e=>setForm({...form,period:e.target.value})} placeholder="Q4 2026"/></label><label>Rating<select value={form.rating} onChange={e=>setForm({...form,rating:e.target.value})}><option value="">Select rating</option>{['1','2','3','4','4.5','5'].map(r=><option key={r}>{r}</option>)}</select></label><label>Review Status<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option>Draft</option><option>Completed</option></select></label><label className="full">Goals<textarea rows="2" value={form.goals} onChange={e=>setForm({...form,goals:e.target.value})}/></label><label className="full">Achievements<textarea rows="2" value={form.achievements} onChange={e=>setForm({...form,achievements:e.target.value})}/></label><label className="full">Manager Comments<textarea rows="2" value={form.comments} onChange={e=>setForm({...form,comments:e.target.value})}/></label><label className="full">Improvement Areas<textarea rows="2" value={form.areas} onChange={e=>setForm({...form,areas:e.target.value})}/></label></div><div className="modal-actions"><button type="button" className="cancel-button" onClick={()=>setModal(false)}>Cancel</button><button className="primary-button">Create review</button></div></form></Modal>}
  </div>
}

function Reports({employees,departments,attendance,leaveRequests,payroll}) {
  const [department,setDepartment]=useState('All departments')
  const exportReport=(title)=>{
    let rows
    if(title==='Department Report')rows=[['Department','Employees'],...departments.map(d=>[d.name,employees.filter(e=>e.department===d.name).length])]
    else if(title==='Attendance Report')rows=[['Employee','Date','Status'],...attendance.map(a=>[a.employeeId,a.date,a.status])]
    else if(title==='Leave Report')rows=[['Employee','Type','Start','End','Status'],...leaveRequests.map(l=>[l.employeeId,l.type,l.start,l.end,l.status])]
    else if(title==='Payroll Summary')rows=[['Employee','Basic','Allowances','Deductions','Net'],...payroll.map(p=>[p.employeeId,p.basic,p.allowances,p.deductions,Number(p.basic)+Number(p.allowances)-Number(p.deductions)])]
    else rows=[['Employee ID','Name','Department','Status'],...employees.map(e=>[e.id,e.name,e.department,e.status])]
    const csv=rows.map(r=>r.map(v=>`"${String(v??'').replace(/"/g,'""')}"`).join(',')).join('\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download=`${title.toLowerCase().replaceAll(' ','-')}.csv`;a.click();URL.revokeObjectURL(url)
  }
  const filtered=department==='All departments'?employees:employees.filter(e=>e.department===department)
  const cards=[['Employee Report','Employee roster, status, and department'],['Department Report','Employee distribution by department'],['Attendance Report','Attendance status and daily records'],['Leave Report','Leave requests and approval status'],['Payroll Summary','Salary, allowances, and deductions'],['Employee Status Report','Active, inactive, and on-leave employees']]
  return <div className="content"><PageHeading title="Reports" subtitle="Create and export HR reports"/><div className="report-toolbar"><label>Department<select value={department} onChange={e=>setDepartment(e.target.value)}><option>All departments</option>{departments.map(d=><option key={d.id}>{d.name}</option>)}</select></label><span>{filtered.length} matching employees</span></div><div className="report-grid">{cards.map(([title,description])=><article className="panel report-card" key={title}><div className="stat-icon blue"><TrendingUp size={20}/></div><h2>{title}</h2><p>{description}</p><button onClick={()=>exportReport(title)}><Download size={15}/>Export CSV</button></article>)}</div></div>
}

function SettingsPage({settings,setSettings,setRole,notify}) {
  const [form,setForm]=useState(settings)
  const save=e=>{e.preventDefault();setSettings(form);setRole(form.role);notify('Settings saved')}
  return <div className="content"><PageHeading title="Settings" subtitle="Configure company details and application preferences"/><form className="settings-form" onSubmit={save}><section className="panel"><h2>Company Information</h2><div className="form-grid"><label>Company Name<input value={form.company} onChange={e=>setForm({...form,company:e.target.value})}/></label><label>Employee ID Prefix<input value={form.idPrefix} onChange={e=>setForm({...form,idPrefix:e.target.value.toUpperCase()})}/></label></div></section><section className="panel"><h2>Application Preferences</h2><div className="form-grid"><label>Theme<select value={form.theme} onChange={e=>setForm({...form,theme:e.target.value})}><option>Light</option><option>System</option></select></label><label>Current Demo Role<select value={form.role} onChange={e=>setForm({...form,role:e.target.value})}><option>Admin</option><option>HR Manager</option><option>Manager</option><option>Employee</option></select></label></div><p className="security-note"><strong>Security note:</strong> Frontend role restrictions are a practice implementation only. Backend authorization is required for a real deployment.</p></section><div className="settings-actions"><button className="primary-button">Save settings</button></div></form></div>
}

export default App
