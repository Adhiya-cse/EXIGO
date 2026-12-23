import { useState } from 'react'
import { LayoutDashboard, FilePlus2, FolderKanban, Bookmark, Settings, Bell, Search, Menu, ScanText } from 'lucide-react'

const nav = [['dashboard', 'Dashboard', LayoutDashboard], ['new', 'New Analysis', FilePlus2], ['projects', 'My Projects', FolderKanban], ['briefs', 'Saved Briefs', Bookmark], ['settings', 'Settings', Settings]]

export default function Layout({ page, title, name, query, onSearch, children }) {
  const [menu, setMenu] = useState(false)
  const [notes, setNotes] = useState(false)
  const initials = name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase() || 'U'
  return (
    <div className="shell">
      <aside className={menu ? 'open' : ''}>
        <a className="logo" href="#dashboard"><ScanText /><span><b>EXIGO</b><small>Clarity Before Commitment</small></span></a>
        <nav>{nav.map(([key, label, Icon]) => (
          <a key={key} href={`#${key}`} className={page === key || (page === 'project' && key === 'projects') ? 'active' : ''} onClick={() => setMenu(false)}><Icon size={18} />{label}</a>
        ))}</nav>
        <a className="user" href="#settings" onClick={() => setMenu(false)}><i>{initials}</i><span><b>{name}</b><small>Demo workspace</small></span></a>
      </aside>
      {menu && <button className="scrim" aria-label="Close menu" onClick={() => setMenu(false)} />}
      <div className="content">
        <header>
          <button className="icon menu" aria-label="Open menu" onClick={() => setMenu(true)}><Menu size={20} /></button>
          <div className="heading"><small>EXIGO / {title}</small><h1>{title}</h1></div>
          <label className="search"><Search size={16} /><input aria-label="Search projects" placeholder="Search projects" value={query} onChange={(e) => onSearch(e.target.value)} /></label>
          <button className="icon" aria-label="Notifications" aria-expanded={notes} onClick={() => setNotes(!notes)}><Bell size={19} /></button>
          {notes && <div className="popover card">No new notifications.</div>}
          <a href="#settings" aria-label="Your profile"><i>{initials}</i></a>
        </header>
        <main>{children}</main>
      </div>
    </div>
  )
}
