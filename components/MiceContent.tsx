'use client'
import type React from 'react'
import { useSiteEffects } from '@/lib/useSiteEffects'
import { useEnquiry } from '@/lib/useEnquiry'
import { useImages } from './ImagesProvider'
import Pic from './Pic'

const CSS = `
.mx{position:relative;overflow:hidden}
.mx .wrap{position:relative;z-index:1}
.mx-paper{background:var(--bg)}
.mx-soft{background:var(--bg2)}

/* headings */
.mx-head{text-align:center;margin:0 auto clamp(28px,4vw,46px);max-width:780px}
.mx-h{font:300 clamp(1.9rem,3.8vw,2.9rem)/1.12 var(--serif);letter-spacing:-.02em;color:var(--fg);margin:0}
.mx-h em{font-style:italic;color:var(--teal)}
.mx-h.mx-blue{font-family:var(--serif);font-weight:300;color:var(--fg);font-size:clamp(1.9rem,3.8vw,2.9rem)}
.mx-h.mx-blue em{color:var(--teal)}
.mx-brush,.mx-bar{display:block;height:4px;border-radius:99px;margin:16px auto 0;background:linear-gradient(90deg,var(--teal),var(--gold))}
.mx-brush{width:min(210px,48%)}
.mx-bar{width:84px}
.mx-sub{margin:16px auto 0;font-size:.95rem;line-height:1.6;color:var(--mute);max-width:580px}

/* rail -> responsive grid */
.mx-rail{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:22px;align-items:stretch}
.mx-pw{display:flex}
.mx-pc{flex:1}

/* ---- four ways ---- */
.mx-pc{position:relative;display:flex;flex-direction:column;justify-content:flex-end;min-height:360px;padding:28px 24px;
  border-radius:22px;overflow:hidden;border:1px solid rgba(11,35,38,.08);color:#0b2326;
  background:
    radial-gradient(200px 160px at 82% 8%,color-mix(in srgb,var(--c) 55%,transparent),transparent 72%),
    linear-gradient(160deg,var(--a),var(--b));
  transition:transform .6s var(--ease),box-shadow .6s}
.mx-pc:hover{transform:translateY(-6px);box-shadow:0 26px 50px -28px rgba(11,35,38,.45)}
.mx-art{position:absolute;inset:0;z-index:0}
.mx-art::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,rgba(11,35,38,.12))}
.mx-letter{position:absolute;top:2%;right:8%;font:italic 300 6rem/1 var(--serif);color:rgba(11,35,38,.12);pointer-events:none}
.mx-pcin{position:relative;z-index:2}
.mx-pcin h3{font:300 1.6rem/1.1 var(--serif);margin:0 0 10px;color:#0b2326}
.mx-pcin p{margin:0 0 14px;font-size:.85rem;line-height:1.55;color:rgba(11,35,38,.75)}
.mx-pcin ul{list-style:none;margin:0 0 18px;padding:0;display:grid;gap:6px;font-size:.82rem;color:rgba(11,35,38,.82)}
.mx-pcin li{position:relative;padding-left:14px}
.mx-pcin li::before{content:"";position:absolute;left:0;top:.55em;width:5px;height:5px;background:var(--teal);transform:rotate(45deg)}
.mx-pcin a{display:inline-block;font-weight:500;font-size:.88rem;color:var(--teal);text-decoration:none;
  border-bottom:1.5px solid color-mix(in srgb,var(--teal) 45%,transparent);padding-bottom:2px;transition:color .25s,border-color .25s}
.mx-pcin a:hover{color:var(--fg);border-color:var(--fg)}

/* ---- venues ---- */
.mx-vc{display:flex;flex-direction:column;background:var(--card);border:1px solid var(--line);border-radius:20px;padding:10px 10px 20px;
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  transition:transform .6s var(--ease),box-shadow .6s,border-color .4s}
.mx-vc:hover{transform:translateY(-6px);border-color:var(--teal);box-shadow:0 26px 50px -28px var(--glow)}
.mx-vimg{position:relative;aspect-ratio:16/10;border-radius:12px;overflow:hidden;
  background:radial-gradient(120px 90px at 82% 18%,rgba(255,255,255,.4),transparent 70%),linear-gradient(135deg,var(--a),var(--b))}
.mx-city{position:absolute;left:12px;bottom:6px;font:italic 300 2.1rem/1 var(--serif);color:rgba(255,255,255,.55);pointer-events:none;white-space:nowrap}
.mx-tag{position:absolute;top:10px;left:10px;z-index:2;background:rgba(6,22,26,.55);backdrop-filter:blur(6px);color:#fff;
  font-size:.7rem;font-weight:500;letter-spacing:.04em;padding:5px 12px;border-radius:99px}
.mx-vc h3{margin:16px 12px 6px;font:400 1.3rem var(--serif);color:var(--fg)}
.mx-vc p{margin:0 12px;font-size:.86rem;line-height:1.55;color:var(--mute);flex:1}
.mx-meta{display:flex;gap:20px;margin:16px 12px 0;padding-top:12px;border-top:1px solid var(--line);font-size:.78rem;color:var(--mute)}
.mx-meta b{color:var(--fg);font-weight:600}

/* ---- capabilities ---- */
.mx-caps{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.mx-cc{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:26px 22px;
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  transition:transform .6s var(--ease),border-color .4s,box-shadow .6s}
.mx-cc:hover{transform:translateY(-5px);border-color:var(--gold);box-shadow:0 22px 44px -26px var(--glow)}
.mx-cc i{display:inline-grid;place-items:center;width:44px;height:44px;border-radius:12px;margin-bottom:16px;
  background:rgba(255,198,0,.12);color:var(--gold);font:600 .9rem var(--sans);font-style:normal;letter-spacing:.04em}
.mx-cc h3{margin:0 0 8px;font:500 1rem var(--sans);color:var(--fg)}
.mx-cc p{margin:0;font-size:.86rem;line-height:1.55;color:var(--mute)}

/* placeholders inside cards stay invisible – the painted gradient shows instead */
.mx-art .pimg,.mx-vimg .pimg{position:absolute;inset:0;border:0;border-radius:0;background:transparent;color:transparent}
.mx-art .pimg::before,.mx-art .pimg::after,.mx-vimg .pimg::before,.mx-vimg .pimg::after{display:none}

@media(max-width:1000px){.mx-caps{grid-template-columns:repeat(2,1fr)}}
@media(max-width:640px){.mx-caps{grid-template-columns:1fr}}

/* ---- dark theme ---- */
[data-theme=dark] .mx-pc{color:var(--fg);border-color:var(--line);
  background:
    radial-gradient(200px 160px at 82% 8%,color-mix(in srgb,var(--c) 30%,transparent),transparent 72%),
    linear-gradient(160deg,color-mix(in srgb,var(--a) 12%,#0a1e20),color-mix(in srgb,var(--b) 20%,#061618))}
[data-theme=dark] .mx-pc:hover{box-shadow:0 26px 50px -28px rgba(0,0,0,.6)}
[data-theme=dark] .mx-art::after{background:linear-gradient(180deg,transparent 45%,rgba(2,10,12,.35))}
[data-theme=dark] .mx-letter{color:rgba(255,255,255,.12)}
[data-theme=dark] .mx-pcin h3{color:var(--fg)}
[data-theme=dark] .mx-pcin p,[data-theme=dark] .mx-pcin ul{color:var(--mute)}
[data-theme=dark] .mx-pcin li::before{background:var(--gold)}
[data-theme=dark] .mx-pcin a{color:var(--gold);border-color:rgba(255,198,0,.45)}
[data-theme=dark] .mx-pcin a:hover{color:#fff;border-color:#fff}
[data-theme=dark] .mx-vimg{background:
  radial-gradient(120px 90px at 82% 18%,rgba(255,255,255,.12),transparent 70%),
  linear-gradient(135deg,color-mix(in srgb,var(--a) 32%,#0a1e20),color-mix(in srgb,var(--b) 48%,#061618))}

/* hero: the teal gradient is the backdrop, so don't overlay the empty placeholder */
.mice .pg-hero-card>.pimg{border:0;background:transparent;color:transparent}
.mice .pg-hero-card>.pimg::before,.mice .pg-hero-card>.pimg::after{display:none}
`

