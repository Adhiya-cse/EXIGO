import { useEffect, useState } from 'react'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import NewAnalysis from './pages/NewAnalysis'
import { Projects, Project, Briefs } from './pages/Projects'
import Settings from './pages/Settings'
import { projects as samples } from './data'
import useStored from './useStored'

const titles = { dashboard: 'Dashboard', new: 'New Analysis', projects: 'My Projects', project: 'Project details', briefs: 'Saved Briefs', settings: 'Settings' }
const read = () => window.location.hash.slice(1).split('/')

export default function App() {
  const [[page, id], setRoute] = useState(read)
  const [query, setQuery] = useState('')
  const [drafts, setDrafts] = useStored('exigo-drafts', [])
  const [name, setName] = useStored('exigo-name', 'Demo User')
  useEffect(() => {
    const onChange = () => { setRoute(read()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  const current = titles[page] ? page : 'dashboard'
  const all = [...drafts, ...samples]
  const search = (value) => { setQuery(value); if (value) window.location.hash = 'projects' }
  const views = {
    dashboard: <Dashboard projects={all} />,
    new: <NewAnalysis onSave={(d) => setDrafts([d, ...drafts])} />,
    projects: <Projects projects={all} query={query} clear={() => setQuery('')} />,
    project: <Project project={all.find((p) => p.id === id)} />,
    briefs: <Briefs projects={all} />,
    settings: <Settings name={name} setName={setName} clearDrafts={() => setDrafts([])} count={drafts.length} />,
  }
  return <Layout page={current} title={titles[current]} name={name} query={query} onSearch={search}>{views[current]}</Layout>
}
