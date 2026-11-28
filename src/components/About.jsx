import {MapPin} from 'lucide-react'
import {education} from '../data'
import {Reveal} from './ui'
export default function About() {
  return (
    <section id="about" className="sec grid gap-12 md:grid-cols-2">
      <Reveal>
        <p className="mb-2 text-sm text-muted">About me</p>
        <h2 className="text-3xl md:text-4xl">A Little About Me.</h2>
        <p className="mt-5 leading-relaxed">I am a pre-final-year B.E. Computer Science and Engineering student at Ramco Institute of Technology. I have hands-on experience building web applications using JavaScript, React, Node.js, Express.js, MongoDB, Angular, and PHP. I have also worked with backend-connected applications, databases, APIs, Generative AI integrations, and software testing using Selenium with Java.</p>
        <p className="mt-4 leading-relaxed">I enjoy building practical applications, exploring AI technologies, and improving my development skills through real-world projects.</p>
        <p className="mt-5 flex items-center gap-2 text-sm text-muted"><MapPin size={16} className="text-navy"/>Kovilpatti, Tamil Nadu, India</p>
      </Reveal>
      <Reveal delay={.1}>
        <h3 className="mb-5 text-xl">Education</h3>
        <ol className="relative space-y-7 border-l border-navy/30 pl-6">
          {education.map(e => (
            <li key={e.degree} className="relative">
              <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-navy"/>
              <p className="font-medium text-navy-dark">{e.degree}</p>
              <p className="text-sm text-muted">{e.school}</p>
              <p className="mt-1 text-sm">{e.years} &nbsp;|&nbsp; {e.score}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  )
}