function Rail({ label, children }: React.PropsWithChildren<{ label: string }>) {
  return <div className="mx-rail" role="region" aria-label={label}>{children}</div>
}

function Photo({ name, alt }: { name: string; alt: string }) {
  const { find } = useImages()
  return find(name) ? <Pic name={name} alt={alt} /> : <div className="pimg" data-l={alt} />
}

const SERVICES = [
  { k: 'M', t: 'Meetings', p: 'Purposeful gatherings designed around clear outcomes.', li: ['Agenda & facilitation', 'Board retreats', 'Executive meetings'], cta: 'Plan a meeting', a: '#eaf2f7', b: '#b9d1e1', c: '#557b92' },
  { k: 'I', t: 'Incentives', p: 'Reward programmes that motivate teams and celebrate success.', li: ['Destination selection', 'Experiences & activities', 'Recognition moments'], cta: 'Create an incentive', a: '#f4ede3', b: '#d8bda3', c: '#7d5c42' },
  { k: 'C', t: 'Conferences', p: 'End-to-end conferences for audiences of every scale.', li: ['Venue & stage design', 'Delegate travel', 'AV & production'], cta: 'Host a conference', a: '#edf4e8', b: '#b9d09f', c: '#64784f' },
  { k: 'E', t: 'Exhibitions', p: 'Integrated exhibition programmes that make brands stand out.', li: ['Stand strategy', 'Visitor experience', 'Global sourcing'], cta: 'Plan an exhibition', a: '#f3e8e7', b: '#d7aea9', c: '#80544f' },
]

