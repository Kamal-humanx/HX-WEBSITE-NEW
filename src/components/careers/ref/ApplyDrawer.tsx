"use client";

import { Fragment, useEffect, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { Arrow } from './Arrow'

/* Bring your X to HumanX: the application, in a drawer that slides over the gene rather than leaving it.
   It reads as the last splice, not a form (layout after the approved mockup): the specimen the visitor
   just made heads it, a 3D strand of DNA turns along the drawer's foot, and the questions come one at
   a time, set large; the practical bits are one sentence to complete.
   Questions follow "Questions _ Website form" (the brief's doc). Submitting is not wired to a backend
   yet: it shows the received state and sends nothing. */

export type Specimen = { id: string; adj: string; noun: string; phenotype: string; years: string; yearName: string }

type Field = { name: string; label: string; type?: 'text' | 'email' | 'tel' | 'url' | 'number' | 'area'; required?: boolean; auto?: string; size?: number }
type Locus = { tag: string; ask: string; sub?: string; optional?: boolean; fields: Field[] }

const LOCI: Locus[] = [
  {
    tag: 'The Magic',
    ask: 'Show us the magic.',
    sub: 'Share a recent product, prototype or experiment you’ve built, and tell us more about it.',
    fields: [
      { name: 'work_link', label: 'Where we can see it', type: 'url', required: true },
      { name: 'work_story', label: 'The story behind it', type: 'area', required: true },
    ],
  },
  {
    tag: 'More Time',
    ask: 'What would you improve in it if you had more time?',
    optional: true /* the one step that can be left blank; every other step has a required answer */,
    fields: [{ name: 'work_improve', label: 'Your answer', type: 'area' }],
  },
  {
    tag: 'Your Unlock',
    ask: 'What’s a resource or skill that’s made a real difference in your workflow lately?',
    sub: 'Share the link, if there is one, and tell us what made it useful.',
    fields: [
      { name: 'resource', label: 'What made it useful', type: 'area', required: true },
      { name: 'resource_link', label: 'Its link', type: 'url' },
    ],
  },
  {
    tag: 'Off The Page',
    ask: 'What should we know about you that your portfolio doesn’t tell us?',
    fields: [{ name: 'about', label: 'Your answer', type: 'area', required: true }],
  },
  {
    tag: 'Practical Bits',
    ask: 'And the practical bits.',
    /* set as a sentence, below; these are its blanks in reading order */
    fields: [
      { name: 'first_name', label: 'First name', required: true, auto: 'given-name', size: 10 },
      { name: 'last_name', label: 'Last name', required: true, auto: 'family-name', size: 10 },
      { name: 'email', label: 'Email', type: 'email', required: true, auto: 'email', size: 20 },
      { name: 'phone', label: 'Contact no.', type: 'tel', required: true, auto: 'tel', size: 14 },
      { name: 'notice', label: 'Days', type: 'number', required: true, size: 5 },
      { name: 'ctc', label: 'Current CTC', size: 9 },
      { name: 'portfolio', label: 'Portfolio link', type: 'url', size: 20 },
      { name: 'linkedin', label: 'LinkedIn profile', type: 'url', size: 20 },
    ],
  },
]
const LAST = LOCI.length - 1

/* each boxed field opens with an icon cell: a link, or lines of text */
const ICON = {
  link: (
    <span className="ap-ico" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 16 16">
        <path d="M9.5 2H14v4.5M14 2 7.5 8.5M12 10v4H2V4h4" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  ),
  text: (
    <span className="ap-ico" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 16 16">
        <path d="M2 3.5h12M2 6.5h12M2 9.5h12M2 12.5h8" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      </svg>
    </span>
  ),
}

const filled = (v: string | undefined) => !!v && v.trim().length > 0
const valid = (f: Field, v: string | undefined) => {
  if (!filled(v)) return !f.required
  const s = v!.trim()
  if (f.type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)
  if (f.type === 'tel') return s.replace(/\D/g, '').length >= 7
  if (f.type === 'number') return /^\d{1,3}$/.test(s)
  return true
}

/* The drawer's DNA, its own (not the gene's specimen): a double helix modelled in 3D and seen in
   perspective, rising up the drawer's lower right and off its edge. Both backbones are glass tubes
   (a smoky translucent body, a fine rim of light along the lit edge, a few sparks caught inside), the
   base pairs glass rods with a bead at each end and a faint warm core. The far side sits softer and
   dimmer, as if out of focus, and a few motes drift in front. It turns without end; as answers are
   spliced in, the warm cores light up from its root. Canvas 2D with a small projection. */
type V = [number, number, number]
const unit = (v: V): V => {
  const l = Math.hypot(...v)
  return [v[0] / l, v[1] / l, v[2] / l]
}
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
/* seeded scatter, so the sparks and motes sit in the same places every frame */
const rand = (i: number, n: number) => {
  const v = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453
  return v - Math.floor(v)
}
const MOTES = Array.from({ length: 46 }, (_, i) => ({ x: rand(i, 1), y: rand(i, 2), r: 0.5 + rand(i, 3) * 1.6, w: rand(i, 4) * 6.28, warm: rand(i, 5) > 0.45 }))

function Dna3D({ spliced, open }: { spliced: number; open: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const warm = useRef(0)
  warm.current = spliced
  useEffect(() => {
    const cv = ref.current
    if (!cv || !open) return
    const ctx = cv.getContext('2d')!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0, w = 0, h = 0, t = 0, glow = warm.current, last = performance.now()
    const size = () => {
      const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1)
      w = r.width
      h = r.height
      cv.width = w * d
      cv.height = h * d
      ctx.setTransform(d, 0, 0, d, 0, 0)
    }
    const ro = new ResizeObserver(size)
    ro.observe(cv)
    size()
    /* the axis rises up and to the right and leans toward the eye; u and v span the plane it turns in.
       Its top is pinned where the steeper axis (top) put it; the axis is tilted further from there, so
       its foot runs out between the key hint and the button */
    const top = unit([0.42, -0.86, -0.28]), dir = unit([0.52, -0.82, -0.28]), up: V = [0, 0, 1]
    const u = unit(cross(dir, up)), v = cross(dir, u)
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!still) t += dt
      glow += (warm.current - glow) * (1 - Math.exp(-dt * 2))
      ctx.clearRect(0, 0, w, h)
      const S = Math.min(w * 1.1, h), len = S * 1.3, R = S * 0.1, tube = S * 0.008, focal = S * 1.7
      const s0 = -len * 0.55, s1 = len * 0.5
      const ox = w * 0.8 + (top[0] - dir[0]) * s1, oy = h * 0.86 + (top[1] - dir[1]) * s1, oz = (top[2] - dir[2]) * s1
      const spin = t * 0.26, k = (Math.PI * 2) / (S * 0.5)
      const at = (s: number, a: number, r = R) => {
        const c = Math.cos(a), sn = Math.sin(a)
        const x = ox + dir[0] * s + (u[0] * c + v[0] * sn) * r
        const y = oy + dir[1] * s + (u[1] * c + v[1] * sn) * r
        const z = oz + dir[2] * s + (u[2] * c + v[2] * sn) * r
        const p = focal / (focal + z)
        return { x: w * 0.5 + (x - w * 0.5) * p, y: h * 0.5 + (y - h * 0.5) * p, z, p }
      }
      /* nearness 0 (far, soft) to 1 (near, sharp); and a fade in toward the far end */
      const near = (z: number) => Math.max(0, Math.min(1, 0.5 - z / (R * 4)))
      const fade = (s: number) => Math.min(1, (s - s0) / (len * 0.3)) * Math.min(1, (s1 - s) / (len * 0.06))
      const items: { z: number; f: () => void }[] = []

      /* the glass tubes, as short lengths: body, then a rim of light on the upper edge */
      const step = 7
      for (let j = 0; j < 2; j++)
        for (let s = s0; s < s1; s += step) {
          const a0 = s * k + spin + j * Math.PI
          const A = at(s, a0), B = at(s + step, a0 + step * k)
          const n = near(A.z), f = fade(s)
          if (f <= 0.01) continue
          items.push({
            z: (A.z + B.z) / 2,
            f: () => {
              const dx = B.x - A.x, dy = B.y - A.y, l = Math.hypot(dx, dy) || 1
              /* the normal pointing up the screen, toward the light */
              const flip = dx / l > 0 ? -1 : 1
              const nx = (-dy / l) * flip, ny = (dx / l) * flip
              const tw = tube * 2 * A.p
              /* butt ends: round ones overlap between lengths and band the glass */
              ctx.lineCap = 'butt'
              ctx.strokeStyle = `rgba(150,140,170,${(0.03 + n * 0.06) * f})`
              ctx.lineWidth = tw
              ctx.beginPath()
              ctx.moveTo(A.x, A.y)
              ctx.lineTo(B.x, B.y)
              ctx.stroke()
              const o = tw * 0.32
              ctx.strokeStyle = `rgba(230,224,240,${(0.04 + n * 0.18) * f})`
              ctx.lineWidth = Math.max(0.5, tw * 0.12)
              ctx.beginPath()
              ctx.moveTo(A.x + nx * o, A.y + ny * o)
              ctx.lineTo(B.x + nx * o, B.y + ny * o)
              ctx.stroke()
              ctx.strokeStyle = `rgba(200,190,215,${(0.02 + n * 0.05) * f})`
              ctx.beginPath()
              ctx.moveTo(A.x - nx * o, A.y - ny * o)
              ctx.lineTo(B.x - nx * o, B.y - ny * o)
              ctx.stroke()
              /* a spark caught in the glass, now and then */
              const i = Math.round(s / step) + j * 997
              if (rand(i, 7) > 0.72) {
                const tw2 = 0.5 + 0.5 * Math.sin(t * 2 + i)
                ctx.fillStyle = rand(i, 8) > 0.5 ? `rgba(255,190,150,${0.3 * n * f * tw2})` : `rgba(235,230,255,${0.25 * n * f * tw2})`
                ctx.beginPath()
                ctx.arc(A.x + (rand(i, 9) - 0.5) * tw * 0.6, A.y + (rand(i, 10) - 0.5) * tw * 0.6, 0.7 * A.p, 0, Math.PI * 2)
                ctx.fill()
              }
            },
          })
        }

      /* the base pairs: glass rods with a warm core, a bead at each end */
      const pitch = (Math.PI * 2) / k / 10
      const bead = (x: number, y: number, r: number, n: number, f: number, hot: number) => {
        const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r)
        g.addColorStop(0, `rgba(255,248,244,${(0.08 + n * 0.26) * f})`)
        g.addColorStop(0.45, hot ? `rgba(243,140,80,${(0.06 + n * 0.2) * f})` : `rgba(170,160,190,${(0.03 + n * 0.08) * f})`)
        g.addColorStop(1, `rgba(120,110,140,${0.02 * f})`)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fill()
      }
      for (let s = s0 + pitch / 2; s < s1; s += pitch) {
        const a = s * k + spin
        const A = at(s, a, R - tube), B = at(s, a + Math.PI, R - tube)
        const f = fade(s)
        if (f <= 0.01) continue
        const hot = (s - s0) / (s1 - s0) < glow ? 1 : 0
        items.push({
          z: (A.z + B.z) / 2,
          f: () => {
            const n = near((A.z + B.z) / 2), rw = tube * 1.1 * (A.p + B.p) / 2
            ctx.lineCap = 'round'
            ctx.strokeStyle = `rgba(160,150,180,${(0.02 + n * 0.05) * f})`
            ctx.lineWidth = rw
            ctx.beginPath()
            ctx.moveTo(A.x, A.y)
            ctx.lineTo(B.x, B.y)
            ctx.stroke()
            /* the core: faint and cool until its locus is spliced, then a soft tangerine */
            const core = hot ? `rgba(243,103,18,${(0.1 + n * 0.24) * f})` : `rgba(236,214,200,${(0.02 + n * 0.04) * f})`
            ctx.save()
            if (hot) {
              ctx.shadowColor = 'rgba(243,103,18,.5)'
              ctx.shadowBlur = 8 * n
            }
            ctx.strokeStyle = core
            ctx.lineWidth = Math.max(0.6, rw * 0.3)
            ctx.beginPath()
            ctx.moveTo(A.x, A.y)
            ctx.lineTo(B.x, B.y)
            ctx.stroke()
            ctx.restore()
            bead(A.x, A.y, tube * 1.25 * A.p, near(A.z), f, hot)
            bead(B.x, B.y, tube * 1.25 * B.p, near(B.z), f, hot)
          },
        })
      }
      items.sort((p, q) => q.z - p.z)
      for (const it of items) it.f()

      /* motes drifting in front: a few warm, most cool, some large and out of focus */
      for (const [i, m] of MOTES.entries()) {
        const x = ((m.x + (still ? 0 : t * 0.004 * (1 + (i % 3)))) % 1) * w
        const y = (m.y * 0.75 + 0.25) * h + Math.sin(t * 0.5 + m.w) * 6
        const big = m.r > 1.7
        const a = (big ? 0.03 : 0.14) * (0.6 + 0.4 * Math.sin(t * 1.3 + m.w)) * Math.min(1, x / (w * 0.5))
        ctx.fillStyle = m.warm ? `rgba(255,170,120,${a})` : `rgba(220,215,235,${a})`
        ctx.beginPath()
        ctx.arc(x, y, big ? m.r * 2.4 : m.r * 0.6, 0, Math.PI * 2)
        ctx.fill()
      }
      if (!still || Math.abs(warm.current - glow) > 0.001) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [open])
  return <canvas ref={ref} className="ap-dna" aria-hidden="true" />
}

