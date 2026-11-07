import { FormEvent, ReactNode, useMemo, useState } from 'react'

type IconName =
  | 'grid' | 'book' | 'copies' | 'users' | 'swap' | 'scan' | 'chart' | 'settings'
  | 'search' | 'bell' | 'plus' | 'arrow' | 'eye' | 'eyeOff' | 'menu' | 'close'
  | 'edit' | 'trash' | 'check' | 'clock' | 'warning' | 'logout' | 'user'
  | 'download' | 'calendar' | 'barcode' | 'refresh' | 'return'

const paths: Record<IconName, ReactNode> = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></>,
  copies: <><rect x="6" y="4" width="14" height="16" rx="2"/><path d="M4 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
  swap: <><path d="m17 3 4 4-4 4"/><path d="M3 7h18"/><path d="m7 21-4-4 4-4"/><path d="M21 17H3"/></>,
  scan: <><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8v8M10 8v8M14 8v8M17 8v8"/></>,
  chart: <><path d="M3 3v18h18"/><path d="m7 16 4-5 4 3 5-7"/></>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.09A1.7 1.7 0 0 0 9 19.37a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.63 15 1.7 1.7 0 0 0 3.09 14H3v-4h.09A1.7 1.7 0 0 0 4.63 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.63h.02A1.7 1.7 0 0 0 10 3.09V3h4v.09A1.7 1.7 0 0 0 15 4.63a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.37 9v.02A1.7 1.7 0 0 0 20.91 10H21v4h-.09A1.7 1.7 0 0 0 19.4 15Z"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
  plus: <><path d="M12 5v14M5 12h14"/></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>,
  eyeOff: <><path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 4.2A9.7 9.7 0 0 1 12 4c6.5 0 10 8 10 8a16 16 0 0 1-2.1 3.2M6.2 6.2C3.5 8 2 12 2 12s3.5 8 10 8a9 9 0 0 0 3.8-.8"/></>,
  menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
  close: <><path d="m6 6 12 12M18 6 6 18"/></>,
  edit: <><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></>,
  trash: <><path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v6M14 11v6"/></>,
  check: <><path d="m5 12 4 4L19 6"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  warning: <><path d="M10.3 3.7 2.6 18a2 2 0 0 0 1.8 3h15.2a2 2 0 0 0 1.8-3L13.7 3.7a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></>,
  logout: <><path d="M10 17l5-5-5-5M15 12H3M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
  download: <><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
  barcode: <><path d="M3 5v14M7 5v14M10 5v14M14 5v14M17 5v14M21 5v14"/></>,
  refresh: <><path d="M20 7h-5V2M4 17h5v5"/><path d="M5.1 9A8 8 0 0 1 18.5 5.5L20 7M4 17l1.5 1.5A8 8 0 0 0 18.9 15"/></>,
  return: <><path d="m9 14-5-5 5-5"/><path d="M4 9h10a6 6 0 0 1 6 6v1"/></>,
}

function Icon({ name, size = 20, className = '' }: { name: IconName; size?: number; className?: string }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{paths[name]}</svg>
}

const nav = [
  ['Dashboard', 'grid'], ['Catalogación', 'book'], ['Ejemplares', 'copies'],
  ['Usuarios', 'users'], ['Circulación', 'swap'], ['Inventario', 'scan'],
  ['Reportes', 'chart'], ['Administración', 'settings'],
] as [string, IconName][]

const booksSeed = [
  { id: 1, title: 'Cien años de soledad', author: 'Gabriel García Márquez', isbn: '978-0307474728', dewey: '863.64', copies: 6, available: 4, year: '1967' },
  { id: 2, title: 'El principito', author: 'Antoine de Saint-Exupéry', isbn: '978-0156012195', dewey: '843.91', copies: 8, available: 5, year: '1943' },
  { id: 3, title: 'Breve historia del tiempo', author: 'Stephen Hawking', isbn: '978-0553380163', dewey: '523.1', copies: 4, available: 1, year: '1988' },
  { id: 4, title: 'La vorágine', author: 'José Eustasio Rivera', isbn: '978-9583005879', dewey: '863.5', copies: 5, available: 5, year: '1924' },
  { id: 5, title: 'Matemáticas para todos', author: 'Adriana Paenza', isbn: '978-9588901121', dewey: '510', copies: 3, available: 2, year: '2020' },
]

const usersSeed = [
  { id: 1, name: 'Sofía Ramírez', code: 'EST-1042', type: 'Estudiante', grade: '8° B', loans: 2, status: 'Activo' },
  { id: 2, name: 'Mateo González', code: 'EST-0988', type: 'Estudiante', grade: '10° A', loans: 1, status: 'Activo' },
  { id: 3, name: 'Laura Martínez', code: 'DOC-0031', type: 'Docente', grade: 'Ciencias', loans: 3, status: 'Activo' },
  { id: 4, name: 'Samuel Torres', code: 'EST-1120', type: 'Estudiante', grade: '6° C', loans: 0, status: 'Activo' },
]

const loansSeed = [
  { id: 1, user: 'Sofía Ramírez', book: 'El principito', code: 'LB-00182', out: '10 May 2025', due: '24 May 2025', state: 'Vence pronto' },
  { id: 2, user: 'Mateo González', book: 'Cien años de soledad', code: 'LB-00036', out: '03 May 2025', due: '17 May 2025', state: 'Vencido' },
  { id: 3, user: 'Laura Martínez', book: 'Breve historia del tiempo', code: 'LB-00311', out: '12 May 2025', due: '02 Jun 2025', state: 'Activo' },
]

const copiesSeed = [
  { code:'LB-00036', title:'Cien años de soledad', signature:'863.64 GAR c.2', state:'Prestado', location:'Estante A-2' },
  { code:'LB-00182', title:'El principito', signature:'843.91 SAI c.5', state:'Prestado', location:'Estante B-3' },
  { code:'LB-00311', title:'Breve historia del tiempo', signature:'523.1 HAW c.1', state:'Prestado', location:'Estante C-4' },
  { code:'LB-00204', title:'La vorágine', signature:'863.5 RIV c.3', state:'Disponible', location:'Estante D-5' },
  { code:'LB-00418', title:'Matemáticas para todos', signature:'510 PAE c.2', state:'En reparación', location:'Estante E-6' },
  { code:'LB-00105', title:'El principito', signature:'843.91 SAI c.2', state:'Perdido', location:'Estante F-7' },
]

function Badge({ children, tone = 'blue' }: { children: ReactNode; tone?: string }) {
  return <span className={`badge ${tone}`}>{children}</span>
}

function Button({ children, icon, variant = 'primary', onClick, type = 'button', disabled = false }: { children: ReactNode; icon?: IconName; variant?: string; onClick?: () => void; type?: 'button' | 'submit'; disabled?: boolean }) {
  return <button className={`btn ${variant}`} type={type} onClick={onClick} disabled={disabled}>{icon && <Icon name={icon} size={17}/>} {children}</button>
}

function Modal({ title, subtitle, children, onClose, wide = false }: { title: string; subtitle?: string; children: ReactNode; onClose: () => void; wide?: boolean }) {
  return <div className="modal-backdrop" onMouseDown={onClose}>
    <div className={`modal ${wide ? 'wide' : ''}`} onMouseDown={e => e.stopPropagation()}>
      <div className="modal-head"><div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div><button className="icon-btn" onClick={onClose}><Icon name="close"/></button></div>
      {children}
    </div>
  </div>
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="field"><span>{label}</span>{children}</label>
}

function EmptySearch() {
  return <div className="empty"><div className="empty-icon"><Icon name="search" size={26}/></div><strong>No encontramos coincidencias</strong><p>Prueba con otro término de búsqueda.</p></div>
}

