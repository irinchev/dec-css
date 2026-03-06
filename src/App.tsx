import { useState, useEffect, useRef } from 'react'

type ColorFamilyData = {
  name: string
  role: string
  base: string
  hex: string
  scale: string[]
  darkText?: boolean
}

const families: ColorFamilyData[] = [
  { name: 'Red',     role: 'Halt / Error / Stop',    base: 'bg-pdp-red',     hex: '#A6192E', scale: ['bg-pdp-red-100','bg-pdp-red-200','bg-pdp-red-300','bg-pdp-red-400','bg-pdp-red-500','bg-pdp-red-600','bg-pdp-red-700','bg-pdp-red-800','bg-pdp-red-900'] },
  { name: 'Green',   role: 'Run / Active / Go',       base: 'bg-pdp-green',   hex: '#00A36C', scale: ['bg-pdp-green-100','bg-pdp-green-200','bg-pdp-green-300','bg-pdp-green-400','bg-pdp-green-500','bg-pdp-green-600','bg-pdp-green-700','bg-pdp-green-800','bg-pdp-green-900'] },
  { name: 'Blue',    role: 'Data / Memory / Input',   base: 'bg-pdp-blue',    hex: '#0047AB', scale: ['bg-pdp-blue-100','bg-pdp-blue-200','bg-pdp-blue-300','bg-pdp-blue-400','bg-pdp-blue-500','bg-pdp-blue-600','bg-pdp-blue-700','bg-pdp-blue-800','bg-pdp-blue-900'] },
  { name: 'Yellow',  role: 'Address / Caution',       base: 'bg-pdp-yellow',  hex: '#FFD700', darkText: true, scale: ['bg-pdp-yellow-100','bg-pdp-yellow-200','bg-pdp-yellow-300','bg-pdp-yellow-400','bg-pdp-yellow-500','bg-pdp-yellow-600','bg-pdp-yellow-700','bg-pdp-yellow-800','bg-pdp-yellow-900'] },
  { name: 'Orange',  role: 'Attention / Alternate',   base: 'bg-pdp-orange',  hex: '#FF8C00', scale: ['bg-pdp-orange-100','bg-pdp-orange-200','bg-pdp-orange-300','bg-pdp-orange-400','bg-pdp-orange-500','bg-pdp-orange-600','bg-pdp-orange-700','bg-pdp-orange-800','bg-pdp-orange-900'] },
  { name: 'Beige',   role: 'Panel Surface / Base',    base: 'bg-pdp-beige',   hex: '#D2B48C', darkText: true, scale: ['bg-pdp-beige-100','bg-pdp-beige-200','bg-pdp-beige-300','bg-pdp-beige-400','bg-pdp-beige-500','bg-pdp-beige-600','bg-pdp-beige-700','bg-pdp-beige-800','bg-pdp-beige-900'] },
  { name: 'Magenta', role: 'Accent / Mode',           base: 'bg-pdp-magenta', hex: '#6C1D45', scale: ['bg-pdp-magenta-100','bg-pdp-magenta-200','bg-pdp-magenta-300','bg-pdp-magenta-400','bg-pdp-magenta-500','bg-pdp-magenta-600','bg-pdp-magenta-700','bg-pdp-magenta-800','bg-pdp-magenta-900'] },
  { name: 'Pink',    role: 'Accent / Secondary',      base: 'bg-pdp-pink',    hex: '#B0428B', scale: ['bg-pdp-pink-100','bg-pdp-pink-200','bg-pdp-pink-300','bg-pdp-pink-400','bg-pdp-pink-500','bg-pdp-pink-600','bg-pdp-pink-700','bg-pdp-pink-800','bg-pdp-pink-900'] },
  { name: 'Cyan',    role: 'Status / Refresh',        base: 'bg-pdp-cyan',    hex: '#008B8B', scale: ['bg-pdp-cyan-100','bg-pdp-cyan-200','bg-pdp-cyan-300','bg-pdp-cyan-400','bg-pdp-cyan-500','bg-pdp-cyan-600','bg-pdp-cyan-700','bg-pdp-cyan-800','bg-pdp-cyan-900'] },
  { name: 'Gray',    role: 'Neutral / Disabled',      base: 'bg-pdp-gray',    hex: '#6B6B6B', scale: ['bg-pdp-gray-100','bg-pdp-gray-200','bg-pdp-gray-300','bg-pdp-gray-400','bg-pdp-gray-500','bg-pdp-gray-600','bg-pdp-gray-700','bg-pdp-gray-800','bg-pdp-gray-900'] },
]

