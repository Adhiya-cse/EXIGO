import { Inbox, Eye } from 'lucide-react'
export default function ProjectTable({ projects }) {
  if (!projects.length) return <div className="card empty"><Inbox /><p>No projects found.</p><a className="btn" href="#new">Analyze New Request</a></div>
  return (
    <div className="card list">{projects.map((p) => (
      <div className="row" key={p.id}>
        <span><b>{p.name}</b><small>{p.date}</small></span>
        <em className={p.status === 'Brief ready' ? 'done' : ''}>{p.status}</em>
        <a className="btn ghost" href={`#project/${p.id}`}><Eye size={15} />View</a>
      </div>
    ))}</div>
  )
}
