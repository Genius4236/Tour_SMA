import { motion } from 'framer-motion'
import { Mail, Phone, Send } from 'lucide-react'
import { brand } from '../data/tours'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Contact() {
  const { ref, visible } = useScrollReveal()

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
            onSubmit={(e) => e.preventDefault()}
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
              <input type="email" name="email" placeholder="example@email.com" required />
            </label>
            <label>
              Dream destination
              <input type="text" name="destination" placeholder="Bengaluru, …" />
            </label>
            <label>
              Message
              <textarea name="message" rows={4} placeholder="Dates, group size, interests…" />
            </label>
            <button type="submit" className="btn btn--primary btn--lg">
              <Send size={18} />
              Send inquiry
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