const ColorFamily = ({ name, role, base, hex, scale, darkText }: ColorFamilyData) => (
  <div className="flex flex-col gap-2">
    <div className="flex flex-col">
      <span className="text-xs font-bold uppercase tracking-widest text-pdp-beige-800">{name}</span>
      <span className="text-[9px] text-pdp-beige-600 uppercase tracking-wide leading-tight">{role}</span>
    </div>
    <div className={`h-16 rounded-sm border border-black/10 ${base} flex items-end p-1.5`}>
      <span className={`text-[10px] font-mono tracking-wide ${darkText ? 'text-black/50' : 'text-white/50'}`}>{hex}</span>
    </div>
    <div className="flex rounded-sm overflow-hidden border border-black/10">
      {scale.map((s, i) => (
        <div key={i} className={`flex-1 h-4 ${s}`} title={`${name.toLowerCase()}-${(i + 1) * 100}`} />
      ))}
    </div>
    <span className="text-[9px] text-pdp-beige-500 font-mono">--color-pdp-{name.toLowerCase()}</span>
  </div>
)

// DEC "digital" wordmark — each letter in a crimson tile, matching the real DEC corporate logo
const DigitalLogo = ({ className }: { className?: string }) => {
  const letters = ['d', 'i', 'g', 'i', 't', 'a', 'l']
  const w = 48
  const h = 64
  const gap = 4
  const totalWidth = letters.length * w + (letters.length - 1) * gap
  return (
    <svg
      viewBox={`0 0 ${totalWidth} ${h}`}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="digital"
    >
      {letters.map((letter, i) => {
        const x = i * (w + gap)
        return (
          <g key={i}>
            <rect x={x} y={0} width={w} height={h} fill="#A6192E" />
            <text
              x={x + w / 2}
              y={h * 0.76}
              textAnchor="middle"
              fontFamily="'Inter Variable', 'Helvetica Neue', Helvetica, Arial, sans-serif"
              fontSize={h * 0.68}
              fontWeight="700"
              fill="white"
            >{letter}</text>
          </g>
        )
      })}
    </svg>
  )
}

const LED = ({ color, isOn, label }: { color: string; isOn: boolean; label?: string }) => {
  const colorMap: Record<string, string> = {
    red: 'bg-pdp-red shadow-[0_0_8px_#A6192E]',
    green: 'bg-pdp-green shadow-[0_0_8px_#00A36C]',
    yellow: 'bg-pdp-yellow shadow-[0_0_8px_#FFD700]',
    orange: 'bg-pdp-orange shadow-[0_0_8px_#FF8C00]',
  }
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-[9px] uppercase text-pdp-white/50 font-pdp tracking-wide">{label}</span>
      <div className={`w-3.5 h-3.5 rounded-full border border-black/40 transition-all duration-100 ${isOn ? colorMap[color] : 'bg-black/50'}`} />
    </div>
  )
}

const Switch = ({ color, label, isOn, onToggle }: { color: string; label: string; isOn: boolean; onToggle: () => void }) => {
  const colorMap: Record<string, string> = {
    magenta: 'bg-pdp-magenta',
    pink: 'bg-pdp-pink',
    beige: 'bg-pdp-beige text-pdp-black',
    red: 'bg-pdp-red',
    green: 'bg-pdp-green',
    blue: 'bg-pdp-blue',
    yellow: 'bg-pdp-yellow text-pdp-black',
    orange: 'bg-pdp-orange',
    cyan: 'bg-pdp-cyan',
    gray: 'bg-pdp-gray',
  }
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="text-xs uppercase tracking-tighter text-pdp-white/60">{label}</span>
      <button
        onClick={onToggle}
        className={`w-10 h-16 rounded-sm border-2 border-black/40 flex flex-col items-center transition-all ${colorMap[color]} shadow-lg active:scale-95 cursor-pointer`}
      >
        <div className={`w-full h-1/2 border-b border-black/20 ${!isOn ? 'opacity-30' : ''}`} />
        <div className={`w-full h-1/2 ${isOn ? 'opacity-30' : ''}`} />
      </button>
    </div>
  )
}