const VENUES = [
  { n: 'Goa', tag: 'Beach resort', p: 'Coastal venues for relaxed incentive trips.', pax: '500', days: '3–5', a: '#dcecef', b: '#82adb5' },
  { n: 'Dubai', tag: 'Global hub', p: 'World-class conference and exhibition facilities.', pax: '2,000', days: '2–4', a: '#eee7d7', b: '#c2a56f' },
  { n: 'Thailand', tag: 'Island escape', p: 'Distinctive settings for rewards and leadership events.', pax: '800', days: '4–7', a: '#dde8dc', b: '#87a68a' },
]

const CAPS = [
  { i: '01', t: 'Single accountable team', p: 'One point of contact from concept to completion.' },
  { i: '02', t: 'Global supplier network', p: 'Trusted partners, venues and specialists worldwide.' },
  { i: '03', t: 'On-ground delivery', p: 'Experienced teams wherever your guests arrive.' },
  { i: '04', t: 'Transparent reporting', p: 'Clear budgets, updates and post-event insights.' },
]

const N = ['Tata Group','Infosys','Mahindra','HDFC','Asian Paints','Wipro','ITC','Reliance']

// Hero photo slot: shows public/images/<name>.<ext> when it exists, otherwise a dashed placeholder with the size to use.
function Slot({ name, label, priority }: { name: string; label: string; priority?: boolean }) {
  const { find } = useImages()
  return find(name) ? <div className="phi"><Pic name={name} alt={label.split(' · ')[0]} priority={priority} /></div> : <div className="pimg" data-l={label} />
}

