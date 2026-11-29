'use client'
import type React from 'react'
import { useRef, useState } from 'react'
import { useSiteEffects } from '@/lib/useSiteEffects'
import { useEnquiry } from '@/lib/useEnquiry'
import { useImages } from './ImagesProvider'
import Pic from './Pic'

const CSS = ''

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
<Slot name="mice/hero" label="MICE hero · 2400×1000" priority />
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
<div className="head reveal"><div><span className="eyebrow">How it works</span><h2>From brief to <em>standing ovation</em></h2></div></div>
<div className="steps">
<div className="st reveal"><i>01</i><h3>Brief</h3><p>We learn your goals, audience and budget.</p></div>
<div className="st reveal" style={{'--d':'.1s'} as React.CSSProperties}><i>02</i><h3>Concept</h3><p>Destination, venue and programme proposals.</p></div>
<div className="st reveal" style={{'--d':'.2s'} as React.CSSProperties}><i>03</i><h3>Plan</h3><p>Contracts, travel, logistics and run sheets.</p></div>
<div className="st reveal" style={{'--d':'.3s'} as React.CSSProperties}><i>04</i><h3>Deliver</h3><p>Our team on the ground, start to finish.</p></div>
<div className="st reveal" style={{'--d':'.4s'} as React.CSSProperties}><i>05</i><h3>Review</h3><p>Reporting, feedback and ROI insights.</p></div>
</div></div></section>

<section className="mx mx-soft"><div className="wrap">
<div className="mx-head reveal"><h2 className="mx-h mx-blue">Venues with <em>presence</em></h2><span className="mx-bar" /><p className="mx-sub">Hand-picked destinations proven for groups from 20 to 2,000.</p></div>
<Rail label="destinations">
{VENUES.map(v => <article className="mx-vc" key={v.n}>
<div className="mx-vimg" style={{'--a':v.a,'--b':v.b} as React.CSSProperties}><Photo name={`mice/venue-${v.n.toLowerCase()}`} alt={v.n} /><span className="mx-tag">{v.tag}</span><span className="mx-city" aria-hidden="true">{v.n}</span></div>
<h3>{v.n}</h3><p>{v.p}</p>
<div className="mx-meta"><span><b>{v.pax}</b> pax</span><span><b>{v.days}</b> days</span></div>
</article>)}
</Rail>
</div></section>

<section className="mx mx-paper"><div className="wrap">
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
<button className="btn pri" style={{'justifySelf':'start','width':'fit-content','padding':'9px 18px','fontSize':'.82rem'} as React.CSSProperties}>{sent?'Thank you — we’ll be in touch ✓':'Send request'}</button>{enq.err && <p className="ferr full">{enq.err}</p>}</form>
</div></div></section>

</div>)
}