export default function App() {
  const [logged, setLogged] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [page, setPage] = useState('Dashboard')
  const [sidebar, setSidebar] = useState(false)
  const [modal, setModal] = useState('')
  const [toast, setToast] = useState('')
  const [query, setQuery] = useState('')
  const [books, setBooks] = useState(booksSeed)
  const [users, setUsers] = useState(usersSeed)
  const [loans, setLoans] = useState(loansSeed)
  const [copies, setCopies] = useState(copiesSeed)
  const [scan, setScan] = useState('')
  const [scanned, setScanned] = useState<string[]>(['LB-00124', 'LB-00036', 'LB-00291'])

  const notify = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 3000)
  }
  const go = (to: string) => { setPage(to); setQuery(''); setSidebar(false) }

  function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    if (!data.get('user') || !data.get('password')) return setLoginError('Ingresa tu usuario y contraseña para continuar.')
    if (data.get('password') !== 'Librarium2025') return setLoginError('Usuario o contraseña incorrectos. Verifica los datos e inténtalo de nuevo.')
    setLoginError('')
    setLogged(true)
    notify(`Acceso correcto como ${data.get('role')}`)
  }

  if (!logged) return <main className="login-page">
    <section className="login-brand">
      <div className="brand-mark large"><Icon name="book" size={32}/></div>
      <div className="login-copy">
        <span className="eyebrow light">Sistema de gestión bibliotecaria</span>
        <h1>El conocimiento que<br/>transforma comunidades.</h1>
        <p>Una plataforma moderna para fortalecer las bibliotecas escolares de Bosa.</p>
      </div>
      <div className="login-pattern" aria-hidden><span/><span/><span/><span/></div>
      <div className="district">Bibliotecas Escolares · Bosa, Bogotá</div>
    </section>
    <section className="login-panel">
      <form className="login-form" onSubmit={login}>
        <div className="mobile-brand"><div className="brand-mark"><Icon name="book"/></div><b>Librarium</b></div>
        <span className="eyebrow">Bienvenido a Librarium</span>
        <h2>Inicia sesión</h2>
        <p className="muted">Ingresa tus credenciales para acceder al sistema.</p>
        {loginError && <div className="alert error"><Icon name="warning" size={18}/>{loginError}</div>}
        <Field label="Usuario o correo institucional">
          <div className="input-icon"><Icon name="user" size={18}/><input name="user" placeholder="bibliotecario@colegio.edu.co" defaultValue="maria.biblioteca"/></div>
        </Field>
        <Field label="Contraseña">
          <div className="input-icon"><Icon name="settings" size={18}/><input name="password" type={showPassword ? 'text' : 'password'} placeholder="Ingresa tu contraseña" defaultValue="Librarium2025"/><button type="button" onClick={() => setShowPassword(!showPassword)}><Icon name={showPassword ? 'eyeOff' : 'eye'} size={19}/></button></div>
        </Field>
        <Field label="Perfil de acceso">
          <select name="role"><option>Bibliotecario</option><option>Administrador</option></select>
        </Field>
        <div className="login-options"><label><input type="checkbox" defaultChecked/> Recordarme</label><button type="button" onClick={() => notify('Enviamos instrucciones al correo registrado')}>¿Olvidaste tu contraseña?</button></div>
        <Button type="submit">Ingresar al sistema <Icon name="arrow" size={17}/></Button>
        <p className="login-help">¿Necesitas ayuda? <button type="button" onClick={() => notify('Mesa de ayuda: soporte@librarium.edu.co')}>Contacta al administrador</button></p>
      </form>
    </section>
  </main>

  return <div className="app-shell">
    <aside className={`sidebar ${sidebar ? 'open' : ''}`}>
      <div className="logo"><div className="brand-mark"><Icon name="book" size={22}/></div><div><b>Librarium</b><span>Gestión bibliotecaria</span></div><button className="mobile-close" onClick={() => setSidebar(false)}><Icon name="close"/></button></div>
      <nav>
        <span className="nav-label">MENÚ PRINCIPAL</span>
        {nav.slice(0, 7).map(([label, icon]) => <button key={label} className={page === label ? 'active' : ''} onClick={() => go(label)}><Icon name={icon}/><span>{label}</span>{label === 'Circulación' && <em>3</em>}</button>)}
        <span className="nav-label second">CONFIGURACIÓN</span>
        <button className={page === 'Administración' ? 'active' : ''} onClick={() => go('Administración')}><Icon name="settings"/><span>Administración</span></button>
      </nav>
      <div className="sidebar-user"><div className="avatar">MF</div><div><b>María Fernanda</b><span>Bibliotecaria</span></div><button title="Cerrar sesión" onClick={() => setLogged(false)}><Icon name="logout" size={18}/></button></div>
    </aside>
    {sidebar && <div className="sidebar-overlay" onClick={() => setSidebar(false)}/>}
    <main className="main">
      <header className="topbar">
        <button className="menu-btn" onClick={() => setSidebar(true)}><Icon name="menu"/></button>
        <div className="global-search"><Icon name="search" size={19}/><input placeholder="Buscar libros, usuarios o códigos..." onKeyDown={e => { if (e.key === 'Enter') { go('Catalogación'); setQuery(e.currentTarget.value) } }}/><kbd>⌘ K</kbd></div>
        <div className="top-actions"><div className="date"><Icon name="calendar" size={17}/><span>Viernes, 16 mayo 2025</span></div><button className="bell" onClick={() => setModal('notifications')}><Icon name="bell"/><i/></button><div className="top-avatar">MF</div></div>
      </header>
      <div className="content">
        {page === 'Dashboard' && <Dashboard go={go} setModal={setModal} books={books} copies={copies} loans={loans}/>}
        {page === 'Catalogación' && <Catalog books={books} setBooks={setBooks} query={query} setQuery={setQuery} setModal={setModal} notify={notify}/>}
        {page === 'Ejemplares' && <Copies copies={copies} query={query} setQuery={setQuery} setModal={setModal}/>}
        {page === 'Usuarios' && <UsersPage users={users} setUsers={setUsers} query={query} setQuery={setQuery} setModal={setModal}/>}
        {page === 'Circulación' && <Circulation loans={loans} setLoans={setLoans} query={query} setQuery={setQuery} setModal={setModal} notify={notify}/>}
        {page === 'Inventario' && <Inventory scan={scan} setScan={setScan} scanned={scanned} setScanned={setScanned} notify={notify} setModal={setModal}/>}
        {page === 'Reportes' && <Reports notify={notify}/>}
        {page === 'Administración' && <Admin notify={notify} setModal={setModal}/>}
      </div>
    </main>
    {toast && <div className="toast"><span><Icon name="check" size={16}/></span>{toast}</div>}
    {modal && <AppModal modal={modal} close={() => setModal('')} notify={notify} books={books} setBooks={setBooks} users={users} setUsers={setUsers} loans={loans} setLoans={setLoans} copies={copies} setCopies={setCopies} clearSearch={() => setQuery('')}/>}
  </div>
}

