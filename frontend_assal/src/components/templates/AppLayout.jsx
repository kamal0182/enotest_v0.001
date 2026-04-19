import { AppHeader, Sidebar } from '../index.js'

/**
 * AppLayout — structure principale de l'application (header + sidebar + main)
 * Props:
 *   user       : { first, last, role }
 *   onLogout   : fn
 *   view       : string (vue active du sidebar)
 *   onNavigate : fn(view)
 *   children   : contenu de la zone principale
 */
export default function AppLayout({ user, onLogout, view, onNavigate, children }) {
  return (
    <div style={{ fontFamily: "'Segoe UI',Tahoma,Geneva,Verdana,sans-serif", background: '#F5F7FA', minHeight: '100vh' }}>
      <AppHeader user={user} onLogout={onLogout} />
      <div className="app-layout">
        <Sidebar user={user} view={view} onNavigate={onNavigate} />
        <main className="app-main">
          {children}
        </main>
      </div>
    </div>
  )
}
