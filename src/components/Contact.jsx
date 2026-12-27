import { useRef, useState } from 'react'
import { sendForm } from '@emailjs/browser'
import envelope from '../assets/icons/envelope-solid.svg'
import pin from '../assets/icons/location-dot.svg'
import plane from '../assets/icons/paper-plane.svg'
import { emailAddress } from '../data/contact'
import Icon from './Icon'
import SocialLinks from './SocialLinks'
import '../styles/contact.css'

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim()
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim()
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim()
const configured = Boolean(serviceId && templateId && publicKey)

function logEmailError(error, form) {
  const status = typeof error?.status === 'number' ? error.status : null
  let text = typeof error?.text === 'string' ? error.text : ''

  if (text) {
    // Providers can echo an address, a submitted value, or an ID in an error.
    const sensitive = [serviceId, templateId, publicKey, ...new FormData(form).values()]
    for (const value of sensitive) {
      const trimmed = value.trim()
      if (trimmed) text = text.replaceAll(trimmed, '[redacted]')
    }
    text = text.replace(/[^\s<>@]+@[^\s<>@]+/g, '[redacted]')
  } else if (error instanceof TypeError) {
    text = 'No HTTP response. Check the Network panel for a failed or blocked request.'
  } else {
    text = 'No response text. Check whether send-form appears in the Network panel.'
  }

  console.error('[EmailJS] sendForm failed', { status, text })
}

function ContactForm() {
  const [status, setStatus] = useState('idle')
  const inFlight = useRef(false)
  const sending = status === 'sending'

  function handleInput(event) {
    const field = event.target
    const spacesOnly = field.value && !field.value.trim()
    field.setCustomValidity(spacesOnly ? 'Please enter more than just spaces.' : '')
    if (!inFlight.current) setStatus('idle')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!configured || inFlight.current) return

    const form = event.currentTarget
    if (!form.reportValidity()) return

    inFlight.current = true
    setStatus('sending')
    try {
      await sendForm(serviceId, templateId, form, { publicKey })
      form.reset()
      setStatus('success')
    } catch (error) {
      setStatus('error')
      if (import.meta.env.DEV) logEmailError(error, form)
    } finally {
      inFlight.current = false
    }
  }

  return (
    <form
      className="contact-form"
      aria-label="Send a message"
      aria-describedby="contact-status"
      onSubmit={handleSubmit}
      onInput={handleInput}
    >
      <label>
        Name
        <input name="user_name" autoComplete="name" placeholder="Your name" required readOnly={sending} />
      </label>
      <label>
        Email
        <input
          type="email"
          name="user_email"
          autoComplete="email"
          placeholder="you@company.com"
          required
          readOnly={sending}
        />
      </label>
      <label>
        Message
        <textarea name="message" placeholder="Tell me about the opportunity." required readOnly={sending} />
      </label>
      <button type="submit" disabled={!configured || sending} aria-busy={sending}>
        <Icon src={plane} />
        {sending ? 'Sending…' : 'Send Message'}
      </button>
      <p id="contact-status" role="status" aria-live="polite" aria-atomic="true">
        {!configured && 'The form is unavailable. '}
        {sending && 'Sending your message…'}
        {status === 'success' && 'Thank you! Your message was sent.'}
        {status === 'error' && 'Couldn’t send your message. Try again or '}
        {(!configured || status === 'error') && (
          <a href={`mailto:${emailAddress}`}>{configured ? 'email me directly.' : 'Email me directly.'}</a>
        )}
      </p>
    </form>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="contact-info">
        <h2 id="contact-title">LET’S CONNECT</h2>
        <p className="contact-intro">
          I’m looking for a 500-hour IT internship starting in January 2027.
          If your team has an opening, I’d love to hear from you.
        </p>
        <a className="contact-email" href={`mailto:${emailAddress}`}>
          <Icon src={envelope} />
          {emailAddress}
        </a>
        <p className="contact-location">
          <Icon src={pin} />
          Antipolo, Rizal, Philippines
        </p>
        <SocialLinks className="contact-socials" />
      </div>
      <ContactForm />
    </section>
  )
}
