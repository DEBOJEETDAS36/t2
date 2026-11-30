'use client'
import type React from 'react'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useSiteEffects } from '@/lib/useSiteEffects'
import { useImages } from './ImagesProvider'
import Pic from './Pic'
import { LEISURE_TOURS } from '@/data/leisure-tours'
const PUBLIC_TOURS = LEISURE_TOURS
const SLUG: Record<string, string> = Object.fromEntries(PUBLIC_TOURS.map(x => [x.name, x.slug]))
type Tour = [string, string, string, string[], number, string, number, number, string, string, string, string[], string]
const T: Tour[] = PUBLIC_TOURS.map(x => [x.name, x.region, x.place, x.cats, x.days.length, x.label, x.price, x.rating, x.a, x.b, x.desc, x.img || [], x.cardImage || ''] as Tour)
const LC: Record<string, string> = {'Bestseller':'','New':'teal','Few seats left':'red','Honeymoon pick':'pink','Group departure':'blue','Safari':'','Family favourite':'green'}
const SEG = [['all', 'All tours'], ['dom', 'Domestic'], ['intl', 'International']]

// Hero photo slot: shows public/images/<name>.<ext> when it exists, otherwise a dashed placeholder with the size to use.
function Slot({ name, label, priority }: { name: string; label: string; priority?: boolean }) {
  const { find } = useImages()
  return find(name) ? <div className="phi"><Pic name={name} alt={label.split(' · ')[0]} priority={priority} /></div> : <div className="pimg" data-l={label} />
}

export default function LeisureContent() {
  useSiteEffects()
  const { find, findAny } = useImages()
  const [r, setR] = useState('all')
  const [q, setQ] = useState('')
  const [s, setS] = useState('pop')
  const prev = useRef<Set<string>>(new Set())
  useEffect(() => {
    document.body.dataset.cl = 'View'
    const f = () => { const h = location.hash; if (h === '#domestic') setR('dom'); else if (h === '#international') setR('intl') }
    f(); addEventListener('hashchange', f)
    return () => { delete document.body.dataset.cl; removeEventListener('hashchange', f) }
  }, [])
  const ok = (t: Tour, skip?: string) => (skip === 'r' || r === 'all' || t[1] === r) && (!q || (t[0] + ' ' + t[2] + ' ' + t[3].join(' ') + ' ' + t[5] + ' ' + t[10]).toLowerCase().includes(q.toLowerCase()))
  const S: Record<string, (a: Tour, b: Tour) => number> = { ds: (a, b) => a[4] - b[4], dl: (a, b) => b[4] - a[4] }
  let L = T.filter(t => ok(t))
  if (S[s]) L = [...L].sort(S[s])
  const seen = prev.current
  useEffect(() => { prev.current = new Set(L.map(t => t[0])) })
  const reset = () => { setR('all'); setQ('') }
  return (
    <div className="pg">
      <header className="ph leisure-hero">
        <div className="orb o1" /><div className="orb o2" />
        <div className="pg-hero-card">
          <Slot name="leisure/Banner" label="Leisure hero · 2400×1000" priority />
          <div className="pg-hero-shade" />
          <div className="pg-hero-in">
            <span className="crumb glass reveal">Home <b>/</b> Leisure</span>
            <h1 className="reveal" style={{ '--d': '.1s' } as React.CSSProperties}>Holidays designed around <em>you</em>.</h1>
            <p className="reveal" style={{ '--d': '.2s' } as React.CSSProperties}>Browse hand-crafted domestic and international tours — search and find your next escape.</p>
          </div>
        </div>
      </header>
      <section style={{ paddingTop: 20 }}><div className="wrap">
        <div className="fp glass reveal">
          <div className="r1">
            <label className="sb glass">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
              <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search destinations, themes or tour names…" autoComplete="off" />
              {q && <button type="button" aria-label="Clear" onClick={() => setQ('')}>✕</button>}
            </label>
            <select className="srt" value={s} onChange={e => setS(e.target.value)}>
              <option value="pop">Sort: Popular</option><option value="ds">Duration: shortest</option><option value="dl">Duration: longest</option>
            </select>
          </div>
          <div className="r2">
            <div className="seg">{SEG.map(([k, n]) => <button key={k} className={r === k ? 'on' : ''} onClick={() => setR(k)}>{n}<small>{T.filter(t => ok(t, 'r') && (k === 'all' || t[1] === k)).length}</small></button>)}</div>
          </div>
        </div>
        <div className="cnt">Showing <b>{L.length}</b> of {T.length} tours{q ? ` for “${q}”` : ''}</div>
        <div className="g3 tgrid">
          {L.length ? L.map((t, i) => { const pic = (t[12] && find(t[12])) || findAny(t[2], ...t[11]); return (
            <Link key={t[0]} href={SLUG[t[0]] ? `/leisure/${SLUG[t[0]]}` : '/contact'} className={'post glass' + (seen.has(t[0]) ? '' : ' new')} style={{ animationDelay: `${i * 0.05}s` }}>
              <div className="img" style={{ '--a': t[8], '--b': t[9] } as React.CSSProperties}>
                {pic ? <img className="pic" src={pic} alt={t[2]} loading="lazy" decoding="async" /> : <div className="pimg" data-l="Tour image · 800×500" />}
                {t[5] && <span className={'lbl ' + LC[t[5]]}>{t[5]}</span>}
                <span className="rg">{t[1] === 'dom' ? 'Domestic' : 'International'}</span>
              </div>
              <div className="pt">
                <div className="mt"><b>{t[2]}</b></div>
                <h3>{t[0]}</h3><p>{t[10]}</p>
                <div className="tf"><span className="rt">★ {t[7]}</span></div>
              </div>
            </Link>
          ) }) : (
            <div className="empty glass"><h3>No tours match your search</h3><p>Try a different keyword, or clear the filters.</p><button className="btn pri" onClick={reset}>Reset filters</button></div>
          )}
        </div>
      </div></section>

      <section style={{ paddingTop: 0 }}><div className="wrap">
        <div className="cta glass reveal" style={{ marginTop: 90 }}><span className="eyebrow">Can’t find it?</span><h2>We’ll build your <em>perfect</em> trip</h2><p className="sub">Tell us where, when and how — a travel designer will craft a custom itinerary.</p><Link href="/contact" className="btn pri">Request a custom tour →</Link></div>
      </div></section>
    </div>
  )
}
