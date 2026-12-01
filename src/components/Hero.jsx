import {motion, useReducedMotion} from 'framer-motion'
import {Github, Linkedin, FileText} from 'lucide-react'
import {links} from '../data'
import {Band} from './ui'

function Visual() {
  const r = useReducedMotion()
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[440px]" aria-hidden="true">
      <div className="absolute inset-0 rounded-full border border-navy/15"/>
      <motion.div className="absolute inset-[7%] rounded-full border border-dashed border-navy/30" animate={r ? {} : {rotate:360}} transition={{duration:120, repeat:Infinity, ease:'linear'}}/>
      <div className="absolute right-[2%] top-[4%] h-24 w-24 opacity-30" style={{backgroundImage:'radial-gradient(#263D5B 1.3px,transparent 1.3px)', backgroundSize:'14px 14px'}}/>
      <div className="absolute left-[15%] top-[13%] h-[58%] w-[58%] -rotate-6 overflow-hidden rounded-[2rem] bg-navy shadow-[0_30px_60px_-24px_rgba(31,52,79,.55)]">
        <svg viewBox="0 0 100 100" className="h-full w-full" fill="none" stroke="#F5F3EF" strokeOpacity=".25" strokeWidth=".5">
          <circle cx="50" cy="50" r="12"/><circle cx="50" cy="50" r="24"/><circle cx="50" cy="50" r="36"/><circle cx="50" cy="50" r="48"/>
          <path d="M0 50H100M50 0V100"/>
        </svg>
      </div>
      <motion.div className="absolute bottom-[13%] right-[11%] h-[46%] w-[46%] overflow-hidden rounded-[2rem] border border-navy/20 bg-ivory shadow-xl" animate={r ? {} : {y:[0, -8, 0]}} transition={{duration:9, repeat:Infinity, ease:'easeInOut'}}>
        <svg viewBox="0 0 100 100" className="h-full w-full" fill="none" stroke="#263D5B" strokeOpacity=".35" strokeWidth=".7">
          <circle cx="0" cy="100" r="30"/><circle cx="0" cy="100" r="50"/><circle cx="0" cy="100" r="70"/>
          <path d="M100 0A40 40 0 0 0 60 40V0Z" fill="#263D5B" fillOpacity=".9" stroke="none"/>
        </svg>
      </motion.div>
      <div className="absolute bottom-[24%] left-[9%] h-5 w-5 rounded-full bg-navy-dark"/>
    </div>
  )
}

const item = {hidden:{opacity:0, y:20}, show:{opacity:1, y:0, transition:{duration:.6}}}
export default function Hero() {
  const r = useReducedMotion()
  return (
    <section id="home" className="pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-10 pt-10 lg:grid-cols-[1.05fr_1fr] lg:pt-16">
        <motion.div initial={r ? 'show' : 'hidden'} animate="show" transition={{staggerChildren:.12}}>
          <motion.p variants={item} className="text-sm tracking-[.25em] text-muted">HELLO, I’M</motion.p>
          <motion.h1 variants={item} className="mt-2 text-6xl font-medium leading-none sm:text-7xl">Breetta J</motion.h1>
          <motion.p variants={item} className="mt-4 font-serif text-xl italic text-navy sm:text-2xl">Computer Science &amp; Engineering Student</motion.p>
          <motion.p variants={item} className="mt-5 max-w-xl leading-relaxed">I build modern web applications and AI-powered solutions by combining clean frontend experiences with practical backend development and intelligent integrations.</motion.p>
          <motion.p variants={item} className="mt-3 max-w-xl text-sm leading-relaxed text-muted">Passionate about Full Stack Development, AI, and creating technology that solves real-world problems.</motion.p>
          <motion.div variants={item} className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">Explore My Projects</a>
            <a href="#contact" className="btn-outline">Contact Me</a>
            <a href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noopener noreferrer" className="btn-outline"><FileText size={15}/>Resume</a>
          </motion.div>
          <motion.div variants={item} className="mt-6 flex gap-4 text-navy">
            <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="transition hover:-translate-y-0.5"><Github/></a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="transition hover:-translate-y-0.5"><Linkedin/></a>
          </motion.div>
        </motion.div>
        <Visual/>
      </div>
      <Band/>
    </section>
  )
}
