import { BRAND, waLink } from '../data/data.js'

export default function Contact() {
  return (
    <footer id="contact" className="section contact">
      <div>
        <h2>Come say hello</h2>
        <p className="lead">Ask about sizing, styling or an order.</p>
        <a className="btn" href={waLink(`Hello ${BRAND.name}, I have a question.`)} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
      </div>
      <address>
        <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
        <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`}>{BRAND.phone}</a>
        <span>{BRAND.address}</span>
        <span>{BRAND.hours}</span>
        <div className="socials">
          {BRAND.socials.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>)}
        </div>
      </address>
      <small>© {new Date().getFullYear()} {BRAND.name}</small>
    </footer>
  )
}
