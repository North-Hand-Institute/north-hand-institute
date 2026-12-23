'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import type { Course, Event } from '@/lib/types'
import Footer from '@/components/Footer'

// The Fasciatsu row in the courses table. Dates, prices and the interest
// list link all come from the admin page, so nothing here needs editing
// when a class is scheduled.
const COURSE_ID = '645cdb2d-18ea-4ccc-a38f-050443434793'
const FALLBACK_INTEREST_URL = 'https://preview.mailerlite.io/forms/2848783/206486106250676204/share'

const TECHNIQUES = [
  {
    name: 'Meridian-line stretching',
    text: 'The client is placed in a meridian stretch position, which takes up the slack along the whole line. Gentle stretching then works the full chain instead of one spot.',
  },
  {
    name: 'Traction',
    text: 'Sustained, gentle traction along the line lengthens the tissue from end to end, reaching restrictions that sit far from the joint that feels stuck.',
  },
  {
    name: 'Pin and stretch',
    text: 'The therapist pins a point of restriction on the line and moves the limb through its range, then reassesses so both therapist and client feel the change.',
  },
]

const OUTCOMES = [
  'Integrate myofascial shiatsu along the meridian stretch positions into your clinical practice.',
  'Assess fascial restriction along a meridian line and choose the right technique: meridian-line stretching, traction, or pin and stretch.',
  'Deliver a safe, complete Fasciatsu session in the supine, side-lying, and prone positions.',
]

const SECTIONS = [
  { hours: '3 hrs', title: 'Foundations', text: 'The structure of fascia and how it responds to load, the meridian pathways as lines of fascial tension, and the three techniques with their indications and contraindications.' },
  { hours: '3 hrs', title: 'Supine upper body', text: 'The six arm meridians: locating them, palpating restriction, stretching and traction of the arm, and pin and stretch through the chest, shoulder, and neck.' },
  { hours: '3 hrs', title: 'Supine lower body', text: 'The Stomach, Spleen, Liver, and Kidney meridians of the leg: stretching, traction, and pin and stretch, with range of motion measured before and after.' },
  { hours: '2 hrs', title: 'Side-lying', text: 'Safe positioning and draping, the Gall Bladder meridian, and pin and stretch of the hip and shoulder girdle.' },
  { hours: '2 hrs', title: 'Prone', text: 'The Bladder meridian and the posterior lines: stretching, traction, and pin and stretch.' },
  { hours: '2 hrs', title: 'Integrated trade', text: 'Each participant gives and receives a complete Fasciatsu session in clinical sequence, then reassesses, adapts, and documents it.' },
]

const DETAILS: [string, string][] = [
  ['CE Hours', '15, NCBTMB approved'],
  ['Format', 'Live, in person, hands-on table work'],
  ['Schedule', 'Two days, 7.5 hours each'],
  ['Audience', 'Licensed massage therapists'],
  ['Prerequisites', 'None. Open to any LMT'],
  ['Assessment', 'Practical skills assessment'],
  ['Instructor', 'Michael Corcoran, LMT'],
  ['Provider', 'North Hand Institute of Massage Education, NCBTMB Approved Provider #1003193'],
]

function formatDate(dateStr: string) {
  const d = new Date(dateStr + 'T12:00:00')
  return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(price)
}

