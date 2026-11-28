import {FileText, Table2, QrCode, Award, Flame, Bot, CheckCircle2, Users, CalendarDays} from 'lucide-react'
const Line = ({w = 'w-full'}) => <span className={`block h-1.5 rounded bg-navy/25 ${w}`}/>
const Shell = ({children}) => <div className="flex h-full flex-col gap-2 rounded-lg border border-line bg-ivory p-3 text-[10px] text-navy">{children}</div>

function Examify() {
  return (
    <Shell>
      <div className="flex flex-wrap gap-1">{['Generate questions','Evaluate answers','Rank students'].map(s => <span key={s} className="rounded-full bg-navy px-2 py-0.5 text-cream">{s}</span>)}</div>
      <div className="grid flex-1 grid-cols-[1fr_auto_auto] items-center gap-2">
        <div className="space-y-1">{[1,2,3,4,5].map(n => <div key={n} className="flex items-center gap-1.5 rounded border border-line bg-cream px-1.5 py-0.5"><FileText size={10}/><span>Student {n} report</span></div>)}</div>
        <span className="text-lg text-navy/50">+</span>
        <div className="rounded border border-navy/40 bg-cream p-2 text-center"><Table2 size={18} className="mx-auto"/><span className="mt-1 block font-medium">1 CSV</span><span className="text-muted">all marks</span></div>
      </div>
    </Shell>
  )
}
function Study() {
  return (
    <Shell>
      <div className="flex items-center justify-between"><span className="font-medium">Today’s study plan</span><span className="flex items-center gap-1 rounded-full bg-navy px-2 py-0.5 text-cream"><Flame size={10}/>Streak</span></div>
      {['Revise topic','Practice questions','Reschedule missed task'].map((t, i) => <div key={t} className="flex items-center gap-2 rounded border border-line bg-cream px-2 py-1"><CheckCircle2 size={12} className={i === 0 ? 'text-navy' : 'text-navy/25'}/><span>{t}</span></div>)}
      <div className="mt-auto flex items-center gap-2 rounded-lg bg-navy/10 px-2 py-1.5"><Bot size={14}/><span>AI validates your answer</span></div>
    </Shell>
  )
}
function Community() {
  return (
    <Shell>
      <div className="flex items-center gap-1.5 font-medium"><CalendarDays size={12}/>Upcoming event</div>
      <div className="space-y-1"><Line w="w-3/4"/><Line w="w-1/2"/></div>
      <div className="flex gap-1">{['Admin','Volunteer'].map(r => <span key={r} className="tag !px-2 !py-0.5 !text-[10px]">{r}</span>)}</div>
      <div className="mt-auto grid grid-cols-3 gap-1.5 text-center">
        {[[Users,'Register'],[QrCode,'QR attendance'],[Award,'Certificate']].map(([I, l]) => <div key={l} className="rounded border border-line bg-cream py-1.5"><I size={14} className="mx-auto"/><span className="mt-0.5 block">{l}</span></div>)}
      </div>
    </Shell>
  )
}
export default function Preview({id}) {
  const P = {examify: Examify, studysure: Study, community: Community}[id]
  return <div className="h-48 overflow-hidden bg-gradient-to-br from-navy/10 to-cream p-4"><div className="h-full transition-transform duration-500 group-hover:scale-[1.04]"><P/></div></div>
}