export default function MiceContent() {
  useSiteEffects()
  const { list } = useImages()
  const logos = list('partners')
  const loop = <T,>(a: T[]) => { const half = Array.from({ length: Math.max(1, Math.ceil(8 / a.length)) }).flatMap(() => a); return [...half, ...half] }
  const enq = useEnquiry('mice')
  const sent = enq.sent
  return (<div className="mice">

<header className="hero mice-hero"><div className="orb o1"></div><div className="orb o2"></div>
<div className="pg-hero-card">
<Slot name="mice/Banner" label="MICE hero · 2400×1000" priority />
<div className="pg-hero-shade" />
<div className="pg-hero-in">
<span className="pill glass reveal"><b></b>Corporate travel &amp; events</span>
<h1 className="reveal" style={{'--d':'.1s'} as React.CSSProperties}>Events that move <em>people</em>, and businesses.</h1>
<p className="reveal" style={{'--d':'.2s'} as React.CSSProperties}>From boardroom retreats to global incentive trips — we design, manage and deliver seamless corporate experiences anywhere in the world.</p>
<div className="cta reveal" style={{'--d':'.3s'} as React.CSSProperties}><a href="#rfp" className="btn pri">Request a proposal →</a><a href="#services" className="btn gh">What we offer</a></div>
<div className="acr reveal" style={{'--d':'.4s'} as React.CSSProperties}><div className="glass"><b>M</b>Meetings</div><div className="glass"><b>I</b>Incentives</div><div className="glass"><b>C</b>Conferences</div><div className="glass"><b>E</b>Exhibitions</div></div>
</div></div></header>

<div className="wrap"><div className="stats reveal">
<div><b data-c="50000">0</b><small>EVENTS DELIVERED</small></div>
<div><b data-c="60">0</b><small>CORPORATE CLIENTS</small></div>
<div><b data-c="35">0</b><small>COUNTRIES</small></div>
<div><b data-c="10000">0</b><small>MAX DELEGATES</small></div>
</div></div>

<style dangerouslySetInnerHTML={{ __html: CSS }} />

<section id="services" className="mx mx-paper"><div className="wrap">
<div className="mx-head reveal"><h2 className="mx-h">Four ways we make your <em>event</em> work</h2><span className="mx-brush" /><p className="mx-sub">One accountable team across planning, travel, venues and on-ground delivery.</p></div>
<Rail label="services">
{SERVICES.map(s => <div className="mx-pw" key={s.k}><article className="mx-pc" style={{'--a':s.a,'--b':s.b,'--c':s.c} as React.CSSProperties}>
<div className="mx-art"><Photo name={`mice/svc-${s.t.toLowerCase()}`} alt={s.t} /></div>
<span className="mx-letter" aria-hidden="true">{s.k}</span>
<div className="mx-pcin"><h3>{s.t}</h3><p>{s.p}</p><ul>{s.li.map(x => <li key={x}>{x}</li>)}</ul><a href="#rfp">{s.cta} <span aria-hidden="true">→</span></a></div>
</article></div>)}
</Rail>
</div></section>

<section className="alt"><div className="wrap">
<div className="head reveal" style={{justifyContent:'center','textAlign':'center'} as React.CSSProperties}><div><span className="eyebrow">How it works</span><h2>From brief to <em>standing ovation</em></h2></div></div>
<div className="steps">
<div className="st reveal"><i>01</i><h3>Brief</h3><p>We learn your goals, audience and budget.</p></div>
<div className="st reveal" style={{'--d':'.1s'} as React.CSSProperties}><i>02</i><h3>Concept</h3><p>Destination, venue and programme proposals.</p></div>
<div className="st reveal" style={{'--d':'.2s'} as React.CSSProperties}><i>03</i><h3>Plan</h3><p>Contracts, travel, logistics and run sheets.</p></div>
<div className="st reveal" style={{'--d':'.3s'} as React.CSSProperties}><i>04</i><h3>Deliver</h3><p>Our team on the ground, start to finish.</p></div>
<div className="st reveal" style={{'--d':'.4s'} as React.CSSProperties}><i>05</i><h3>Review</h3><p>Reporting, feedback and ROI insights.</p></div>
</div></div></section>

<section className="mx mx-paper"><div className="wrap">
<div className="mx-head reveal"><h2 className="mx-h mx-blue">Venues with <em>presence</em></h2><span className="mx-bar" /><p className="mx-sub">Hand-picked destinations proven for groups from 20 to 2,000.</p></div>
<Rail label="destinations">
{VENUES.map(v => <article className="mx-vc" key={v.n}>
<div className="mx-vimg" style={{'--a':v.a,'--b':v.b} as React.CSSProperties}><Photo name={`mice/venue-${v.n.toLowerCase()}`} alt={v.n} /><span className="mx-tag">{v.tag}</span><span className="mx-city" aria-hidden="true">{v.n}</span></div>
<h3>{v.n}</h3><p>{v.p}</p>
<div className="mx-meta"><span><b>{v.pax}</b> pax</span><span><b>{v.days}</b> days</span></div>
</article>)}
</Rail>
</div></section>

<section className="mx mx-soft"><div className="wrap">
<div className="mx-head reveal"><h2 className="mx-h mx-blue">Everything <em>handled</em></h2><span className="mx-bar" /></div>
<div className="mx-caps">
{CAPS.map(c => <article className="mx-cc" key={c.t}><i aria-hidden="true">{c.i}</i><h3>{c.t}</h3><p>{c.p}</p></article>)}
</div>
</div></section>

<div className="partners"><p>Trusted by leading companies</p>{logos.length ? <div className="track logos">{loop(logos).map((l,i)=><img key={i} src={l.src} alt={l.name} className={l.orig?'orig':''} loading="lazy" />)}</div> : <div className="track">{[...N,...N].map((n,i)=><span key={i}>{n}</span>)}</div>}</div>

<section><div className="wrap"><div className="qt glass reveal">
<div className="qt-media"><Slot name="mice/testimonial" label="Testimonial photo · 900×900" /></div>
<div className="qt-body"><p>“They ran our 600-person dealer conference across three cities without a single hiccup. Our team simply enjoyed it.”</p><small>— Head of Sales, Automotive Group</small></div>
</div></div></section>

<section id="rfp" style={{'paddingTop':'0'} as React.CSSProperties}><div className="wrap"><div className="box glass reveal">
<div><span className="eyebrow">Request a proposal</span><h2>Tell us about your <em>event</em></h2>
<div className="info"><div><b>MICE desk</b>+91-9830032368</div><div><b>Email</b>info@bents.in</div><div><b>Response time</b>Within 24 working hours</div></div></div>
<form onSubmit={enq.onSubmit}>
<input name="name" className="in" placeholder="Full name" required /><input name="company" className="in" placeholder="Company" required />
<input name="email" className="in" type="email" placeholder="Work email" required /><input name="phone" className="in" placeholder="Phone" />
<button className="btn pri" style={{'justifySelf':'start','alignSelf':'start','width':'fit-content','padding':'9px 18px','fontSize':'.82rem'} as React.CSSProperties}>{sent?'Thank you — we’ll be in touch ✓':'Send request'}</button>{enq.err && <p className="ferr full">{enq.err}</p>}</form>
</div></div></section>

</div>)
}