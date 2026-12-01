import {useEffect, useState} from 'react'
import {AnimatePresence, motion} from 'framer-motion'
import {Menu, X, FileText} from 'lucide-react'
import {nav} from '../data'
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), {rootMargin:'-45% 0px -50% 0px'})
    nav.forEach(([id]) => { const el = document.getElementById(id); el && o.observe(el) })
    return () => o.disconnect()
  }, [])
  const link = id => `relative py-1 text-sm transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-navy after:transition-all after:duration-300 hover:text-navy hover:after:w-full ${active === id ? 'text-navy after:w-full' : 'text-muted after:w-0'}`
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-cream/85 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Primary">
        <a href="#home" className="font-serif text-xl font-semibold tracking-wide text-navy-dark">Breetta J</a>
        <ul className="hidden items-center gap-7 lg:flex">
          {nav.map(([id, l]) => <li key={id}><a href={`#${id}`} className={link(id)} aria-current={active === id ? 'page' : undefined}>{l}</a></li>)}
          <li><a href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noopener noreferrer" className="btn-primary !py-2"><FileText size={15}/>Resume</a></li>
        </ul>
        <button className="rounded-md p-2 text-navy lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X/> : <Menu/>}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{height:0, opacity:0}} animate={{height:'auto', opacity:1}} exit={{height:0, opacity:0}} transition={{duration:.25}}
            className="overflow-hidden border-t border-line bg-cream px-5 lg:hidden">
            {nav.map(([id, l]) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className={`block py-3 text-base ${active === id ? 'font-medium text-navy' : 'text-muted'}`}>{l}</a></li>)}
            <li className="py-3"><a href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="btn-primary w-full"><FileText size={15}/>Resume</a></li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