function App() {
  const [switches, setSwitches] = useState(new Array(20).fill(false))
  const [power, setPower] = useState(false)
  const [booting, setBooting] = useState(false)
  const [page, setPage] = useState<'panel' | 'palette'>('panel')
  const [procBlink, setProcBlink] = useState(false)
  const [busBlink, setBusBlink] = useState(false)
  const bootTimers = useRef<ReturnType<typeof setInterval>[]>([])

  // PROC LED blinks steadily when powered on
  useEffect(() => {
    if (!power) { setProcBlink(false); return }
    const id = setInterval(() => setProcBlink(p => !p), 500)
    return () => clearInterval(id)
  }, [power])

  // BUS LED flickers randomly when powered on
  useEffect(() => {
    if (!power) { setBusBlink(false); return }
    const tick = () => {
      setBusBlink(true)
      setTimeout(() => setBusBlink(false), 60 + Math.random() * 100)
    }
    const schedule = () => setTimeout(() => { tick(); bootTimers.current.push(schedule()) }, 300 + Math.random() * 700)
    const id = schedule()
    bootTimers.current.push(id)
    return () => bootTimers.current.forEach(clearTimeout)
  }, [power])

  const toggleSwitch = (index: number) => {
    if (booting) return
    const next = [...switches]
    next[index] = !next[index]
    setSwitches(next)
  }

  const bootSequence = () => {
    if (booting) return
    setPower(true)
    setBooting(true)
    let i = 0
    const sweepOn = setInterval(() => {
      setSwitches(prev => { const n = [...prev]; n[i] = true; return n })
      if (++i >= 20) {
        clearInterval(sweepOn)
        setTimeout(() => {
          let j = 19
          const sweepOff = setInterval(() => {
            setSwitches(prev => { const n = [...prev]; n[j] = false; return n })
            if (--j < 0) { clearInterval(sweepOff); setBooting(false) }
          }, 35)
        }, 250)
      }
    }, 35)
  }

  const singStep = () => {
    if (!power || booting) return
    const i = Math.floor(Math.random() * 20)
    setSwitches(prev => { const n = [...prev]; n[i] = !n[i]; return n })
  }

  const halt = () => { if (booting) return; setPower(false); setSwitches(new Array(20).fill(false)) }

  // 20 switches → 20-bit value → octal (7 digits, PDP-11 style)
  const octVal = switches.reduce((acc, bit, i) => acc + (bit ? (1 << (19 - i)) : 0), 0)
  const octalStr = octVal.toString(8).padStart(7, '0')

  const colorOrder: { name: string; color: string }[] = [
    { name: 'RED', color: 'red' },
    { name: 'GREEN', color: 'green' },
    { name: 'BLUE', color: 'blue' },
    { name: 'YELLOW', color: 'yellow' },
    { name: 'ORANGE', color: 'orange' },
    { name: 'BEIGE', color: 'beige' },
    { name: 'MAGENTA', color: 'magenta' },
    { name: 'PINK', color: 'pink' },
    { name: 'CYAN', color: 'cyan' },
    { name: 'GRAY', color: 'gray' },
  ]

  const panelBtn = "text-[11px] border border-white/20 px-3 py-1.5 hover:bg-white/10 active:bg-white/20 transition-colors uppercase font-pdp tracking-widest disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"

  return (
    <div className="h-screen overflow-hidden bg-pdp-beige-100 p-6 flex flex-col gap-4 selection:bg-pdp-pink/30">

      {/* Shared header */}
      <div className="flex items-baseline gap-4 shrink-0">
        <button onClick={() => setPage('panel')} className="cursor-pointer">
          <DigitalLogo className="h-10 text-pdp-beige-900" />
        </button>
        <span className="text-sm tracking-[0.4em] text-pdp-beige-600 uppercase">DEC CSS Design System</span>
        <nav className="ml-auto flex gap-6">
          <button
            onClick={() => setPage('panel')}
            className={`text-xs uppercase tracking-widest transition-colors cursor-pointer ${page === 'panel' ? 'text-pdp-beige-900 font-bold' : 'text-pdp-beige-400 hover:text-pdp-beige-700'}`}
          >Panel</button>
          <button
            onClick={() => setPage('palette')}
            className={`text-xs uppercase tracking-widest transition-colors cursor-pointer ${page === 'palette' ? 'text-pdp-beige-900 font-bold' : 'text-pdp-beige-400 hover:text-pdp-beige-700'}`}
          >Palette</button>
        </nav>
      </div>

      {/* Panel page */}
      {page === 'panel' && (
        <div className="bg-pdp-panel border-8 border-pdp-beige-400 shadow-2xl rounded-sm px-10 py-7 flex-1 min-h-0 w-full relative overflow-hidden flex flex-col">
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E')]" />

          <div className="flex justify-between items-center border-b-2 border-pdp-white/20 pb-4 mb-4 shrink-0">
            <div className="flex flex-col gap-0.5">
              <DigitalLogo className="h-12 text-pdp-white" />
              <span className="text-lg tracking-[0.5em] text-pdp-white/80 uppercase font-pdp">pdp-11/70</span>
            </div>
            <div className="flex gap-5 items-end">
              <LED color="green" isOn={power && !booting} label="RUN" />
              <LED color="yellow" isOn={booting} label="BOOT" />
              <LED color="orange" isOn={procBlink && power} label="PROC" />
              <LED color="orange" isOn={busBlink && power} label="BUS" />
              <LED color="red" isOn={switches.some(Boolean) && power && !booting} label="ERROR" />
            </div>
          </div>

          <div className="flex-1 min-h-0 flex items-center">
            <div className="grid grid-cols-10 gap-x-6 gap-y-6 w-full">
              {switches.map((isOn, i) => (
                <Switch
                  key={i}
                  label={`A${String(19 - i).padStart(2, '0')}`}
                  color={colorOrder[i % colorOrder.length].color}
                  isOn={isOn}
                  onToggle={() => toggleSwitch(i)}
                />
              ))}
            </div>
          </div>

          <div className="flex justify-between items-center bg-black/40 p-4 rounded-sm border border-white/5 gap-6 shrink-0 mt-4">
            <button
              onClick={() => power ? halt() : setPower(true)}
              disabled={booting}
              className={`px-5 py-2 rounded-sm font-bold uppercase tracking-widest transition-all font-pdp text-sm shrink-0 disabled:opacity-40 cursor-pointer ${power ? 'bg-pdp-green text-black' : 'bg-pdp-red/80 text-pdp-white'}`}
            >
              {power ? 'ON' : 'OFF'}
            </button>
            <div className="flex gap-2 flex-wrap">
              <button onClick={halt} disabled={booting} className={panelBtn}>HALT</button>
              <button onClick={bootSequence} disabled={booting} className={panelBtn}>BOOT</button>
              <button onClick={singStep} disabled={!power || booting} className={panelBtn}>SING STEP</button>
              <button onClick={() => { if (!booting) setSwitches(new Array(20).fill(false)) }} disabled={booting} className={panelBtn}>LOAD ADRS</button>
              <button onClick={() => { if (!booting) setSwitches(new Array(20).fill(true)) }} disabled={booting} className={panelBtn}>EXAM</button>
              <button onClick={() => { if (!booting) setSwitches(prev => [...prev].map(() => Math.random() > 0.5)) }} disabled={!power || booting} className={panelBtn}>DEP</button>
            </div>
            <div className="shrink-0 flex flex-col items-end gap-1">
              <span className="text-[9px] uppercase tracking-widest text-pdp-white/30 font-pdp">Address Register</span>
              <div className="bg-black/60 border border-white/10 rounded-sm px-4 py-1.5 font-pdp text-2xl tracking-[0.3em] text-pdp-green tabular-nums">
                {power ? octalStr : '-------'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Palette page */}
      {page === 'palette' && (
        <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-8 pr-1">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {families.map((f) => <ColorFamily key={f.name} {...f} />)}
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-widest text-pdp-beige-600 mb-3">Semantic Usage</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {families.map((f) => (
                <div key={f.name} className="flex items-center gap-3 bg-white/40 border border-pdp-beige-200 rounded-sm p-3">
                  <div className={`w-6 h-6 rounded-full shrink-0 border border-black/10 ${f.base}`} />
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wide text-pdp-beige-800">{f.name}</div>
                    <div className="text-[9px] text-pdp-beige-500 leading-tight">{f.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Shared footer */}
      <div className="flex justify-between items-center shrink-0">
        <p className="text-pdp-beige-500 text-xs tracking-widest lowercase">
          dec css · pdp-11 design language · tailwind 4.0
        </p>
        <p className="text-pdp-beige-400 text-xs font-mono">--color-pdp-*</p>
      </div>

    </div>
  )
}

export default App
