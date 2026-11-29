'use client'
import type React from 'react'
import { useRef } from 'react'
import { useImages } from './ImagesProvider'
import Pic from './Pic'

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

// Shows public/images/<name>.<ext> when it exists; otherwise renders nothing
// and the gradient "painting" behind it shows through.
export function Photo({ name, alt }: { name: string; alt: string }) {
  const { find } = useImages()
  return find(name) ? <div className="mx-ph"><Pic name={name} alt={alt} /></div> : null
}

// Horizontal scroll-snap rail with prev / next arrows (as in the t01 / t02 carousels).
export function Rail({ children, label }: { children: React.ReactNode; label: string }) {
  const r = useRef<HTMLDivElement>(null)
  const go = (d: number) => r.current?.scrollBy({ left: d * r.current.clientWidth * 0.8, behavior: 'smooth' })
  return (
    <div className="mx-railw">
      <button type="button" className="mx-ar l" aria-label={`Previous ${label}`} onClick={() => go(-1)}>‹</button>
      <div className="mx-rail" ref={r} tabIndex={0} aria-label={label}>{children}</div>
      <button type="button" className="mx-ar r" aria-label={`Next ${label}`} onClick={() => go(1)}>›</button>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Content (unchanged from the original markup)                       */
/* ------------------------------------------------------------------ */

export const SERVICES = [
  { k: 'M', t: 'Meetings', p: 'Focused offsites and board retreats in inspiring, distraction-free settings.',
    li: ['Boardroom & offsite retreats', 'Leadership summits', 'Team-building programmes'], cta: 'Plan a meeting',
    a: '#14305f', b: '#3d6fb0', c: '#f2b84b' },
  { k: 'I', t: 'Incentives', p: 'Reward-driven travel that motivates teams and strengthens loyalty.',
    li: ['Dealer & sales incentive trips', 'Curated luxury experiences', 'Gala dinners & awards nights'], cta: 'Design an incentive',
    a: '#5a1d3f', b: '#d0603f', c: '#f6c453' },
  { k: 'C', t: 'Conferences', p: 'Large-format conferences with full logistics, staging and delegate management.',
    li: ['Venue sourcing & AV production', 'Registration & delegate travel', 'Hybrid & live-streamed formats'], cta: 'Host a conference',
    a: '#0f4a43', b: '#3aa07a', c: '#9fd36a' },
  { k: 'E', t: 'Exhibitions', p: 'Trade shows and brand activations, from stand design to on-site support.',
    li: ['Stand design & fabrication', 'Group travel to global expos', 'Launch & roadshow events'], cta: 'Plan an exhibition',
    a: '#2c1b63', b: '#b2467f', c: '#f08a5d' },
]

export const VENUES = [
  { n: 'Dubai', tag: 'Conferences', p: 'World-class convention centres, desert galas and effortless connectivity.', pax: '2,000', days: '4–6', a: '#e0a800', b: '#0e6a73' },
  { n: 'Bali', tag: 'Incentives', p: 'Cliffside resorts and private-villa programmes that feel like a reward.', pax: '300', days: '4–5', a: '#0e9196', b: '#064a52' },
  { n: 'Singapore', tag: 'Exhibitions', p: 'Asia’s hub for trade shows, product launches and regional summits.', pax: '1,500', days: '3–5', a: '#4a7fb5', b: '#1a2a52' },
  { n: 'Goa', tag: 'Meetings', p: 'Beachside offsites and leadership retreats close to home.', pax: '400', days: '2–4', a: '#14a37f', b: '#0b3d56' },
  { n: 'Thailand', tag: 'Incentives', p: 'Island hopping, gala nights and great value for large groups.', pax: '800', days: '4–6', a: '#b85a7a', b: '#2a2050' },
  { n: 'Switzerland', tag: 'Meetings', p: 'Alpine boardroom retreats for executive-level programmes.', pax: '150', days: '3–5', a: '#3b8f6a', b: '#0d2f4d' },
]

export const CAPS = [
  { i: '✈', t: 'Group air & transfers', p: 'Negotiated fares, manifests and seamless ground logistics.' },
  { i: '◈', t: 'Venues & hotels', p: 'Contracted inventory and best-rate negotiation worldwide.' },
  { i: '✦', t: 'Production & AV', p: 'Staging, lighting, content and hybrid broadcast.' },
  { i: '☰', t: 'Registration & apps', p: 'Delegate portals, agendas and live event apps.' },
  { i: '❖', t: 'Gala & entertainment', p: 'Themed dinners, artists and signature moments.' },
  { i: '☾', t: 'On-ground team', p: 'Dedicated managers and 24/7 support throughout.' },
]

/* ------------------------------------------------------------------ */
/*  Scoped CSS – every selector is prefixed .mx- so it can't collide   */
/*  with the existing global stylesheet.                               */
/*                                                                     */
/*  Tokens (from t01 / t02):                                           */
/*    navy  #14213d   heading serif on paper                           */
/*    blue  #1f5c8f   card headings (t01)                              */
/*    red   #c0272d   underline accent (t01)                           */
/*    paper #fbf6e9   watercolour ground (t02)                         */
/* ------------------------------------------------------------------ */
export const CSS = `
.mx{--navy:#14213d;--blue:#1f5c8f;--red:#c0272d;--paper:#fbf6e9;--ink:#2b2f38;--line:#e3e1da;
  --serif:'Playfair Display','Libre Baskerville','Iowan Old Style',Georgia,serif;
  --sans:Poppins,'Segoe UI',system-ui,-apple-system,sans-serif;
  position:relative;color:var(--ink);font-family:var(--sans);padding:clamp(48px,7vw,88px) 0;overflow:hidden}
.mx .wrap{position:relative;z-index:1}

/* watercolour paper (t02) */
.mx-paper{background:
  radial-gradient(520px 340px at 4% 6%,rgba(120,190,200,.35),transparent 70%),
  radial-gradient(460px 300px at 96% 4%,rgba(236,190,120,.38),transparent 70%),
  radial-gradient(420px 300px at 92% 96%,rgba(226,140,170,.28),transparent 70%),
  radial-gradient(420px 280px at 6% 94%,rgba(150,170,220,.30),transparent 70%),
  var(--paper)}
/* clean soft ground (t01) */
.mx-soft{background:linear-gradient(180deg,#eef1f4,#e7ebef)}

/* headings */
.mx-head{text-align:center;margin:0 auto clamp(26px,4vw,44px);max-width:760px}
.mx-h{font-family:var(--serif);font-weight:800;text-transform:uppercase;letter-spacing:.01em;
  font-size:clamp(1.55rem,3.4vw,2.35rem);line-height:1.15;color:var(--navy);margin:0}
.mx-h em{font-style:normal;color:#2a6f97}
.mx-h.mx-blue{font-family:var(--sans);font-weight:700;color:var(--blue);font-size:clamp(1.4rem,3vw,2rem)}
.mx-h.mx-blue em{color:var(--blue)}
.mx-brush{display:block;width:min(260px,52%);height:7px;margin:14px auto 0;border-radius:6px;
  background:linear-gradient(90deg,#e0555d,#f0a04b,#e8d35a,#58b38a,#4a8fd0,#8a62c2);
  clip-path:polygon(0 40%,4% 10%,12% 35%,25% 0,40% 30%,55% 5%,70% 35%,85% 8%,100% 30%,97% 85%,85% 100%,70% 70%,55% 100%,40% 75%,25% 100%,10% 70%,3% 95%)}
.mx-bar{display:block;width:92px;height:4px;margin:12px auto 0;background:var(--red);border-radius:2px}
.mx-sub{margin:16px auto 0;font-size:.98rem;line-height:1.6;color:#4a4f5a;max-width:560px}

/* rail + arrows */
.mx-railw{position:relative}
.mx-rail{display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;
  padding:10px 4px 26px;outline-offset:4px;-webkit-overflow-scrolling:touch}
.mx-rail::-webkit-scrollbar{display:none}
.mx-ar{position:absolute;top:50%;transform:translateY(-60%);z-index:3;width:34px;height:64px;border:0;cursor:pointer;
  background:rgba(70,70,70,.62);color:#fff;font-size:30px;line-height:1;display:grid;place-items:center;transition:background .2s}
.mx-ar:hover{background:rgba(20,20,20,.85)}
.mx-ar:focus-visible{outline:3px solid var(--blue);outline-offset:2px}
.mx-ar.l{left:-6px;border-radius:4px 0 0 4px}.mx-ar.r{right:-6px;border-radius:0 4px 4px 0}
@media(max-width:700px){.mx-ar{display:none}}

/* photo slot (optional) */
.mx-ph{position:absolute;inset:0}
.mx-ph img,.mx-ph picture{width:100%;height:100%;object-fit:cover;display:block}

/* ---- Four ways: painted cards (t02) ---- */
.mx-pw{flex:0 0 clamp(248px,24vw,276px);scroll-snap-align:start;filter:drop-shadow(0 12px 14px rgba(25,25,70,.28))}
.mx-pc{position:relative;display:flex;flex-direction:column;justify-content:flex-end;min-height:440px;color:#fff;overflow:hidden;
  clip-path:polygon(0 3%,5% 1.5%,13% 3%,23% 1%,35% 2.8%,47% .8%,59% 2.4%,71% .6%,83% 2.6%,93% 1.2%,100% 2.6%,100% 97.4%,93% 99%,82% 97.6%,68% 99.4%,54% 97.8%,40% 99.2%,26% 97.6%,12% 99%,0 97.4%);
  background:
    radial-gradient(150px 130px at 78% 14%,var(--c),transparent 70%),
    radial-gradient(180px 150px at 12% 30%,var(--b),transparent 72%),
    radial-gradient(220px 200px at 70% 55%,color-mix(in srgb,var(--b) 70%,#fff),transparent 75%),
    var(--a)}
.mx-art{position:absolute;inset:0}
.mx-art::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,14,40,0) 18%,rgba(10,14,40,.55) 52%,rgba(10,14,40,.92) 100%)}
.mx-letter{position:absolute;top:6%;right:10%;font-family:var(--serif);font-style:italic;font-weight:700;font-size:7.5rem;line-height:1;color:rgba(255,255,255,.2);pointer-events:none}
.mx-pcin{position:relative;z-index:2;padding:0 22px 30px}
.mx-pcin h3{font-family:var(--serif);font-weight:800;font-size:1.65rem;line-height:1.1;margin:0 0 10px;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.45)}
.mx-pcin p{margin:0 0 12px;font-size:.84rem;line-height:1.55;color:rgba(255,255,255,.88)}
.mx-pcin ul{list-style:none;margin:0 0 16px;padding:0;display:grid;gap:5px;font-size:.8rem;color:rgba(255,255,255,.92)}
.mx-pcin li{position:relative;padding-left:15px}
.mx-pcin li::before{content:"";position:absolute;left:0;top:.5em;width:6px;height:6px;background:#f6c453;transform:rotate(45deg)}
.mx-pcin a{font-family:var(--serif);font-weight:600;font-size:1rem;color:#fff;text-decoration:none;
  border-bottom:2px solid rgba(255,255,255,.45);padding-bottom:2px;transition:border-color .2s,color .2s}
.mx-pcin a:hover,.mx-pcin a:focus-visible{color:#f6c453;border-color:#f6c453;outline:none}

/* ---- Venues: light carousel cards (t01) ---- */
.mx-vc{flex:0 0 clamp(250px,26vw,284px);scroll-snap-align:start;background:#fff;border:1px solid var(--line);border-radius:14px;
  padding:9px 9px 18px;display:flex;flex-direction:column;box-shadow:0 1px 2px rgba(20,33,61,.05);transition:box-shadow .25s,transform .25s}
.mx-vc:hover{box-shadow:0 10px 24px rgba(20,33,61,.12);transform:translateY(-3px)}
.mx-vimg{position:relative;aspect-ratio:16/10;border-radius:10px;overflow:hidden;
  background:
    radial-gradient(120px 90px at 82% 18%,rgba(255,255,255,.4),transparent 70%),
    linear-gradient(135deg,var(--a),var(--b))}
.mx-city{position:absolute;left:10px;bottom:-6px;font-family:var(--serif);font-style:italic;font-size:2.6rem;line-height:1;color:rgba(255,255,255,.4);pointer-events:none;white-space:nowrap}
.mx-tag{position:absolute;top:10px;left:10px;z-index:2;background:rgba(10,20,40,.55);backdrop-filter:blur(4px);color:#fff;font-size:.72rem;font-weight:500;padding:4px 11px;border-radius:999px}
.mx-vc h3{margin:16px 12px 8px;text-align:center;font-weight:700;font-size:.98rem;letter-spacing:.02em;text-transform:uppercase;color:var(--blue)}
.mx-vc p{margin:0 14px;font-size:.9rem;line-height:1.6;color:var(--ink);flex:1}
.mx-meta{display:flex;justify-content:center;gap:22px;margin:16px 12px 0;padding-top:12px;border-top:1px solid var(--line);font-size:.82rem;color:#6a707c}
.mx-meta b{color:var(--navy);font-weight:700}

/* ---- Capabilities: light grid (t01) ---- */
.mx-caps{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.mx-cc{background:rgba(255,255,255,.86);border:1px solid var(--line);border-radius:14px;padding:26px 22px 24px;text-align:center;
  backdrop-filter:blur(2px);transition:box-shadow .25s,transform .25s}
.mx-cc:hover{box-shadow:0 10px 24px rgba(20,33,61,.12);transform:translateY(-3px)}
.mx-cc i{display:grid;place-items:center;width:52px;height:52px;margin:0 auto 14px;border-radius:50%;font-style:normal;font-size:1.3rem;
  color:var(--blue);background:#e8f0f7;border:2px solid #cfe0ee}
.mx-cc h3{margin:0 0 8px;font-weight:700;font-size:.98rem;letter-spacing:.02em;text-transform:uppercase;color:var(--blue)}
.mx-cc p{margin:0;font-size:.9rem;line-height:1.6;color:var(--ink)}
@media(max-width:900px){.mx-caps{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.mx-caps{grid-template-columns:1fr}}

@media(prefers-reduced-motion:reduce){.mx-vc,.mx-cc,.mx-pcin a{transition:none}.mx-vc:hover,.mx-cc:hover{transform:none}.mx-rail{scroll-behavior:auto}}

/* ------------------------------------------------------------------ */
/*  Dark theme – mirrors the site's --bg / --card / --line tokens      */
/* ------------------------------------------------------------------ */
[data-theme=dark] .mx{--navy:#eaf6f6;--blue:#82e9ec;--red:#e0555d;--paper:#08191c;--ink:#c6dbdb;--line:rgba(255,255,255,.12)}
[data-theme=dark] .mx-paper{background:
  radial-gradient(520px 340px at 4% 6%,rgba(14,145,150,.20),transparent 70%),
  radial-gradient(460px 300px at 96% 4%,rgba(255,198,0,.12),transparent 70%),
  radial-gradient(420px 300px at 92% 96%,rgba(226,140,170,.10),transparent 70%),
  radial-gradient(420px 280px at 6% 94%,rgba(80,110,180,.14),transparent 70%),
  var(--paper)}
[data-theme=dark] .mx-soft{background:linear-gradient(180deg,#08191c,#051315)}
[data-theme=dark] .mx-sub{color:#9fb4b6}
[data-theme=dark] .mx-h em,[data-theme=dark] .mx-h.mx-blue{color:#82e9ec}
[data-theme=dark] .mx-vc{background:rgba(255,255,255,.045);border-color:var(--line);box-shadow:0 1px 2px rgba(0,0,0,.3)}
[data-theme=dark] .mx-vc:hover{box-shadow:0 12px 28px rgba(0,0,0,.5)}
[data-theme=dark] .mx-vc h3{color:#82e9ec}
[data-theme=dark] .mx-meta{color:#8fa9ab}
[data-theme=dark] .mx-meta b{color:#eaf6f6}
[data-theme=dark] .mx-cc{background:rgba(255,255,255,.045);border-color:var(--line)}
[data-theme=dark] .mx-cc:hover{box-shadow:0 12px 28px rgba(0,0,0,.5)}
[data-theme=dark] .mx-cc h3{color:#82e9ec}
[data-theme=dark] .mx-cc i{background:rgba(130,233,236,.10);border-color:rgba(130,233,236,.24);color:#82e9ec}
`