export default function FasciatsuPage() {
  const [course, setCourse] = useState<Course | null>(null)
  const [events, setEvents] = useState<Event[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    async function load() {
      // If the database can't be reached, fall back to the interest list
      // instead of leaving "Loading dates…" on screen.
      try {
        const today = new Date().toISOString().slice(0, 10)
        const [{ data: courseData }, { data: eventData }] = await Promise.all([
          supabase.from('courses').select('*').eq('id', COURSE_ID).maybeSingle(),
          supabase.from('events').select('*').eq('course_id', COURSE_ID).eq('active', true).gte('date', today).order('date'),
        ])
        setCourse(courseData || null)
        setEvents(eventData || [])
      } catch {
        setEvents([])
      } finally {
        setLoaded(true)
      }
    }
    load()
    // Don't wait forever on a slow connection.
    const timer = setTimeout(() => setLoaded(true), 5000)
    return () => clearTimeout(timer)
  }, [])

  const interestUrl = course?.interest_url || FALLBACK_INTEREST_URL
  const hasDates = events.length > 0

  return (
    <>
      <style>{`
        .fz-wrap { max-width: 960px; margin: 0 auto; }
        .fz-section { padding: 4.5rem 2rem; }
        .fz-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.2rem; }
        .fz-details { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.6rem 2.5rem; }
        .fz-section-row { display: grid; grid-template-columns: 5.5rem 1fr; gap: 1.5rem; padding: 1.4rem 0; border-top: 1px solid rgba(92,61,30,0.15); }
        .fz-event { display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; padding: 1.3rem 1.6rem; background: #f5edd8; border: 1px solid rgba(92,61,30,0.15); }
        @media (max-width: 768px) {
          .fz-section { padding: 3rem 1.4rem; }
          .fz-grid-3 { grid-template-columns: 1fr; }
          .fz-details { grid-template-columns: 1fr; gap: 1.2rem; }
          .fz-section-row { grid-template-columns: 1fr; gap: 0.3rem; }
          .fz-event { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <main style={{ backgroundColor: 'var(--cream)', color: 'var(--text)' }}>
        {/* Top bar */}
        <div style={{ borderBottom: '1px solid rgba(92,61,30,0.15)', padding: '1.25rem 1.5rem' }}>
          <div className="fz-wrap">
            <Link href="/#courses" style={eyebrowLink}>&larr; North Hand Institute</Link>
          </div>
        </div>

        {/* Header */}
        <section style={{ backgroundColor: 'var(--navy)', color: 'var(--cream)', padding: '4rem 2rem 3.5rem' }}>
          <div className="fz-wrap">
            <span style={{ display: 'inline-block', background: 'var(--persimmon)', color: '#fff', fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', padding: '0.35rem 0.85rem', fontWeight: 500 }}>
              NCBTMB Approved · 15 CE Hours
            </span>
            <h1 className="font-display" style={{ fontSize: 'clamp(2.6rem, 6vw, 4rem)', fontWeight: 400, lineHeight: 1.05, margin: '1.2rem 0 0' }}>
              Fasciatsu
            </h1>
            <p className="font-display" style={{ fontSize: 'clamp(1.3rem, 2.6vw, 1.75rem)', fontStyle: 'italic', fontWeight: 300, color: 'var(--parchment)', margin: '0.4rem 0 0' }}>
              Myofascial Shiatsu
            </p>
            <p style={{ maxWidth: '620px', fontSize: '1rem', lineHeight: 1.8, color: 'rgba(245,237,216,0.85)', margin: '1.6rem 0 0' }}>
              Work the whole line, not just the spot. Fasciatsu uses the shiatsu meridian stretch positions to reach restriction along a continuous line of fascial tension, on the massage table.
            </p>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginTop: '1.8rem', fontSize: '0.82rem' }}>
              <span style={pill}>15 CE Hours</span>
              <span style={pill}>Two Days</span>
              <span style={pill}>Hands-On Table Work</span>
              <span style={pill}>Open to Any LMT</span>
            </div>
            <div style={{ marginTop: '2.2rem' }}>
              {hasDates ? (
                <a href="#dates" style={primaryButton}>See Class Dates</a>
              ) : (
                <a href={interestUrl} target="_blank" rel="noopener noreferrer" style={primaryButton}>Join the Interest List</a>
              )}
            </div>
          </div>
        </section>

        {/* What it is */}
        <section className="fz-section">
          <div className="fz-wrap" style={{ maxWidth: '760px' }}>
            <p style={eyebrow}>The Method</p>
            <h2 className="font-display" style={h2}>What Fasciatsu is</h2>
            <p style={body}>
              Fasciatsu is a structured method of myofascial shiatsu. The client is placed in a shiatsu meridian stretch position, which takes up the slack along a continuous line of fascial tension. The therapist then applies gentle traction or pin and stretch along that line.
            </p>
            <p style={body}>
              A range-of-motion restriction often sits somewhere along the line, not only at the joint that feels stuck. Working the whole chain lets you find it and address it, and both you and your client can feel the difference when you reassess.
            </p>
            <p style={body}>
              Unlike traditional shiatsu, Fasciatsu is done on the massage table, so it fits straight into the sessions you already give.
            </p>
          </div>
        </section>

        {/* Techniques */}
        <section className="fz-section" style={{ background: 'var(--parchment)' }}>
          <div className="fz-wrap">
            <p style={eyebrow}>Three Core Techniques</p>
            <h2 className="font-display" style={{ ...h2, marginBottom: '2rem' }}>What you&rsquo;ll learn to do</h2>
            <div className="fz-grid-3">
              {TECHNIQUES.map((t, i) => (
                <div key={t.name} style={{ background: 'var(--cream)', border: '1px solid rgba(92,61,30,0.15)', padding: '1.8rem 1.6rem' }}>
                  <div className="font-display" style={{ fontSize: '2rem', color: 'var(--persimmon)', lineHeight: 1 }}>{i + 1}</div>
                  <h3 className="font-display" style={{ fontSize: '1.35rem', fontWeight: 400, color: 'var(--navy)', margin: '0.7rem 0 0.6rem' }}>{t.name}</h3>
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.75, color: 'var(--light-text)', margin: 0 }}>{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Outcomes */}
        <section className="fz-section">
          <div className="fz-wrap" style={{ maxWidth: '760px' }}>
            <p style={eyebrow}>Learning Outcomes</p>
            <h2 className="font-display" style={h2}>By the end of the course, you&rsquo;ll be able to</h2>
            <ol style={{ listStyle: 'none', padding: 0, margin: '1.5rem 0 0' }}>
              {OUTCOMES.map((o, i) => (
                <li key={i} style={{ display: 'flex', gap: '1.1rem', alignItems: 'flex-start', padding: '1rem 0', borderTop: '1px solid rgba(92,61,30,0.15)' }}>
                  <span style={{ flexShrink: 0, width: '2rem', height: '2rem', borderRadius: '50%', background: 'var(--persimmon)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 500 }}>{i + 1}</span>
                  <span style={{ fontSize: '1rem', lineHeight: 1.7, color: 'var(--text)', paddingTop: '0.15rem' }}>{o}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Course flow */}
        <section className="fz-section" style={{ background: 'var(--parchment)' }}>
          <div className="fz-wrap" style={{ maxWidth: '760px' }}>
            <p style={eyebrow}>Course Outline</p>
            <h2 className="font-display" style={{ ...h2, marginBottom: '1.2rem' }}>How the two days run</h2>
            <p style={{ ...body, marginBottom: '1.5rem' }}>
              The table work is organized by body region, the way you&rsquo;ll use it in practice. Every section starts with why the stretch position matters, then moves to demonstration and supervised hands-on practice.
            </p>
            {SECTIONS.map((s) => (
              <div key={s.title} className="fz-section-row">
                <div style={{ fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--persimmon)', fontWeight: 500, paddingTop: '0.35rem' }}>{s.hours}</div>
                <div>
                  <h3 className="font-display" style={{ fontSize: '1.3rem', fontWeight: 400, color: 'var(--navy)', margin: '0 0 0.35rem' }}>{s.title}</h3>
                  <p style={{ fontSize: '0.92rem', lineHeight: 1.7, color: 'var(--light-text)', margin: 0 }}>{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Details */}
        <section className="fz-section">
          <div className="fz-wrap" style={{ maxWidth: '760px' }}>
            <p style={eyebrow}>Course Details</p>
            <h2 className="font-display" style={{ ...h2, marginBottom: '2rem' }}>At a glance</h2>
            <div className="fz-details">
              {DETAILS.map(([label, value]) => (
                <div key={label}>
                  <div style={{ fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--persimmon)', fontWeight: 500, marginBottom: '0.3rem' }}>{label}</div>
                  <div className="font-display" style={{ fontSize: '1.15rem', color: 'var(--navy)', lineHeight: 1.4 }}>{value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dates / interest */}
        <section id="dates" className="fz-section" style={{ background: 'var(--navy)', color: 'var(--cream)' }}>
          <div className="fz-wrap" style={{ maxWidth: '760px', textAlign: hasDates ? 'left' : 'center' }}>
            <p style={{ ...eyebrow, color: 'var(--gold)' }}>Upcoming Classes</p>
            {!loaded ? (
              <p className="font-display" style={{ fontSize: '1.2rem', fontStyle: 'italic', color: 'var(--parchment)' }}>Loading dates…</p>
            ) : hasDates ? (
              <>
                <h2 className="font-display" style={{ ...h2, color: 'var(--cream)', marginBottom: '1.8rem' }}>Reserve your spot</h2>
                <div style={{ display: 'grid', gap: '0.9rem' }}>
                  {events.map((e) => (
                    <div key={e.id} className="fz-event" style={{ color: 'var(--text)' }}>
                      <div>
                        <div className="font-display" style={{ fontSize: '1.25rem', color: 'var(--navy)' }}>{formatDate(e.date)}</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--light-text)', marginTop: '0.2rem' }}>
                          {e.location_name}{e.location_city ? `, ${e.location_city}` : ''}{e.location_state ? `, ${e.location_state}` : ''}
                        </div>
                        {e.notes && <div style={{ fontSize: '0.8rem', color: 'var(--light-text)', marginTop: '0.3rem', fontStyle: 'italic' }}>{e.notes}</div>}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                        {e.price > 0 && <span className="font-display" style={{ fontSize: '1.3rem', color: 'var(--navy)' }}>{formatPrice(e.price)}</span>}
                        {e.booking_url && (
                          <a href={e.booking_url} target="_blank" rel="noopener noreferrer" style={primaryButton}>Enroll</a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <p style={{ fontSize: '0.9rem', color: 'rgba(245,237,216,0.75)', marginTop: '1.6rem' }}>
                  Can&rsquo;t make these dates?{' '}
                  <a href={interestUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--gold)' }}>Join the interest list</a> to hear about the next class.
                </p>
              </>
            ) : (
              <>
                <h2 className="font-display" style={{ ...h2, color: 'var(--cream)' }}>First class dates coming soon</h2>
                <p style={{ fontSize: '1rem', lineHeight: 1.8, color: 'rgba(245,237,216,0.85)', margin: '0 auto 2rem', maxWidth: '520px' }}>
                  Interest list members get the dates, and the first chance to register, before anyone else.
                </p>
                <a href={interestUrl} target="_blank" rel="noopener noreferrer" style={primaryButton}>Join the Interest List</a>
              </>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

const eyebrowLink: React.CSSProperties = {
  fontSize: '0.8rem',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: 'var(--navy)',
  textDecoration: 'none',
}

const eyebrow: React.CSSProperties = {
  fontSize: '0.65rem',
  letterSpacing: '0.3em',
  textTransform: 'uppercase',
  color: 'var(--persimmon)',
  fontWeight: 500,
  margin: '0 0 0.8rem',
}

const h2: React.CSSProperties = {
  fontSize: 'clamp(1.8rem, 3.4vw, 2.6rem)',
  fontWeight: 300,
  lineHeight: 1.15,
  color: 'var(--navy)',
  margin: '0 0 1.2rem',
}

const body: React.CSSProperties = {
  fontSize: '1rem',
  lineHeight: 1.85,
  color: 'var(--brown)',
  margin: '0 0 1.1rem',
}

const pill: React.CSSProperties = {
  backgroundColor: 'rgba(245,237,216,0.12)',
  border: '1px solid rgba(245,237,216,0.3)',
  borderRadius: '999px',
  padding: '0.35rem 0.9rem',
}

const primaryButton: React.CSSProperties = {
  display: 'inline-block',
  background: 'var(--persimmon)',
  color: '#fff',
  fontSize: '0.72rem',
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  fontWeight: 500,
  padding: '0.95rem 1.9rem',
  textDecoration: 'none',
}