function PageHead({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return <div className="page-head"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>{action && <div className="page-action">{action}</div>}</div>
}

function Dashboard({ go, setModal, books, copies, loans }: { go: (p: string) => void; setModal: (m: string) => void; books: typeof booksSeed; copies: typeof copiesSeed; loans: typeof loansSeed }) {
  const titleTotal = 1248 + (books.length - booksSeed.length)
  const copyTotal = 3684 + (copies.length - copiesSeed.length)
  const availableTotal = 2947 + (copies.filter(c => c.state === 'Disponible').length - copiesSeed.filter(c => c.state === 'Disponible').length)
  const activeTotal = 184 + (loans.length - loansSeed.length)
  const overdueTotal = 23 + (loans.filter(l => l.state === 'Vencido').length - loansSeed.filter(l => l.state === 'Vencido').length)
  const stats = [
    ['Títulos registrados', titleTotal.toLocaleString('es-CO'), `${books.length} visibles en consulta`, 'book', 'purple'],
    ['Total ejemplares', copyTotal.toLocaleString('es-CO'), '98,2% catalogados', 'copies', 'blue'],
    ['Disponibles', availableTotal.toLocaleString('es-CO'), 'Actualización en tiempo real', 'check', 'green'],
    ['Préstamos activos', activeTotal.toLocaleString('es-CO'), '12 vencen hoy', 'swap', 'orange'],
    ['Préstamos vencidos', overdueTotal.toLocaleString('es-CO'), 'Requieren atención', 'warning', 'red'],
  ] as const
  return <>
    <PageHead eyebrow="RESUMEN GENERAL" title="Buenos días, María" description="Esto es lo que ocurre hoy en la biblioteca." action={<Button icon="plus" onClick={() => setModal('loan')}>Nuevo préstamo</Button>}/>
    <div className="stats-grid">{stats.map(([label, value, sub, icon, tone]) => <div className="stat-card" key={label}><div className={`stat-icon ${tone}`}><Icon name={icon}/></div><span>{label}</span><strong>{value}</strong><small className={tone === 'red' ? 'danger-text' : ''}>{sub}</small></div>)}</div>
    <div className="dashboard-grid">
      <section className="card chart-card">
        <div className="card-head"><div><h3>Actividad de préstamos</h3><p>Últimos 7 días</p></div><select><option>Esta semana</option><option>Este mes</option></select></div>
        <div className="legend"><span><i className="blue-dot"/>Préstamos</span><span><i className="purple-dot"/>Devoluciones</span></div>
        <div className="line-chart">
          <div className="y-labels"><span>60</span><span>45</span><span>30</span><span>15</span><span>0</span></div>
          <svg viewBox="0 0 620 190" preserveAspectRatio="none"><defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3157c8" stopOpacity=".18"/><stop offset="1" stopColor="#3157c8" stopOpacity="0"/></linearGradient></defs><path className="area" d="M0 145 C55 125 70 112 105 120 S175 75 210 88 S278 38 315 63 S380 108 420 82 S485 50 525 72 S590 32 620 42 L620 190 L0 190Z"/><path className="line-one" d="M0 145 C55 125 70 112 105 120 S175 75 210 88 S278 38 315 63 S380 108 420 82 S485 50 525 72 S590 32 620 42"/><path className="line-two" d="M0 158 C50 143 75 153 105 140 S175 110 210 125 S275 93 315 103 S375 132 420 117 S485 89 525 104 S585 75 620 84"/></svg>
          <div className="x-labels"><span>Lun</span><span>Mar</span><span>Mié</span><span>Jue</span><span>Vie</span><span>Sáb</span><span>Dom</span></div>
        </div>
      </section>
      <section className="card quick-card"><div className="card-head"><div><h3>Accesos rápidos</h3><p>Operaciones frecuentes</p></div></div>
        {[['Catalogar material','Catalogación','book'],['Registrar préstamo','Circulación','swap'],['Iniciar inventario','Inventario','scan'],['Consultar reportes','Reportes','chart'],['Registrar usuario','Usuarios','user']].map(([label,to,icon]) => <button key={label} onClick={() => go(to)}><span><Icon name={icon as IconName} size={18}/></span>{label}<Icon name="arrow" size={17}/></button>)}
      </section>
    </div>
    <section className="card">
      <div className="card-head"><div><h3>Préstamos recientes</h3><p>Movimientos registrados hoy</p></div><button className="link" onClick={() => go('Circulación')}>Ver todos <Icon name="arrow" size={15}/></button></div>
      <div className="table-wrap"><table><thead><tr><th>USUARIO</th><th>EJEMPLAR</th><th>FECHA PRÉSTAMO</th><th>VENCIMIENTO</th><th>ESTADO</th></tr></thead><tbody>{loans.slice(0,5).map(l => <tr key={l.id}><td><div className="person-cell"><span>{l.user.split(' ').map(x=>x[0]).slice(0,2)}</span><b>{l.user}</b></div></td><td><b>{l.book}</b><small>{l.code}</small></td><td>{l.out}</td><td>{l.due}</td><td><Badge tone={l.state === 'Vencido' ? 'red' : l.state === 'Activo' ? 'green' : 'orange'}>{l.state}</Badge></td></tr>)}</tbody></table></div>
    </section>
  </>
}

function Toolbar({ query, setQuery, placeholder, action }: { query: string; setQuery: (s: string) => void; placeholder: string; action?: ReactNode }) {
  return <div className="toolbar"><div className="search-box"><Icon name="search" size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder={placeholder}/>{query && <button onClick={() => setQuery('')}><Icon name="close" size={16}/></button>}</div><select><option>Todos los estados</option><option>Disponible</option><option>Prestado</option></select>{action}</div>
}

function Catalog({ books, setBooks, query, setQuery, setModal, notify }: any) {
  const filtered = books.filter((b: any) => `${b.title} ${b.author} ${b.isbn}`.toLowerCase().includes(query.toLowerCase()))
  return <>
    <PageHead eyebrow="GESTIÓN DE COLECCIÓN" title="Catalogación" description={`${books.length} títulos registrados en la colección.`} action={<Button icon="plus" onClick={() => setModal('book')}>Registrar libro</Button>}/>
    <section className="card table-card"><Toolbar query={query} setQuery={setQuery} placeholder="Buscar por título, autor o ISBN..."/>{filtered.length ? <div className="table-wrap"><table><thead><tr><th>TÍTULO / AUTOR</th><th>ISBN</th><th>DEWEY</th><th>AÑO</th><th>EJEMPLARES</th><th>DISPONIBLES</th><th></th></tr></thead><tbody>{filtered.map((b: any) => <tr key={b.id}><td><div className="book-cell"><span><Icon name="book" size={19}/></span><div><b>{b.title}</b><small>{b.author}</small></div></div></td><td className="mono">{b.isbn}</td><td><Badge>{b.dewey}</Badge></td><td>{b.year}</td><td>{b.copies}</td><td><b className={b.available ? 'success-text' : 'danger-text'}>{b.available}</b></td><td><div className="row-actions"><button title="Ver detalles" onClick={() => setModal('bookDetail')}><Icon name="eye" size={17}/></button><button title="Editar" onClick={() => setModal('editBook')}><Icon name="edit" size={17}/></button><button title="Eliminar o dar de baja" onClick={() => { if (b.copies > 0) return notify(`No se puede eliminar: tiene ${b.copies} ejemplares activos asociados`); if (confirm(`¿Confirmas dar de baja “${b.title}”?`)) { setBooks(books.filter((x: any) => x.id !== b.id)); notify('Título dado de baja correctamente') } }}><Icon name="trash" size={17}/></button></div></td></tr>)}</tbody></table></div> : <EmptySearch/>}<div className="pagination"><span>Mostrando {filtered.length} de {books.length} títulos</span><div><button disabled>Anterior</button><button className="active">1</button><button>2</button><button>Siguiente</button></div></div></section>
  </>
}

function Copies({ copies: allCopies, query, setQuery, setModal }: any) {
  const copies = allCopies.filter((x:any) => `${x.code} ${x.title} ${x.signature} ${x.state}`.toLowerCase().includes(query.toLowerCase()))
  return <>
    <PageHead eyebrow="CONTROL DE COLECCIÓN" title="Ejemplares" description="Administra las copias físicas y su disponibilidad." action={<Button icon="plus" onClick={() => setModal('copy')}>Agregar ejemplares</Button>}/>
    <div className="mini-stats"><div><span>3.684</span>Total</div><div><span className="success-text">2.947</span>Disponibles</div><div><span className="purple-text">681</span>Prestados</div><div><span className="orange-text">42</span>En reparación</div><div><span className="danger-text">14</span>Perdidos</div></div>
    <section className="card table-card"><Toolbar query={query} setQuery={setQuery} placeholder="Buscar por código, título o signatura..."/>{copies.length ? <div className="table-wrap"><table><thead><tr><th>CÓDIGO DE BARRAS</th><th>TÍTULO</th><th>SIGNATURA</th><th>ESTADO</th><th>UBICACIÓN</th><th></th></tr></thead><tbody>{copies.map((c:any)=><tr key={c.code}><td><div className="barcode-cell"><Icon name="barcode" size={21}/><b>{c.code}</b></div></td><td><b>{c.title}</b></td><td className="mono">{c.signature}</td><td><Badge tone={c.state==='Disponible'?'green':c.state==='Prestado'?'purple':c.state==='Perdido'?'red':'orange'}>{c.state}</Badge></td><td>{c.location}</td><td><button className="more" onClick={() => setModal('copyDetail')}>•••</button></td></tr>)}</tbody></table></div>:<EmptySearch/>}</section>
  </>
}

function UsersPage({ users, setUsers, query, setQuery, setModal }: any) {
  const filtered = users.filter((u:any)=>`${u.name} ${u.code} ${u.grade}`.toLowerCase().includes(query.toLowerCase()))
  return <>
    <PageHead eyebrow="COMUNIDAD EDUCATIVA" title="Usuarios" description="Gestiona estudiantes, docentes y su historial." action={<Button icon="plus" onClick={() => setModal('user')}>Registrar usuario</Button>}/>
    <section className="card table-card"><Toolbar query={query} setQuery={setQuery} placeholder="Buscar por nombre, documento o código..."/>{filtered.length ? <div className="table-wrap"><table><thead><tr><th>USUARIO</th><th>CÓDIGO</th><th>TIPO</th><th>GRADO / ÁREA</th><th>PRÉSTAMOS</th><th>ESTADO</th><th></th></tr></thead><tbody>{filtered.map((u:any)=><tr key={u.id}><td><div className="person-cell large"><span>{u.name.split(' ').map((x:string)=>x[0]).slice(0,2)}</span><b>{u.name}</b></div></td><td className="mono">{u.code}</td><td>{u.type}</td><td>{u.grade}</td><td><button className="loan-count" onClick={()=>setModal('history')}>{u.loans}</button></td><td><Badge tone="green">{u.status}</Badge></td><td><div className="row-actions"><button onClick={()=>setModal('history')} title="Historial"><Icon name="clock" size={17}/></button><button onClick={()=>setModal('editUser')} title="Editar"><Icon name="edit" size={17}/></button></div></td></tr>)}</tbody></table></div>:<EmptySearch/>}<div className="pagination"><span>{users.length} usuarios registrados</span></div></section>
  </>
}

function Circulation({ loans, setLoans, query, setQuery, setModal, notify }: any) {
  const filtered=loans.filter((l:any)=>`${l.user} ${l.book} ${l.code}`.toLowerCase().includes(query.toLowerCase()))
  return <>
    <PageHead eyebrow="PRÉSTAMOS Y DEVOLUCIONES" title="Circulación" description="Controla el movimiento de ejemplares en tiempo real." action={<div className="button-group"><Button icon="return" variant="secondary" onClick={()=>setModal('return')}>Registrar devolución</Button><Button icon="plus" onClick={()=>setModal('loan')}>Nuevo préstamo</Button></div>}/>
    <div className="circulation-alert"><Icon name="warning"/><div><b>3 préstamos requieren atención</b><span>Hay ejemplares vencidos o próximos a vencer.</span></div><button onClick={()=>setQuery('Mateo')}>Ver vencidos</button></div>
      <section className="card table-card"><div className="tabs"><button className="active">Préstamos activos <span>{loans.length}</span></button><button>Historial</button><button>Reservas</button></div><Toolbar query={query} setQuery={setQuery} placeholder="Buscar usuario, libro o código..."/>{filtered.length?<div className="table-wrap"><table><thead><tr><th>USUARIO</th><th>EJEMPLAR</th><th>PRÉSTAMO</th><th>VENCIMIENTO</th><th>ESTADO</th><th>ACCIONES</th></tr></thead><tbody>{filtered.map((l:any)=><tr key={l.id}><td><b>{l.user}</b></td><td><b>{l.book}</b><small>{l.code}</small></td><td>{l.out}</td><td className={l.state==='Vencido'?'danger-text':''}><b>{l.due}</b></td><td><Badge tone={l.state==='Vencido'?'red':l.state==='Activo'?'green':'orange'}>{l.state}</Badge></td><td><div className="inline-actions"><button onClick={()=>setModal('return')}><Icon name="return" size={15}/> Devolver</button><button onClick={()=>setModal(l.state==='Vencido'?'renewBlocked':'renew')}><Icon name="refresh" size={15}/> Renovar</button></div></td></tr>)}</tbody></table></div>:<EmptySearch/>}</section>
  </>
}

function Inventory({ scan, setScan, scanned, setScanned, notify, setModal }: any) {
  const addScan = () => {
    if (!scan.trim()) return
    if (scanned.includes(scan.toUpperCase())) return notify('Este código ya fue escaneado')
    const code = scan.toUpperCase()
    setScanned([code, ...scanned]); setScan('')
    notify(/^LB-\d{5}$/.test(code) ? 'Ejemplar identificado correctamente' : 'Código no registrado: requiere revisión')
  }
  return <>
    <PageHead eyebrow="VERIFICACIÓN DE COLECCIÓN" title="Inventario" description="Jornada activa: Inventario general · Mayo 2025 · Inicio: 16/05/2025" action={<div className="button-group"><Button variant="secondary" icon="plus" onClick={()=>setModal('inventory')}>Nueva jornada</Button><Button variant="secondary" icon="calendar" onClick={()=>notify('Jornada guardada como borrador')}>Guardar y salir</Button></div>}/>
    <div className="inventory-progress card"><div><div className="progress-title"><b>Progreso de la jornada</b><strong>{Math.round((scanned.length+2477)/3684*100)}%</strong></div><div className="progress"><i style={{width:`${Math.round((scanned.length+2477)/3684*100)}%`}}/></div><p>{(scanned.length+2477).toLocaleString()} de 3.684 ejemplares confrontados</p></div><Button onClick={()=>notify('Inventario finalizado. Reporte generado.')}>Finalizar jornada</Button></div>
    <div className="inventory-layout">
      <section className="scanner card"><div className="scan-visual"><Icon name="scan" size={42}/><span className="scan-line"/></div><h3>Escanear ejemplar</h3><p>Usa el lector o ingresa el código manualmente.</p><div className="scan-input"><Icon name="barcode"/><input autoFocus value={scan} onChange={e=>setScan(e.target.value)} onKeyDown={e=>e.key==='Enter'&&addScan()} placeholder="Ej: LB-00124"/><Button onClick={addScan}>Registrar</Button></div><div className="last-scan"><span><Icon name="check" size={17}/></span><div><small>ÚLTIMO REGISTRO</small><b>{scanned[0]} · Cien años de soledad</b></div><Badge tone="green">Encontrado</Badge></div></section>
      <section className="inventory-results card"><div className="card-head"><div><h3>Resultados de confrontación</h3><p>Actualización en tiempo real</p></div></div>
        <div className="result-row"><span className="result-icon green"><Icon name="check"/></span><div><b>Encontrados</b><small>Coinciden con el catálogo</small></div><strong>{2478 + scanned.filter((x:string)=>/^LB-\d{5}$/.test(x)).length}</strong></div>
        <div className="result-row"><span className="result-icon red"><Icon name="warning"/></span><div><b>Faltantes</b><small>No ubicados en estantería</small></div><strong>18</strong></div>
        <div className="result-row"><span className="result-icon orange"><Icon name="plus"/></span><div><b>No registrados</b><small>Sin coincidencia en catálogo</small></div><strong>{4 + scanned.filter((x:string)=>!/^LB-\d{5}$/.test(x)).length}</strong></div>
        <div className="result-row"><span className="result-icon purple"><Icon name="settings"/></span><div><b>Con novedades</b><small>Requieren revisión</small></div><strong>7</strong></div>
      </section>
    </div>
    <section className="card recent-scans"><div className="card-head"><div><h3>Últimos ejemplares escaneados</h3><p>{scanned.length} registros durante esta jornada</p></div></div>{scanned.slice(0,5).map((x:string,i:number)=>{const found=/^LB-\d{5}$/.test(x);return <div className="scan-row" key={x}><span><Icon name="barcode" size={18}/></span><div><b>{x}</b><small>{found?['Cien años de soledad','La vorágine','El principito','Matemáticas para todos'][i%4]:'Sin coincidencia en el catálogo'}</small></div><Badge tone={found?'green':'orange'}>{found?'Encontrado':'No registrado'}</Badge><time>Hace {i+1} min</time></div>})}</section>
    <section className="card missing-list"><div className="card-head"><div><h3>Ejemplares pendientes y no encontrados</h3><p>Resultado parcial de la confrontación</p></div><Badge tone="red">18 faltantes</Badge></div><div className="table-wrap"><table><thead><tr><th>CÓDIGO</th><th>TÍTULO</th><th>UBICACIÓN ESPERADA</th><th>RESULTADO</th></tr></thead><tbody><tr><td className="mono">LB-00089</td><td><b>Don Quijote de la Mancha</b></td><td>Estante C-2</td><td><Badge tone="red">No encontrado</Badge></td></tr><tr><td className="mono">LB-00276</td><td><b>Atlas de Colombia</b></td><td>Estante R-1</td><td><Badge tone="orange">Pendiente</Badge></td></tr></tbody></table></div></section>
  </>
}

function Reports({ notify }: any) {
  return <>
    <PageHead eyebrow="ANÁLISIS Y ESTADÍSTICAS" title="Reportes" description="Información clave para la toma de decisiones." action={<Button icon="download" onClick={()=>notify('Reporte general exportado en PDF')}>Exportar reporte</Button>}/>
    <div className="report-filters card"><Field label="Periodo"><select><option>Mayo 2025</option><option>Abril 2025</option></select></Field><Field label="Tipo de reporte"><select><option>Resumen general</option><option>Colección</option><option>Circulación</option><option>Inventario</option></select></Field><Button onClick={()=>notify('Reporte actualizado')}>Aplicar filtros</Button></div>
    <div className="report-kpis"><div><span>Préstamos del mes</span><strong>842</strong><small>↑ 12,4% vs. abril</small></div><div><span>Usuarios activos</span><strong>516</strong><small>↑ 8,1% vs. abril</small></div><div><span>Tasa de devolución</span><strong>94,8%</strong><small>↑ 2,3% vs. abril</small></div><div><span>Rotación colección</span><strong>1,8</strong><small>En el rango esperado</small></div></div>
    <div className="report-summary card">
      <div><span>Títulos registrados</span><b>1.248</b></div><div><span>Total ejemplares</span><b>3.684</b></div><div><span>Disponibles</span><b className="success-text">2.947</b></div><div><span>Prestados</span><b className="purple-text">681</b></div><div><span>Préstamos activos</span><b>184</b></div><div><span>Préstamos vencidos</span><b className="danger-text">23</b></div>
    </div>
    <div className="reports-grid">
      <section className="card"><div className="card-head"><div><h3>Préstamos por categoría</h3><p>Distribución según Dewey</p></div></div><div className="bars">{[['Literatura',82,312],['Ciencias',58,221],['Historia',43,164],['Arte',29,110],['Tecnología',21,80]].map(([n,w,v]:any)=><div key={n}><span>{n}</span><div><i style={{width:`${w}%`}}/></div><b>{v}</b></div>)}</div></section>
      <section className="card"><div className="card-head"><div><h3>Estado de la colección</h3><p>3.684 ejemplares</p></div></div><div className="donut-wrap"><div className="donut"><span><b>80%</b><small>Disponibles</small></span></div><div className="donut-legend"><span><i className="d1"/>Disponibles <b>2.947</b></span><span><i className="d2"/>Prestados <b>681</b></span><span><i className="d3"/>Reparación <b>42</b></span><span><i className="d4"/>Perdidos <b>14</b></span></div></div></section>
    </div>
    <section className="card"><div className="card-head"><div><h3>Libros más solicitados</h3><p>Top 5 del mes</p></div><button className="link" onClick={()=>notify('Listado completo preparado')}>Ver reporte completo <Icon name="arrow" size={15}/></button></div><div className="ranking">{booksSeed.map((b,i)=><div key={b.id}><strong>{i+1}</strong><span className="rank-book"><Icon name="book"/><span><b>{b.title}</b><small>{b.author}</small></span></span><span><b>{[46,38,31,27,24][i]}</b><small>préstamos</small></span><div className="tiny-bar"><i style={{width:`${100-i*14}%`}}/></div></div>)}</div></section>
    <section className="card inventory-report"><div className="card-head"><div><h3>Inventarios realizados</h3><p>Resultados de las últimas jornadas</p></div><button className="link" onClick={()=>notify('Reporte de inventario descargado')}>Descargar <Icon name="download" size={15}/></button></div><div className="table-wrap"><table><thead><tr><th>JORNADA</th><th>FECHA</th><th>ENCONTRADOS</th><th>FALTANTES</th><th>RESULTADO</th></tr></thead><tbody><tr><td><b>Inventario general · Mayo 2025</b></td><td>16 May 2025</td><td>2.481</td><td>18</td><td><Badge tone="orange">En progreso · 67%</Badge></td></tr><tr><td><b>Cierre anual 2024</b></td><td>28 Nov 2024</td><td>3.502</td><td>11</td><td><Badge tone="green">Finalizado</Badge></td></tr></tbody></table></div></section>
  </>
}

function Admin({ notify, setModal }: any) {
  const [section, setSection] = useState('accounts')
  const [accounts, setAccounts] = useState([
    {name:'María Fernanda López',email:'maria.biblioteca@colegio.edu.co',role:'Bibliotecario',active:true},
    {name:'Carlos Andrés Vega',email:'carlos.admin@colegio.edu.co',role:'Administrador',active:true},
    {name:'Diana Carolina Ruiz',email:'diana.biblioteca@colegio.edu.co',role:'Bibliotecario',active:false},
  ])
  const sections: [string, string, IconName][] = [
    ['accounts','Cuentas de acceso','users'],
    ['permissions','Perfiles y permisos','settings'],
    ['library','Datos de la biblioteca','book'],
    ['alerts','Notificaciones','bell'],
  ]
  const createAccount = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    setAccounts([{name:String(data.get('name')),email:String(data.get('email')),role:String(data.get('role')),active:true},...accounts])
    setSection('accounts')
    notify('Cuenta creada y añadida al listado')
  }
  return <>
    <PageHead eyebrow="CONFIGURACIÓN DEL SISTEMA" title="Administración" description="Gestiona cuentas, perfiles, permisos y preferencias." action={<Button icon="plus" onClick={()=>setSection('new')}>Nueva cuenta</Button>}/>
    <div className="admin-layout">
      <section className="card admin-menu">{sections.map(([key,label,icon])=><button key={key} className={section===key?'active':''} onClick={()=>setSection(key)}><Icon name={icon}/>{label}<Icon className="admin-arrow" name="arrow" size={14}/></button>)}</section>
      {section==='accounts'&&<section className="card account-list"><div className="card-head"><div><h3>Cuentas de acceso</h3><p>{accounts.length} usuarios con acceso al sistema</p></div><Button icon="plus" variant="secondary" onClick={()=>setSection('new')}>Agregar</Button></div>{accounts.map((a,i)=><div className="account" key={a.email}><div className="avatar">{a.name.split(' ').map(x=>x[0]).slice(0,2)}</div><div><b>{a.name}</b><small>{a.email}</small></div><Badge tone={a.role==='Administrador'?'purple':'blue'}>{a.role}</Badge><label className="switch" title={a.active?'Desactivar cuenta':'Activar cuenta'}><input type="checkbox" checked={a.active} onChange={()=>{if(confirm(`¿Confirmas ${a.active?'desactivar':'activar'} la cuenta de ${a.name}?`)){setAccounts(accounts.map((x,j)=>j===i?{...x,active:!x.active}:x));notify(a.active?'Cuenta desactivada':'Cuenta activada')}}}/><span/></label><button className="more" title="Editar cuenta" onClick={()=>setSection('edit')}><Icon name="edit" size={16}/></button></div>)}</section>}
      {section==='new'&&<section className="card admin-panel"><div className="card-head"><div><button className="back-link" onClick={()=>setSection('accounts')}><Icon name="return" size={15}/> Volver a cuentas</button><h3>Crear cuenta de acceso</h3><p>Asigna un perfil y credenciales temporales.</p></div></div><form onSubmit={createAccount}><div className="form-grid"><Field label="Nombre completo *"><input required name="name" placeholder="Nombres y apellidos"/></Field><Field label="Correo institucional *"><input required type="email" name="email" placeholder="usuario@colegio.edu.co"/></Field><Field label="Perfil *"><select required name="role"><option>Bibliotecario</option><option>Administrador</option></select></Field><Field label="Contraseña temporal *"><input required type="password" defaultValue="Temporal2025"/></Field></div><div className="panel-actions"><Button variant="secondary" onClick={()=>setSection('accounts')}>Cancelar</Button><Button type="submit">Crear cuenta</Button></div></form></section>}
      {section==='edit'&&<section className="card admin-panel"><div className="card-head"><div><button className="back-link" onClick={()=>setSection('accounts')}><Icon name="return" size={15}/> Volver a cuentas</button><h3>Editar cuenta</h3><p>Actualiza los datos básicos y el perfil asignado.</p></div></div><form onSubmit={e=>{e.preventDefault();setSection('accounts');notify('Cambios de la cuenta guardados')}}><div className="form-grid"><Field label="Nombre completo"><input defaultValue="María Fernanda López"/></Field><Field label="Correo institucional"><input type="email" defaultValue="maria.biblioteca@colegio.edu.co"/></Field><Field label="Perfil"><select defaultValue="Bibliotecario"><option>Bibliotecario</option><option>Administrador</option></select></Field><Field label="Estado"><select><option>Activo</option><option>Inactivo</option></select></Field></div><div className="panel-actions"><Button variant="secondary" onClick={()=>setSection('accounts')}>Cancelar</Button><Button type="submit">Guardar cambios</Button></div></form></section>}
      {section==='permissions'&&<section className="card admin-panel"><div className="card-head"><div><h3>Perfiles y permisos</h3><p>Define las acciones disponibles para cada rol.</p></div><Badge tone="purple">2 perfiles</Badge></div><div className="permission-table"><div className="permission-head"><b>MÓDULO</b><b>ADMINISTRADOR</b><b>BIBLIOTECARIO</b></div>{['Dashboard y reportes','Catalogación y ejemplares','Usuarios y circulación','Inventarios','Administración del sistema'].map((label,i)=><div key={label}><span>{label}</span><label className="check-permission"><input type="checkbox" defaultChecked/><Icon name="check" size={14}/></label><label className="check-permission"><input type="checkbox" defaultChecked={i<4}/><Icon name="check" size={14}/></label></div>)}</div><div className="panel-actions"><Button onClick={()=>notify('Permisos actualizados correctamente')}>Guardar permisos</Button></div></section>}
      {section==='library'&&<section className="card admin-panel"><div className="card-head"><div><h3>Datos de la biblioteca</h3><p>Información institucional que aparece en reportes y comprobantes.</p></div></div><form onSubmit={e=>{e.preventDefault();notify('Datos de la biblioteca actualizados')}}><div className="form-grid"><Field label="Nombre de la biblioteca"><input defaultValue="Biblioteca Escolar Librarium"/></Field><Field label="Institución educativa"><input defaultValue="Colegio Distrital de Bosa"/></Field><Field label="Sede"><input defaultValue="Sede Principal"/></Field><Field label="Localidad"><input defaultValue="Bosa, Bogotá D.C."/></Field><Field label="Correo institucional"><input type="email" defaultValue="biblioteca@colegio.edu.co"/></Field><Field label="Teléfono"><input defaultValue="601 555 0184"/></Field></div><Field label="Dirección"><input defaultValue="Carrera 87 # 58-20 Sur"/></Field><div className="panel-actions"><Button type="submit">Guardar información</Button></div></form></section>}
      {section==='alerts'&&<section className="card admin-panel"><div className="card-head"><div><h3>Preferencias de notificación</h3><p>Selecciona qué alertas recibe el equipo bibliotecario.</p></div></div><div className="setting-list">{[['Préstamos próximos a vencer','Notificar 24 horas antes de la fecha límite',true],['Préstamos vencidos','Enviar una alerta diaria mientras continúe vencido',true],['Inventarios pendientes','Recordar jornadas guardadas sin finalizar',true],['Nuevas cuentas de acceso','Avisar cuando un administrador cree una cuenta',false],['Resumen semanal','Enviar estadísticas cada lunes',false]].map(([title,desc,checked])=><div key={String(title)}><span className="setting-icon"><Icon name="bell" size={17}/></span><div><b>{title}</b><small>{desc}</small></div><label className="switch"><input type="checkbox" defaultChecked={Boolean(checked)}/><span/></label></div>)}</div><div className="panel-actions"><Button onClick={()=>notify('Preferencias de notificación guardadas')}>Guardar preferencias</Button></div></section>}
    </div>
  </>
}

