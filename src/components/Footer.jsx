import {Github, Linkedin, Mail} from 'lucide-react'
import {links, nav} from '../data'
export default function Footer() {
  const ext = {target:'_blank', rel:'noopener noreferrer'}
  return (
    <footer className="bg-navy-dark text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-[1fr_auto_auto] md:items-center">
        <div>
          <p className="font-serif text-2xl">Breetta J</p>
          <p className="mt-1 text-sm text-cream/70">Full stack development and AI projects, built one idea at a time.</p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-cream/80">{nav.map(([id, l]) => <li key={id}><a href={`#${id}`} className="hover:text-white">{l}</a></li>)}</ul>
        <div className="flex gap-4">
          <a href={links.linkedin} {...ext} aria-label="LinkedIn"><Linkedin size={20}/></a>
          <a href={links.github} {...ext} aria-label="GitHub"><Github size={20}/></a>
          <a href={`mailto:${links.email}`} aria-label="Email"><Mail size={20}/></a>
        </div>
      </div>
      <p className="border-t border-cream/15 px-5 py-4 text-center text-xs text-cream/60">© 2026 Breetta J All rights reserved.</p>
    </footer>
  )
}
