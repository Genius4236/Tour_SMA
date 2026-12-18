import { useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { Mail, Phone, Send } from 'lucide-react'
import { brand } from '../data/tours'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Contact() {
  const { ref, visible } = useScrollReveal()
  const [isSending, setIsSending] = useState(false)
  const [feedback, setFeedback] = useState(null)

  const handleSubmit = async (event) => {
    event.preventDefault()

    const form = event.currentTarget
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      setFeedback({
        type: 'error',
        message: 'Email delivery is not configured yet. Please contact us directly.',
      })
      return
    }

    const formData = new FormData(form)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()

    setIsSending(true)
    setFeedback({ type: 'pending', message: 'Sending your inquiry…' })

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          to_email: brand.email,
          from_name: name,
          reply_to: email,
          destination: String(formData.get('destination') ?? '').trim(),
          message: String(formData.get('message') ?? '').trim(),
          subject: `New travel inquiry from ${name}`,
        },
        { publicKey },
      )

      form.reset()
      setFeedback({ type: 'success', message: 'Your inquiry has been sent. We’ll be in touch soon.' })
    } catch (error) {
      console.error('Unable to send travel inquiry with EmailJS:', error)
      setFeedback({
        type: 'error',
        message: 'We could not send your inquiry. Please try again or email us directly.',
      })
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section id="contact" className="section contact" ref={ref}>
      <div className={`container reveal ${visible ? 'reveal--in' : ''}`}>
        <div className="contact__grid">
          <div>
            <p className="eyebrow">Get in touch</p>
            <h2>Plan your trip with us</h2>
            <p className="section__lead">
              Tell us where you want to go — we’ll tailor dates, budget, and activities within 24 hours.
            </p>
            <ul className="contact__details">
              <li>
                <Phone size={20} />
                <a href={`tel:${brand.phone.replace(/\s/g, '')}`}>{brand.phone}</a>
              </li>
              <li>
                <Phone size={20} />
                <a href={`tel:${brand.phone1.replace(/\s/g, '')}`}>{brand.phone1}</a>
              </li>
              <li>
                <Mail size={20} />
                <a href={`mailto:${brand.email}`}>{brand.email}</a>
              </li>
            </ul>
          </div>

          <motion.form
            className="contact__form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <label>
              Full name
              <input type="text" name="name" placeholder="YOUR NAME" required />
            </label>
            <label>
              Email
              <input type="email" name="email" placeholder="example@gmail.com" required />
            </label>
            <label>
              Dream destination
              <input type="text" name="destination" placeholder="Bengaluru, …" />
            </label>
            <label>
              Message
              <textarea name="message" rows={4} placeholder="Dates, group size, interests…" />
            </label>
            <button type="submit" className="btn btn--primary btn--lg" disabled={isSending}>
              <Send size={18} />
              {isSending ? 'Sending…' : 'Send inquiry'}
            </button>
            {feedback && (
              <div
                className={`contact__status contact__status--${feedback.type}`}
                role={feedback.type === 'error' ? 'alert' : 'status'}
                aria-live="polite"
              >
                <p>{feedback.message}</p>
                {feedback.type === 'error' && (
                  <a href={`mailto:${brand.email}`}>{brand.email}</a>
                )}
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
