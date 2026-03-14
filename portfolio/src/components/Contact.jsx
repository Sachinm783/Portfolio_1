import { motion } from 'framer-motion'
import { useState } from 'react'
import { PERSONAL } from '../data'
import useScrollAnimation from '../hooks/useScrollAnimation'
import SectionHeader from './SectionHeader'

function ContactLink({ icon, label, value, href }) {
  const [hovered, setHovered] = useState(false)

  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: '16px',
        padding: '20px',
        background: 'var(--glass)',
        border: `1px solid ${hovered ? 'var(--border2)' : 'var(--border)'}`,
        textDecoration: 'none',
        transition: 'all 0.3s',
        transform: hovered ? 'translateX(4px)' : 'translateX(0)',
        color: 'var(--text)',
      }}
    >
      <div style={{
        width: '44px', height: '44px',
        border: '1px solid var(--border2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '16px', flexShrink: 0,
        fontFamily: "'Share Tech Mono', monospace",
        color: 'var(--cyan)',
      }}>
        {icon}
      </div>
      <div>
        <span style={{
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: '11px', color: 'var(--text2)',
          letterSpacing: '2px', display: 'block', marginBottom: '2px',
        }}>
          {label}
        </span>
        <span style={{ fontSize: '14px', color: 'var(--cyan)' }}>{value}</span>
      </div>
    </a>
  )
}

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation()
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const formatLinkLabel = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  const inputStyle = {
    background: 'var(--glass)',
    border: '1px solid var(--border)',
    color: 'var(--text)',
    padding: '12px 16px',
    fontFamily: "'Rajdhani', sans-serif",
    fontSize: '15px',
    outline: 'none',
    transition: 'border-color 0.3s',
    width: '100%',
  }

  return (
    <section
      id="contact"
      style={{
        position: 'relative', zIndex: 1,
        padding: '80px 40px',
        background: 'rgba(10,22,40,0.5)',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <SectionHeader label="Connect" title="Get In" accent="Touch" />

        <div
          ref={ref}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '48px',
          }}
        >
          {/* Contact links */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
          >
            <ContactLink icon="@" label="EMAIL" value={PERSONAL.email} href={`mailto:${PERSONAL.email}`} />
            <ContactLink
              icon="in"
              label="LINKEDIN"
              value={formatLinkLabel(PERSONAL.linkedin)}
              href={PERSONAL.linkedin}
            />
            <ContactLink
              icon="gh"
              label="GITHUB"
              value={formatLinkLabel(PERSONAL.github)}
              href={PERSONAL.github}
            />

            <div style={{
              padding: '20px', background: 'var(--glass)',
              border: '1px solid var(--border)',
            }}>
              <p style={{
                color: 'var(--text2)', fontSize: '13px',
                fontFamily: "'Share Tech Mono', monospace", lineHeight: 1.7,
              }}>
                <span style={{ color: 'var(--green)' }}>&gt;</span> Open to full-time roles, internships, and research collaborations in AI/ML and Full Stack development.
                <br /><br />
                <span style={{ color: 'var(--green)' }}>&gt;</span> Response time:{' '}
                <span style={{ color: 'var(--cyan)' }}>within 24 hours</span>
              </p>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            {[
              { key: 'name', label: '// YOUR_NAME', type: 'text', placeholder: 'Enter your name' },
              { key: 'email', label: '// YOUR_EMAIL', type: 'email', placeholder: 'Enter your email' },
            ].map(field => (
              <div key={field.key} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{
                  fontFamily: "'Share Tech Mono', monospace",
                  fontSize: '11px', color: 'var(--text2)', letterSpacing: '2px',
                }}>
                  {field.label}
                </label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={form[field.key]}
                  onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                  required
                  style={inputStyle}
                  onFocus={e => { e.target.style.borderColor = 'var(--border2)' }}
                  onBlur={e => { e.target.style.borderColor = 'var(--border)' }}
                />
              </div>
            ))}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: '11px', color: 'var(--text2)', letterSpacing: '2px',
              }}>
                // MESSAGE
              </label>
              <textarea
                placeholder="What would you like to discuss?"
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                required
                rows={5}
                style={{ ...inputStyle, resize: 'vertical' }}
                onFocus={e => { e.target.style.borderColor = 'var(--border2)' }}
                onBlur={e => { e.target.style.borderColor = 'var(--border)' }}
              />
            </div>

            <button
              type="submit"
              style={{
                padding: '14px 32px',
                background: sent
                  ? 'linear-gradient(135deg, rgba(0,255,136,0.1), rgba(0,255,136,0.05))'
                  : 'linear-gradient(135deg, rgba(0,245,255,0.1), rgba(191,0,255,0.1))',
                border: `1px solid ${sent ? 'var(--green)' : 'var(--cyan)'}`,
                color: sent ? 'var(--green)' : 'var(--cyan)',
                fontFamily: "'Rajdhani', sans-serif",
                fontSize: '15px', fontWeight: 700,
                letterSpacing: '2px', textTransform: 'uppercase',
                cursor: 'pointer', transition: 'all 0.3s', width: '100%',
              }}
            >
              {sent ? '✓ MESSAGE TRANSMITTED' : '📨  TRANSMIT MESSAGE'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
