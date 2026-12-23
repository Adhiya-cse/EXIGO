import { Plus, BarChart3, ListChecks, HelpCircle, FileText, ClipboardPaste, ScanSearch } from 'lucide-react'
import ProjectTable from '../components/ProjectTable'

const stats = [['Total Analyses', 12, BarChart3], ['Requirements Identified', 86, ListChecks], ['Pending Clarifications', 14, HelpCircle], ['Project Briefs Created', 8, FileText]]
const steps = [['Paste a client request', 'Add the message exactly as the client sent it.', ClipboardPaste], ['Analyze requirements', 'Separate what is confirmed from what is not. AI connection coming next.', ScanSearch], ['Generate a project brief', 'Agree on scope before you commit.', FileText]]

export default function Dashboard({ projects }) {
  return (<>
    <section className="hero card">
      <div>
        <h2>Turn unclear requests into clear project plans.</h2>
        <p>EXIGO helps freelancers and small teams spot confirmed requirements, unclear statements, missing decisions and unverified assumptions.</p>
        <a className="btn" href="#new"><Plus size={17} />Analyze New Request</a>
      </div>
      <figure>
        <blockquote>“We need a booking site, <mark className="confirmed">customers pay online</mark>. Make it <mark className="unclear">look modern</mark>, live <mark className="unclear">soon</mark>. <mark className="assumed">Probably an admin panel</mark>.”</blockquote>
        <figcaption><span className="confirmed">Confirmed</span><span className="unclear">Unclear</span><span className="assumed">Assumption</span><small>Illustrative example</small></figcaption>
      </figure>
    </section>
    <h3>Overview <small className="tag">Demo data</small></h3>
    <div className="grid four">{stats.map(([label, value, Icon]) => <div className="card stat" key={label}><Icon size={20} /><strong>{value}</strong><span>{label}</span></div>)}</div>
    <h3>Recent projects <a href="#projects">View all</a></h3>
    <ProjectTable projects={projects.slice(0, 3)} />
    <h3>Quick start</h3>
    <ol className="grid three">{steps.map(([title, text, Icon], i) => <li className="card" key={title}><Icon size={20} /><b>{i + 1}. {title}</b><p>{text}</p></li>)}</ol>
  </>)
}
