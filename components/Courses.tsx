import type { Course, Event } from '@/lib/types'

function formatDate(dateStr: string) {
  const d = new Date(dateStr + 'T12:00:00')
  return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(price)
}

export default function Courses({ courses, events }: { courses: Course[]; events: Event[] }) {
  return (
    <>
      <style>{`
        .courses-section { padding: 6rem 5rem; background: #e8d8b8; }
        .course-event-row {
          padding: 1.2rem 3rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
          border-top: 1px solid rgba(92,61,30,0.08);
        }
        .course-body { padding: 3rem; }
        @media (max-width: 768px) {
          .courses-section { padding: 3.5rem 1.5rem !important; }
          .course-body { padding: 1.5rem !important; }
          .course-event-row { padding: 1.2rem 1.5rem !important; flex-direction: column; align-items: flex-start !important; }
          .event-actions { width: 100%; display: flex; justify-content: space-between; align-items: center; }
        }
      `}</style>
      <section id="courses" className="courses-section">
        <div style={{ marginBottom: '3rem' }}>
          <p style={{ fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#c9572a', marginBottom: '1rem', fontWeight: 500 }}>Current Offerings</p>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2rem, 3.5vw, 3.2rem)', fontWeight: 300, lineHeight: 1.15, color: '#1a2640' }}>
            Continuing Education <em style={{ fontStyle: 'italic', color: '#5c3d1e' }}>Courses</em>
          </h2>
        </div>

        {courses.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem', border: '1px dashed rgba(92,61,30,0.25)' }}>
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.2rem', fontStyle: 'italic', color: '#7a6a58' }}>Courses coming soon.</p>
          </div>
        )}

        {courses.map(course => {
          const courseEvents = events.filter(e => e.course_id === course.id)
          // Courses saved before the approval field existed count as approved.
          const approved = course.ncbtmb_approved !== false
          return (
            <div key={course.id} style={{ background: '#f5edd8', border: '1px solid rgba(92,61,30,0.15)', marginBottom: '2rem', overflow: 'hidden' }}>
              <div className="course-body">
                <span style={{ display: 'inline-block', background: approved ? '#c9572a' : '#5c3d1e', color: 'white', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', padding: '0.3rem 0.8rem', marginBottom: '1.2rem' }}>
                  {approved ? `NCBTMB Approved · ${course.ce_hours} CE Hours` : 'NCBTMB Approval Pending'}
                </span>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.4rem, 3vw, 1.9rem)', fontWeight: 400, lineHeight: 1.2, color: '#1a2640', marginBottom: '0.5rem' }}>
                  {course.page_url ? (
                    <a href={course.page_url} style={{ color: 'inherit', textDecoration: 'none' }}>{course.title}</a>
                  ) : course.title}
                </h3>
                {course.subtitle && (
                  <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', fontStyle: 'italic', color: '#5c3d1e', marginBottom: '1.2rem' }}>{course.subtitle}</p>
                )}
                <p style={{ fontSize: '0.9rem', lineHeight: 1.85, color: '#7a6a58', marginBottom: course.page_url ? '1rem' : '2rem' }}>{course.description}</p>
                {course.page_url && (
                  <a href={course.page_url} style={{ display: 'inline-block', marginBottom: '2rem', padding: '0.75rem 1.5rem', fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#c9572a', fontWeight: 500, textDecoration: 'none', border: '1px solid #c9572a' }}>
                    View Course Details →
                  </a>
                )}

                <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                  {[['Format', course.format], ['Audience', course.audience], [approved ? 'CE Hours' : 'Course Hours', String(course.ce_hours)]].map(([label, val]) => (
                    <div key={label}>
                      <div style={{ fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c9572a', fontWeight: 500, marginBottom: '0.2rem' }}>{label}</div>
                      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', color: '#1a2640' }}>{val}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upcoming Events */}
              <div style={{ borderTop: '1px solid rgba(92,61,30,0.12)', background: 'rgba(26,38,64,0.03)' }}>
                <div style={{ padding: '1.2rem 1.5rem 0.5rem' }}>
                  <p style={{ fontSize: '0.62rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#1a2640', fontWeight: 500 }}>Upcoming Dates</p>
                </div>
                {courseEvents.length === 0 ? (
                  <div style={{ padding: '1rem 1.5rem 2rem' }}>
                    {course.interest_url ? (
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem', flexWrap: 'wrap' }}>
                        <p style={{ fontSize: '0.9rem', fontStyle: 'italic', color: '#7a6a58', fontFamily: 'Cormorant Garamond, serif' }}>Dates coming soon. Join the list to hear first.</p>
                        <a href={course.interest_url} target="_blank" rel="noopener noreferrer" style={{
                          padding: '0.75rem 1.5rem', background: '#c9572a', color: 'white',
                          textDecoration: 'none', fontSize: '0.68rem', letterSpacing: '0.15em',
                          textTransform: 'uppercase', fontWeight: 500, whiteSpace: 'nowrap',
                        }}
                          onMouseEnter={e => (e.currentTarget.style.background = '#b84a20')}
                          onMouseLeave={e => (e.currentTarget.style.background = '#c9572a')}
                        >
                          Join the Interest List
                        </a>
                      </div>
                    ) : (
                      <p style={{ fontSize: '0.9rem', fontStyle: 'italic', color: '#7a6a58', fontFamily: 'Cormorant Garamond, serif' }}>No upcoming dates scheduled. Contact us to express interest.</p>
                    )}
                  </div>
                ) : (
                  courseEvents.map(event => (
                    <div key={event.id} className="course-event-row">
                      <div style={{ flex: 1 }}>
                        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', color: '#1a2640', fontWeight: 400 }}>
                          {event.location_name} · {event.location_city}, {event.location_state}
                        </div>
                        <div style={{ fontSize: '0.82rem', color: '#7a6a58', marginTop: '0.2rem' }}>
                          {formatDate(event.date)}
                          {event.spots_remaining !== null && (
                            <span style={{ marginLeft: '1rem', color: event.spots_remaining <= 3 ? '#c9572a' : '#7a6a58' }}>
                              {event.spots_remaining <= 3 ? `⚡ Only ${event.spots_remaining} spots left` : `${event.spots_remaining} spots available`}
                            </span>
                          )}
                        </div>
                        {event.notes && <div style={{ fontSize: '0.78rem', color: '#7a6a58', marginTop: '0.2rem', fontStyle: 'italic' }}>{event.notes}</div>}
                      </div>
                      <div className="event-actions" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexShrink: 0 }}>
                        <div>
                          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem', color: '#1a2640', lineHeight: 1 }}>{formatPrice(event.price)}</div>
                          <div style={{ fontSize: '0.6rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#7a6a58' }}>per person</div>
                        </div>
                        <a href={event.booking_url || '#contact'} target="_blank" rel="noopener noreferrer" style={{
                          padding: '0.75rem 1.5rem', background: '#c9572a', color: 'white',
                          textDecoration: 'none', fontSize: '0.68rem', letterSpacing: '0.15em',
                          textTransform: 'uppercase', fontWeight: 500, whiteSpace: 'nowrap',
                        }}
                          onMouseEnter={e => (e.currentTarget.style.background = '#b84a20')}
                          onMouseLeave={e => (e.currentTarget.style.background = '#c9572a')}
                        >
                          Enroll
                        </a>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )
        })}

        <div style={{ textAlign: 'center', marginTop: '3rem', padding: '2rem', border: '1px dashed rgba(92,61,30,0.25)' }}>
          <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', fontStyle: 'italic', color: '#7a6a58' }}>
            More courses are in development. Contact us to be notified of new offerings.
          </p>
        </div>
      </section>
    </>
  )
}
