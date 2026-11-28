import {Code2, Layout, Server, Database, Sparkles, Bug, Wrench, Cpu} from 'lucide-react'
import {skills} from '../data'
import {Reveal, Heading} from './ui'
const icons = {Code2, Layout, Server, Database, Sparkles, Bug, Wrench, Cpu}
export default function Skills() {
  return (
    <section id="skills" className="sec">
      <Heading title="My Technical Toolkit." sub="Technologies and tools I use to explore ideas and build practical solutions."/>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((c, n) => {
          const I = icons[c.i]
          return (
            <Reveal key={c.t} delay={(n % 4) * .06} className="group card p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md">
              <I size={22} className="text-navy transition-transform duration-300 group-hover:scale-110"/>
              <h3 className="mt-3 text-lg">{c.t}</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">{c.s.map(s => <li key={s} className="tag">{s}</li>)}</ul>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
