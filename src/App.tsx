import { Cpu, Gauge, Network, Workflow, type LucideIcon } from 'lucide-react'

type Track = { icon: LucideIcon; code: string; title: string; text: string }

const tracks: Track[] = [
  { icon: Cpu, code: 'PLC-101', title: 'PLC Programming', text: 'Ladder logic, function blocks and structured text from first rung to production code.' },
  { icon: Gauge, code: 'HMI-201', title: 'HMI & SCADA', text: 'Design operator screens, alarms and trends that people on the floor actually trust.' },
  { icon: Network, code: 'NET-301', title: 'Industrial Networks', text: 'Profinet, EtherNet/IP, Modbus and OPC UA — how machines talk to each other.' },
  { icon: Workflow, code: 'CTL-401', title: 'Process Control', text: 'PID tuning, sequencing and safety interlocks for real-world processes.' },
]

export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="font-mono text-sm font-bold tracking-[0.3em]">
          AUTOMATION<span className="text-brand">HUB</span>
        </span>
        <span className="font-mono text-xs text-white/50">SYS.STATUS: ONLINE</span>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        <section className="py-24">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand">Industrial Automation Learning Platform</p>
          <h1 className="mt-6 max-w-3xl text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
            Learn to control the machines that run the world.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/60">
            Hands-on tracks in PLCs, HMIs, industrial networking and process control — built for technicians and engineers.
          </p>
          <a
            href="#tracks"
            className="mt-10 inline-block bg-brand px-6 py-3 font-mono text-sm font-semibold text-ink transition hover:bg-white"
          >
            EXPLORE TRACKS →
          </a>
        </section>

        <section id="tracks" className="grid gap-px border border-white/10 bg-white/10 pb-0 sm:grid-cols-2">
          {tracks.map(({ icon: Icon, code, title, text }) => (
            <article key={code} className="bg-ink p-8">
              <div className="flex items-center justify-between">
                <Icon className="h-6 w-6 text-brand" />
                <span className="font-mono text-xs text-white/40">{code}</span>
              </div>
              <h2 className="mt-6 text-xl font-bold">{title}</h2>
              <p className="mt-2 text-white/60">{text}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-6 py-12 font-mono text-xs text-white/40">
        © {new Date().getFullYear()} AUTOMATION HUB
      </footer>
    </div>
  )
}
