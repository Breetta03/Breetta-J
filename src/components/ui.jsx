import {motion, useReducedMotion} from 'framer-motion'
export function Reveal({children, delay = 0, className = ''}) {
  const r = useReducedMotion()
  return (
    <motion.div className={className} initial={r ? false : {opacity:0, y:22}} whileInView={{opacity:1, y:0}}
      viewport={{once:true, margin:'-60px'}} transition={{duration:.55, delay}}>{children}</motion.div>
  )
}
export function Heading({title, sub, light}) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className={`text-3xl md:text-4xl ${light ? '!text-cream' : ''}`}>{title}</h2>
      {sub && <p className={`mt-2 font-serif italic ${light ? 'text-cream/80' : 'text-muted'}`}>{sub}</p>}
    </div>
  )
}
// Navy band with a flowing edge, used between hero and about
export const Band = () => (
  <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-12 w-full md:h-20" aria-hidden="true">
    <path fill="#263D5B" d="M0 30C240 70 480 0 720 28S1200 60 1440 20V44C1200 84 960 40 720 52S240 20 0 54Z"/>
  </svg>
)
// Filled wave: place at top of a navy section (fill cream) or flipped at its bottom
export const Wave = ({flip}) => (
  <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className={`block h-10 w-full md:h-16 ${flip ? 'rotate-180' : ''}`} aria-hidden="true">
    <path fill="#F5F3EF" d="M0 0H1440V45C1200 85 960 10 720 40S240 75 0 35Z"/>
  </svg>
)
