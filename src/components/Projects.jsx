import {ExternalLink, Github, FileText, Table2} from 'lucide-react'
import {projects} from '../data'
import {Reveal, Heading} from './ui'
import Preview from './Previews'
export default function Projects() {
  return (
    <section id="projects" className="sec pt-0 md:pt-0">
      <Heading title="Things I’ve Built." sub="Exploring ideas, experimenting with technology, and building solutions that matter."/>
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((p, n) => (
          <Reveal key={p.id} delay={n * .08} className="h-full">
            <article className="group card flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <Preview id={p.id}/>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-2xl">{p.name}</h3>
                <p className="mt-1 text-sm text-muted">{p.sub}</p>
                <p className="mt-1 text-xs text-muted">{p.when}</p>
                <p className="mt-3 text-sm leading-relaxed">{p.desc}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
                {p.note && <p className="mt-3 flex gap-2 rounded-lg border border-navy/20 bg-navy/5 p-3 text-xs leading-relaxed text-navy-dark"><FileText size={14} className="mt-0.5 shrink-0"/><Table2 size={14} className="mt-0.5 shrink-0"/><span>{p.note}</span></p>}
                <ul className="mt-4 flex flex-wrap gap-1.5">{p.tech.map(t => <li key={t} className="tag">{t}</li>)}</ul>
                <div className="mt-auto flex flex-wrap gap-3 pt-5">
                  <a href={p.view} target="_blank" rel="noopener noreferrer" className="btn-primary"><ExternalLink size={15}/>View Project</a>
                  <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn-outline"><Github size={15}/>GitHub</a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
