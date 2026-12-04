
import { useState } from 'react'
import Icon from './Icon.jsx'
import { sendContactMessage } from '../api/contactService.js'
import './Contact.css'

function Contact() {
  const [formStatus, setFormStatus] = useState('idle')

  async function handleSubmit(event) {
    event.preventDefault()

    const form = event.target

    const contactData = {
      name: form.name.value,
      email: form.email.value,
      subject: form.subject.value,
      message: form.message.value,
    }

    try {
      setFormStatus('sending')

      await sendContactMessage(contactData)

      setFormStatus('success')
      form.reset()
    }
    catch (error) {
      console.error('Contact form submission failed:', error)
      setFormStatus('error')
    }
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="site-container contact-layout">
        <div className="contact-intro" data-reveal>
          <span className="eyebrow">Start a conversation / 06</span>

          <h2 className="section-title">
            Let&apos;s make something meaningful.
          </h2>

          <p>
            Have an idea, a question, or a project in mind? Send a note and
            start the conversation.
          </p>

          <div className="contact-socials">
            <span>Elsewhere</span>

            <a href="https://github.com/" rel="noreferrer" target="_blank">
              GitHub <Icon name="arrowUpRight" size={14} />
            </a>

            <a href="https://www.linkedin.com/" rel="noreferrer" target="_blank">
              LinkedIn <Icon name="arrowUpRight" size={14} />
            </a>
          </div>
        </div>

        <form
          aria-describedby="contact-form-status"
          className="contact-form glass-panel"
          data-reveal
          onSubmit={handleSubmit}
        >
          <div className="form-row">
            <label>
              <span>Name</span>
              <input
                autoComplete="name"
                name="name"
                placeholder="Your name"
                required
              />
            </label>

            <label>
              <span>Email</span>
              <input
                autoComplete="email"
                name="email"
                placeholder="you@example.com"
                required
                type="email"
              />
            </label>
          </div>

          <label>
            <span>Subject</span>
            <input
              name="subject"
              placeholder="What would you like to discuss?"
              required
            />
          </label>

          <label>
            <span>Message</span>
            <textarea
              name="message"
              placeholder="Tell me a little about it..."
              required
              rows="5"
            />
          </label>

          <button
            className="button contact-submit"
            type="submit"
            disabled={formStatus === 'sending'}
          >
            {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
            <Icon name="arrowUpRight" size={16} />
          </button>

          <p
            aria-live="polite"
            className="form-status"
            id="contact-form-status"
            role="status"
          >
            {formStatus === 'success'
              ? 'Message sent successfully!'
              : formStatus === 'error'
                ? 'Something went wrong. Please try again.'
                : formStatus === 'sending'
                  ? 'Sending your message...'
                  : 'Your message will be sent securely.'}
          </p>
        </form>
      </div>
    </section>
  )
}

export default Contact