export default function ApplyDrawer({ open, onClose, spec }: { open: boolean; onClose: () => void; spec: Specimen }) {
  const [at, setAt] = useState(0)
  const [values, setValues] = useState<Record<string, string>>({})
  const [tried, setTried] = useState<boolean[]>(() => LOCI.map(() => false))
  const [sent, setSent] = useState(false)
  const [more, setMore] = useState(false)
  const [host, setHost] = useState<HTMLElement | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const back = useRef<HTMLElement | null>(null)

  /* the drawer lives in the careers root (its styles are scoped there), above the pinned scenes */
  useEffect(() => setHost(document.getElementById('main')), [])

  /* open: hold the page still, move focus into the drawer; Escape closes, Tab stays inside */
  useEffect(() => {
    if (!open) return
    /* back to the call to action on close (Safari doesn't focus a clicked button, so name it outright) */
    back.current = document.querySelector<HTMLElement>('.gn-cta')
    const html = document.documentElement
    const prev = html.style.overflow
    html.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab' || !panelRef.current) return
      const els = [...panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), input, textarea')]
      const first = els[0], last = els[els.length - 1]
      const to = e.shiftKey ? (document.activeElement === first ? last : null) : document.activeElement === last ? first : null
      if (to) {
        e.preventDefault()
        to.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      html.style.overflow = prev
      document.removeEventListener('keydown', onKey)
      back.current?.focus()
    }
  }, [open, onClose])

  /* each new locus (and opening the drawer) puts the caret in its first blank */
  useEffect(() => {
    if (!open) return
    const id = requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>('.ap-locus input, .ap-locus textarea, .ap-done .ap-next')?.focus())
    return () => cancelAnimationFrame(id)
  }, [open, at, sent])

  const ok = (i: number) => LOCI[i].fields.every((f) => valid(f, values[f.name]))
  const set = (name: string, v: string) => setValues((p) => ({ ...p, [name]: v }))
  const reachable = (i: number) => LOCI.slice(0, i).every((_, j) => ok(j))

  const next = (e?: FormEvent) => {
    e?.preventDefault()
    if (!ok(at)) {
      setTried((t) => t.map((v, i) => (i === at ? true : v)))
      panelRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      return
    }
    /* not wired yet: the last locus is where the application (values + the specimen) would be sent */
    if (at < LAST) setAt(at + 1)
    else setSent(true)
  }
  /* Enter moves on from a one-line answer; in a long answer it takes Cmd/Ctrl + Enter */
  const onEnter = (e: ReactKeyboardEvent) => {
    if (e.key !== 'Enter' || e.nativeEvent.isComposing) return
    if ((e.target as HTMLElement).tagName === 'TEXTAREA' && !(e.metaKey || e.ctrlKey)) return
    e.preventDefault()
    next()
  }

  const blank = (f: Field, inline: boolean) => {
    const v = values[f.name] ?? ''
    const bad = tried[at] && !valid(f, v)
    const id = 'ap-' + f.name
    const common = {
      id,
      name: f.name,
      value: v,
      required: f.required,
      autoComplete: f.auto,
      'aria-invalid': bad || undefined,
      onKeyDown: onEnter,
    }
    if (f.type === 'area')
      return (
        <div className="ap-field is-area" key={f.name}>
          {ICON.text}
          <textarea
            {...common}
            aria-label={f.label}
            placeholder={f.label}
            rows={3}
            maxLength={1500}
            onChange={(e) => {
              set(f.name, e.target.value)
              /* grow with the answer */
              e.target.style.height = 'auto'
              e.target.style.height = e.target.scrollHeight + 'px'
            }}
          />
        </div>
      )
    const input = (
      <input
        {...common}
        aria-label={f.label}
        type={f.type === 'number' ? 'text' : (f.type ?? 'text')}
        inputMode={f.type === 'number' ? 'numeric' : undefined}
        placeholder={inline ? f.label.toLowerCase() : f.label}
        size={inline ? Math.max(f.size ?? 10, v.length + 1) : undefined}
        onChange={(e) => set(f.name, e.target.value)}
      />
    )
    return inline ? (
      <span className="ap-blank" key={f.name}>
        {input}
      </span>
    ) : (
      <div className="ap-field" key={f.name}>
        {f.type === 'url' ? ICON.link : ICON.text}
        {input}
      </div>
    )
  }

  /* the practical bits, as one sentence with its blanks in place */
  const sentence = () => {
    const b = Object.fromEntries(LOCI[LAST].fields.map((f) => [f.name, blank(f, true)]))
    return (
      <p className="ap-sentence">
        I’m {b.first_name} {b.last_name}. Reach me at {b.email} or {b.phone}. I can join in {b.notice} days, and my current CTC is{' '}
        {b.ctc}. My work lives at {b.portfolio} <span className="ap-aside">(skip if you’re not a designer)</span> and I’m on LinkedIn at{' '}
        {b.linkedin}.
      </p>
    )
  }

  if (!host) return null
  const L = LOCI[at]
  return createPortal(
    <div className="ap" data-open={open || undefined} aria-hidden={!open}>
      <div className="ap-scrim" onClick={onClose} />
      <div className="ap-panel" ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="ap-title" inert={!open}>
        <Dna3D spliced={sent ? 1 : at / LOCI.length} open={open} />
        {/* HUD marks: a corner bracket, a dot field top right, a crosshair on a hairline at the right */}
        <i className="ap-hud-corner" aria-hidden="true" />
        <i className="ap-hud-dots" aria-hidden="true" />
        <i className="ap-hud-cross" aria-hidden="true" />
        <header className="ap-top mono">
          <span>
            Splicing <b>Specimen {spec.id}</b>
          </span>
          <button type="button" className="ap-close" onClick={onClose}>
            Close
            <svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true">
              <path d="M1 1l9 9M10 1l-9 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <div className="ap-body">
          {/* the specimen being applied as, as a card with its nucleus; the chevron opens what it reads as */}
          <div className="ap-as">
            <p className="ap-as-label mono">Applying as</p>
            <div className="ap-as-card" data-open={more || undefined}>
              <button type="button" className="ap-as-head" aria-expanded={more} aria-controls="ap-as-more" onClick={() => setMore(!more)}>
                <i className="ap-orb" aria-hidden="true" />
                <span className="ap-as-name">
                  The <em>{spec.adj}</em> {spec.noun}
                </span>
                <svg width="13" height="8" viewBox="0 0 13 8" aria-hidden="true">
                  <path d="M1 1l5.5 5.5L12 1" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                </svg>
              </button>
              {/* what the specimen reads as, opened inside the card */}
              {more && (
                <p className="ap-as-more" id="ap-as-more">
                  {spec.phenotype}. <span>{spec.yearName}, {spec.years} years shipping.</span>
                </p>
              )}
            </div>
          </div>

          {sent ? (
            <section className="ap-done" aria-live="polite">
              <p className="ap-tag mono">
                Sequenced <i>/</i> <span>0{LOCI.length} of 0{LOCI.length} loci</span>
              </p>
              <h2 className="ap-ask" id="ap-title">
                Specimen <span className="ap-id">{spec.id}</span> is in the lab.
              </h2>
              <p className="ap-sub">
                Thanks, {values.first_name?.trim() || 'builder'}. We’ve got your full sequence, and a real human will read it. If your profile fits the role, you’ll hear back from us in a week at {values.email?.trim()}. If not, we’ll keep your sequence on file for the next one.
              </p>
              <button type="button" className="ap-next" onClick={onClose}>
                Back to the page <span className="arr" aria-hidden="true"><Arrow /></span>
              </button>
            </section>
          ) : (
            <form className="ap-form" onSubmit={next} noValidate>
              <section className="ap-locus" key={at}>
                <p className="ap-tag mono">
                  Locus 0{at + 1} <i>/ 0{LOCI.length}</i> <b>—</b> <span>{L.tag}</span>
                  {L.optional && <em>(Optional)</em>}
                </p>
                <h2 className={'ap-ask' + (L.ask.length < 26 ? ' is-short' : '')} id="ap-title">
                  {L.ask}
                </h2>
                {L.sub && <p className="ap-sub">{L.sub}</p>}
                {at === LAST ? sentence() : L.fields.map((f) => <Fragment key={f.name}>{blank(f, false)}</Fragment>)}
                {tried[at] && !ok(at) && (
                  <p className="ap-err mono" role="alert">
                    {LOCI[at].fields.some((f) => f.required && !filled(values[f.name])) ? 'A blank still needs filling.' : 'Something there doesn’t look right.'}
                  </p>
                )}
              </section>

              <footer className="ap-foot">
                {/* the loci as dashes: spliced ones in tangerine; any reached can be reopened */}
                <ol className="ap-dashes" aria-label="Your application">
                  {LOCI.map((l, i) => (
                    <li key={l.tag}>
                      <button
                        type="button"
                        className={(ok(i) && i < at ? 'is-set' : '') + (i === at ? ' is-now' : '')}
                        aria-current={i === at ? 'step' : undefined}
                        aria-label={`Locus 0${i + 1}: ${l.tag}`}
                        disabled={!reachable(i)}
                        onClick={() => setAt(i)}
                      />
                    </li>
                  ))}
                </ol>
                {at > 0 ? (
                  <button type="button" className="ap-back mono" onClick={() => setAt(at - 1)}>
                    Back
                  </button>
                ) : (
                  <span className="ap-key mono">Enter ↵ to splice</span>
                )}
                <button type="submit" className="ap-next">
                  {at < LAST ? 'Splice it in' : 'Bring my X'} <span className="arr" aria-hidden="true"><Arrow /></span>
                </button>
              </footer>
            </form>
          )}
        </div>
      </div>
    </div>,
    host,
  )
}