function AppModal({ modal, close, notify, books, setBooks, users, setUsers, loans, setLoans, copies, setCopies, clearSearch }: any) {
  const done=(message:string)=>{close();notify(message)}
  if(modal==='notifications') return <Modal title="Notificaciones" subtitle="Tienes 3 novedades pendientes" onClose={close}><div className="notification-list"><div><span className="notif red"><Icon name="warning"/></span><p><b>Préstamo vencido</b>Mateo González tiene un ejemplar vencido.</p><small>Hace 20 min</small></div><div><span className="notif orange"><Icon name="clock"/></span><p><b>12 préstamos vencen hoy</b>Revisa los usuarios y envía recordatorios.</p><small>Hace 1 h</small></div><div><span className="notif purple"><Icon name="scan"/></span><p><b>Inventario en progreso</b>La jornada está completada en un 67%.</p><small>Hace 2 h</small></div></div><div className="modal-footer"><Button variant="secondary" onClick={()=>done('Notificaciones marcadas como leídas')}>Marcar como leídas</Button></div></Modal>
  if(modal==='book'||modal==='editBook') return <Modal title={modal==='book'?'Registrar nuevo material':'Editar material'} subtitle="Los campos marcados con * son obligatorios." onClose={close} wide><form onSubmit={e=>{e.preventDefault();const d=new FormData(e.currentTarget);if(modal==='book'){setBooks([{id:Date.now(),title:String(d.get('title')),author:String(d.get('author')),isbn:String(d.get('isbn')),dewey:String(d.get('dewey')),copies:0,available:0,year:String(d.get('year'))},...books]);clearSearch()}done(modal==='book'?'Material registrado y añadido al inicio del listado':'Cambios guardados correctamente')}}><div className="form-grid"><Field label="Título *"><input required name="title" defaultValue={modal==='editBook'?'Cien años de soledad':''} placeholder="Nombre completo de la obra"/></Field><Field label="Autor *"><input required name="author" defaultValue={modal==='editBook'?'Gabriel García Márquez':''} placeholder="Nombre del autor"/></Field><Field label="Editorial *"><input required name="publisher" defaultValue={modal==='editBook'?'Editorial Sudamericana':''} placeholder="Editorial"/></Field><Field label="Año de publicación *"><input required name="year" type="number" min="1000" max="2025" defaultValue={modal==='editBook'?'1967':''} placeholder="AAAA"/></Field><Field label="ISBN *"><input required name="isbn" defaultValue={modal==='editBook'?'978-0307474728':''} placeholder="978-0000000000"/></Field><Field label="Clasificación Dewey *"><input required name="dewey" defaultValue={modal==='editBook'?'863.64':''} placeholder="Ej: 863.64"/></Field><Field label="Signatura topográfica *"><input required defaultValue={modal==='editBook'?'GAR c.1':''} placeholder="Ej: GAR c.1"/></Field><Field label="Materias *"><input required defaultValue={modal==='editBook'?'Literatura colombiana; realismo mágico':''} placeholder="Separadas por punto y coma"/></Field></div><p className="form-hint"><Icon name="warning" size={14}/> Si omites un campo obligatorio, el sistema te indicará cuál debes completar.</p><div className="modal-footer"><Button variant="secondary" onClick={close}>Cancelar y volver</Button><Button type="submit">{modal==='book'?'Guardar registro':'Guardar cambios'}</Button></div></form></Modal>
  if(modal==='bookDetail') return <Modal title="Detalle bibliográfico" subtitle="Consulta del título y sus ejemplares asociados" onClose={close} wide><div className="detail-list"><div><span>Título</span><b>Cien años de soledad</b></div><div><span>Autor / Editorial</span><b>Gabriel García Márquez · Editorial Sudamericana</b></div><div><span>ISBN / Dewey</span><b>978-0307474728 · 863.64</b></div><div><span>Signatura / Materias</span><b>GAR c.1 · Literatura colombiana</b></div></div><div className="associated-copies"><h3>Ejemplares asociados <Badge>6 en total</Badge></h3><div><span className="mono">LB-00035</span><span>Estante A-2</span><Badge tone="green">Disponible</Badge></div><div><span className="mono">LB-00036</span><span>En circulación</span><Badge tone="purple">Prestado</Badge></div><div><span className="mono">LB-00037</span><span>Taller</span><Badge tone="orange">En reparación</Badge></div></div><div className="modal-footer"><Button variant="secondary" onClick={close}>Cerrar</Button><Button icon="edit" onClick={()=>done('Abre la opción Editar desde el listado')}>Editar información</Button></div></Modal>
  if(modal==='user'||modal==='editUser'||modal==='account') return <Modal title={modal==='account'?'Crear cuenta de acceso':modal==='user'?'Registrar usuario':'Editar usuario'} subtitle="Los campos marcados con * son obligatorios." onClose={close}><form onSubmit={e=>{e.preventDefault();const d=new FormData(e.currentTarget);if(modal==='user')setUsers([...users,{id:Date.now(),name:`${d.get('name')} ${d.get('surname')}`,code:d.get('code'),type:d.get('type'),grade:d.get('grade'),loans:0,status:'Activo'}]);done(modal==='account'?'Cuenta creada correctamente':modal==='user'?'Usuario registrado correctamente':'Información actualizada')}}><div className="form-grid"><Field label={modal==='account'?'Nombre completo *':'Nombres *'}><input name="name" required placeholder={modal==='account'?'Nombres y apellidos':'Nombres'}/></Field>{modal!=='account'&&<Field label="Apellidos *"><input name="surname" required placeholder="Apellidos"/></Field>}<Field label={modal==='account'?'Correo institucional *':'Documento de identificación *'}><input name="code" required placeholder={modal==='account'?'usuario@colegio.edu.co':'Ej: 1023456789'}/></Field>{modal==='account'?<><Field label="Perfil *"><select required><option>Bibliotecario</option><option>Administrador</option></select></Field><Field label="Contraseña temporal *"><input required type="password" defaultValue="Temporal2025"/></Field></>:<><Field label="Tipo de usuario *"><select required name="type"><option>Estudiante</option><option>Docente</option></select></Field><Field label="Grado / Área"><input name="grade" placeholder="Ej: 8° A"/></Field><Field label="Correo de contacto *"><input required type="email" placeholder="correo@colegio.edu.co"/></Field><Field label="Teléfono de contacto *"><input required placeholder="300 000 0000"/></Field></>}</div><div className="modal-footer"><Button variant="secondary" onClick={close}>Cancelar</Button><Button type="submit">{modal==='account'?'Crear cuenta':'Guardar usuario'}</Button></div></form></Modal>
  if(modal==='loan') return <Modal title="Registrar nuevo préstamo" subtitle="Solo se pueden prestar ejemplares disponibles." onClose={close}><form onSubmit={e=>{e.preventDefault();setLoans([{id:Date.now(),user:'Samuel Torres',book:'La vorágine',code:'LB-00204',out:'16 May 2025',due:'30 May 2025',state:'Activo'},...loans]);setCopies(copies.map((x:any)=>x.code==='LB-00204'?{...x,state:'Prestado'}:x));clearSearch();done('Préstamo confirmado: Samuel Torres · La vorágine · devolución 30/05/2025')}}><Field label="Buscar usuario registrado *"><div className="input-icon"><Icon name="search" size={18}/><input required defaultValue="Samuel Torres · EST-1120" placeholder="Nombre, documento o código"/></div></Field><div className="selected-user"><div className="avatar">ST</div><div><b>Samuel Torres</b><small>Estudiante · 6° C · Sin sanciones</small></div><Badge tone="green">Habilitado</Badge></div><Field label="Seleccionar ejemplar *"><select required defaultValue="LB-00204"><option value="LB-00204">LB-00204 · La vorágine · Disponible</option><option disabled>LB-00182 · El principito · Prestado</option><option disabled>LB-00105 · El principito · Perdido</option><option disabled>LB-00418 · Matemáticas para todos · En reparación</option></select></Field><div className="selected-book"><Icon name="book"/><div><b>La vorágine · LB-00204</b><small>José Eustasio Rivera · Estante D-4</small></div><Badge tone="green">Disponible</Badge></div><div className="form-grid"><Field label="Fecha del préstamo"><input type="date" readOnly defaultValue="2025-05-16"/></Field><Field label="Fecha prevista de devolución"><input type="date" required defaultValue="2025-05-30"/></Field></div><div className="operation-summary"><b>Resumen de la operación</b><span>Samuel Torres recibirá “La vorágine”. El ejemplar cambiará a estado <strong>Prestado</strong> hasta el 30 de mayo.</span></div><div className="modal-footer"><Button variant="secondary" onClick={close}>Cancelar</Button><Button type="submit">Confirmar préstamo</Button></div></form></Modal>
  if(modal==='return') return <Modal title="Registrar devolución" subtitle="Busca por código de barras o datos del usuario." onClose={close}><form onSubmit={e=>{e.preventDefault();setLoans(loans.filter((x:any)=>x.code!=='LB-00036'));setCopies(copies.map((x:any)=>x.code==='LB-00036'?{...x,state:'Disponible'}:x));done('Devolución registrada. LB-00036 ahora está disponible.')}}><div className="return-box"><Icon name="scan" size={40}/><Field label="Código, documento o nombre del usuario *"><input required autoFocus defaultValue="LB-00036" placeholder="Ej: LB-00036 o Mateo González"/></Field></div><div className="return-result detailed"><div><b>Cien años de soledad</b><span>Ejemplar LB-00036 · Mateo González</span><small>Fecha prevista: 17 May 2025</small></div><Badge tone="red">Vencido 1 día</Badge></div><Field label="Estado al recibir"><select><option>Buen estado — quedará disponible</option><option>Requiere reparación — no disponible</option><option>Con observaciones — revisión pendiente</option></select></Field><div className="modal-footer"><Button variant="secondary" onClick={close}>Cancelar</Button><Button type="submit">Confirmar recepción</Button></div></form></Modal>
  if(modal==='renew'||modal==='renewBlocked') return <Modal title="Renovación de préstamo" subtitle="Revisa las condiciones antes de confirmar." onClose={close}><div className="renewal-card"><Icon name="book"/><div><b>{modal==='renew'?'Breve historia del tiempo':'Cien años de soledad'}</b><span>{modal==='renew'?'Laura Martínez · LB-00311':'Mateo González · LB-00036'}</span></div><Badge tone={modal==='renew'?'green':'red'}>{modal==='renew'?'Cumple condiciones':'No renovable'}</Badge></div><div className="date-change"><div><span>Fecha actual</span><b>{modal==='renew'?'02 Jun 2025':'17 May 2025'}</b></div><Icon name="arrow"/><div><span>Nueva fecha propuesta</span><b>{modal==='renew'?'16 Jun 2025':'—'}</b></div></div>{modal==='renewBlocked'?<div className="alert error"><Icon name="warning" size={18}/>No se puede renovar porque el préstamo está vencido. Registra primero la devolución.</div>:<div className="alert success"><Icon name="check" size={18}/>Sin reservas pendientes y dentro del límite de renovaciones.</div>}<div className="modal-footer"><Button variant="secondary" onClick={close}>Cancelar</Button><Button disabled={modal==='renewBlocked'} onClick={()=>{setLoans(loans.map((x:any)=>x.code==='LB-00311'?{...x,due:'16 Jun 2025'}:x));done('Renovación realizada. Nueva fecha: 16 de junio de 2025')}}>Confirmar renovación</Button></div></Modal>
  if(modal==='copy') return <Modal title="Agregar ejemplares" subtitle="Asocia una o varias copias con códigos únicos." onClose={close}><form onSubmit={e=>{e.preventDefault();setCopies([...copies,...['LB-00420','LB-00421','LB-00422'].map((code,i)=>({code,title:'Cien años de soledad',signature:`863.64 GAR c.${7+i}`,state:'Disponible',location:'Estante A-4'}))]);done('Se agregaron 3 ejemplares únicos: LB-00420 a LB-00422')}}><Field label="Título bibliográfico *"><select required><option>Cien años de soledad · 6 ejemplares actuales</option><option>El principito · 8 ejemplares actuales</option><option>La vorágine · 5 ejemplares actuales</option></select></Field><div className="form-grid"><Field label="Cantidad de copias *"><input required type="number" min="1" defaultValue="3"/></Field><Field label="Código inicial único *"><input required pattern="LB-[0-9]{5}" defaultValue="LB-00420"/></Field><Field label="Ubicación física *"><input required defaultValue="Estante A-4" placeholder="Ej: Estante A-4"/></Field><Field label="Estado inicial *"><select required><option>Disponible</option><option>Prestado</option><option>Perdido</option><option>En reparación</option></select></Field></div><div className="code-preview"><Icon name="barcode"/><div><b>Códigos que se generarán</b><span>LB-00420 · LB-00421 · LB-00422</span></div></div><div className="modal-footer"><Button variant="secondary" onClick={close}>Cancelar</Button><Button type="submit">Agregar ejemplares</Button></div></form></Modal>
  if(modal==='inventory') return <Modal title="Crear jornada de inventario" subtitle="Define el alcance y periodo de la nueva jornada." onClose={close}><form onSubmit={e=>{e.preventDefault();done('Jornada creada e iniciada correctamente')}}><Field label="Nombre del inventario *"><input required defaultValue="Inventario general · Segundo semestre 2025"/></Field><div className="form-grid"><Field label="Fecha de inicio *"><input required type="date" defaultValue="2025-05-16"/></Field><Field label="Periodo"><select><option>Segundo semestre 2025</option><option>Primer semestre 2025</option><option>Cierre anual 2025</option></select></Field></div><Field label="Alcance"><select><option>Toda la colección · 3.684 ejemplares</option><option>Literatura</option><option>Ciencias</option><option>Referencia</option></select></Field><div className="operation-summary"><b>Al iniciar la jornada</b><span>Se habilitará la lectura de códigos y el avance comenzará en 0 de 3.684 ejemplares.</span></div><div className="modal-footer"><Button variant="secondary" onClick={close}>Cancelar</Button><Button type="submit">Crear e iniciar jornada</Button></div></form></Modal>
  if(modal==='history') return <Modal title="Historial de préstamos" subtitle="Sofía Ramírez · EST-1042" onClose={close} wide><div className="table-wrap"><table><thead><tr><th>TÍTULO</th><th>PRÉSTAMO</th><th>DEVOLUCIÓN</th><th>ESTADO</th></tr></thead><tbody><tr><td><b>El principito</b></td><td>10 May 2025</td><td>24 May 2025</td><td><Badge tone="orange">Activo</Badge></td></tr><tr><td><b>La vorágine</b></td><td>02 Mar 2025</td><td>14 Mar 2025</td><td><Badge tone="green">Devuelto</Badge></td></tr><tr><td><b>Matemáticas para todos</b></td><td>12 Feb 2025</td><td>25 Feb 2025</td><td><Badge tone="green">Devuelto</Badge></td></tr></tbody></table></div><div className="modal-footer"><Button onClick={close}>Cerrar</Button></div></Modal>
  if(modal==='copyDetail') return <Modal title="Detalle del ejemplar" subtitle="Código LB-00182" onClose={close}><div className="detail-list"><div><span>Título</span><b>El principito</b></div><div><span>Signatura</span><b>843.91 SAI c.5</b></div><div><span>Estado</span><Badge tone="purple">Prestado</Badge></div><div><span>Ubicación</span><b>Estante B-3</b></div><div><span>Adquisición</span><b>15 febrero 2023</b></div></div><div className="modal-footer"><Button variant="secondary" onClick={close}>Cerrar</Button><Button onClick={()=>done('Estado del ejemplar actualizado')}>Editar estado</Button></div></Modal>
  return null
}
