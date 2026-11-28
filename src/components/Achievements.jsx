import {Trophy, Medal, Award, Gift} from 'lucide-react'
import {achievements} from '../data'
import {Reveal, Heading, Wave} from './ui'
const icons = {Trophy, Medal, Award, Gift}
export default function Achievements() {
  return (
    <section id="achievements" className="bg-navy">
      <Wave/>
      <div className="sec !py-8 md:!py-12">
        <Heading light title="Milestones & Achievements." sub="Every challenge is an opportunity to learn, build, and grow."/>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a, n) => {
            const I = icons[a.i]
            return (
              <Reveal key={a.e} delay={n * .08} className="group rounded-2xl border border-cream/20 bg-navy-dark/60 p-5 text-cream transition duration-300 hover:-translate-y-1 hover:border-cream/40">
                <I size={26} className="transition-transform duration-300 group-hover:rotate-6"/>
                <h3 className="mt-3 !text-cream text-lg">{a.t}</h3>
                <p className="text-sm font-medium text-cream/90">{a.e}</p>
                {a.d && <p className="mt-2 text-sm text-cream/70">{a.d}</p>}
              </Reveal>
            )
          })}
        </div>
      </div>
      <Wave flip/>
    </section>
  )
}
