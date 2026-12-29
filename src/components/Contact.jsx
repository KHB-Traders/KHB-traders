import { useState } from 'react'
import { FiArrowUpRight, FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

export default function Contact() {
  const [status, setStatus] = useState('idle')
  async function send(event) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    setStatus('sending')
    try {
      const { default: emailjs } = await import('@emailjs/browser')
      await emailjs.sendForm('service_1mwpi5o', 'template_is7ud4d', form, { publicKey: '35rq8lj8z0TbLxEAt' })
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  return <section id="contact">
    <div className="wrap block split contact">
      <div>
        <p className="eyebrow">Contact us</p>
        <h2>Get a quote</h2>
        <address>
          <a href="tel:+923214710220"><FiPhone aria-hidden="true" /> +92 321 4710220</a>
          <a href="mailto:traderskhb@gmail.com"><FiMail aria-hidden="true" /> traderskhb@gmail.com</a>
          <a href="https://wa.me/923214710220"><FaWhatsapp aria-hidden="true" /> Chat on WhatsApp</a>
          <span><FiMapPin aria-hidden="true" /> House No 38, Block 9, Sector B1,<br />Township, Lahore, Pakistan</span>
          <span><FiClock aria-hidden="true" /> Monday – Saturday, 9 am – 6 pm</span>
        </address>
      </div>
      <form method="post" onSubmit={send} onChange={() => {
        if (status === 'sent') setStatus('idle')
      }}>
        <label>Full name<input name="from_name" autoComplete="name" required maxLength={120} pattern=".*\S.*" /></label>
        <label>Phone number<input name="phone" autoComplete="tel" type="tel" required minLength={7} maxLength={30} pattern=".*[0-9].*" /></label>
        <label className="wide">Email address<input name="from_email" autoComplete="email" type="email" required maxLength={254} /></label>
        <label className="wide">Enquiry details<textarea name="message" rows={4} placeholder="Include the item, specifications, quantity and delivery city." required maxLength={3000} /></label>
        <button disabled={status === 'sending'} className="btn sand" type="submit">
          {status === 'sending' ? 'Sending…' : 'Send enquiry'} <FiArrowUpRight aria-hidden="true" />
        </button>
        <p role="status" className="wide">
          {status === 'sent' && 'Thank you. Your enquiry has been sent.'}
          {status === 'failed' && <>Your enquiry could not be sent. Please try again or <a href="mailto:traderskhb@gmail.com">email us directly</a>.</>}
        </p>
      </form>
      <noscript>Please call or email us directly. The enquiry form requires JavaScript.</noscript>
    </div>
  </section>
}
