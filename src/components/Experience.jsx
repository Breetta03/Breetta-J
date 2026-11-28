import {Briefcase} from 'lucide-react'
import {experience} from '../data'
import {Reveal, Heading} from './ui'
export default function Experience() {
  return (
    <section id="experience" className="sec">
      <Heading title="Where I’ve Grown." sub="Learning through real-world projects, practical experience, and collaboration."/>
      <ol className="relative max-w-3xl space-y-8 border-l border-navy/30 pl-8">
        {experience.map(e => (
          <li key={e.role} className="relative">
            <span className="absolute -left-[45px] top-4 grid h-8 w-8 place-items-center rounded-full bg-navy text-cream"><Briefcase size={14}/></span>
            <Reveal className="card p-5 transition duration-300 hover:shadow-md">
              <h3 className="text-xl">{e.role}</h3>
              <p className="text-sm font-medium text-navy">{e.org}</p>
              <p className="text-xs text-muted">{e.loc} &nbsp;|&nbsp; {e.when}</p>
              <p className="mt-3 text-sm leading-relaxed">{e.desc}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{e.pts.map(p => <li key={p}>{p}</li>)}</ul>
              <ul className="mt-4 flex flex-wrap gap-1.5">{e.tech.map(t => <li key={t} className="tag">{t}</li>)}</ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
