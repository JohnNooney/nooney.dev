import { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';

const MIN_FILL_TIME_MS = 3000;
const RECAPTCHA_SITE_KEY = '6LfaGTUuAAAAAH55i79-4dfyqPdJ8rSRq3MLZMrk';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    website: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const formLoadedAt = useRef(Date.now());
  const captchaContainer = useRef(null);

  // Initialize EmailJS and load the reCAPTCHA script
  useEffect(() => {
    emailjs.init({
      publicKey: "l6WMltDz_y7fKLYoO", 
    });

    const renderCaptcha = () => {
      if (captchaContainer.current && !captchaContainer.current.hasChildNodes()) {
        window.grecaptcha.render(captchaContainer.current, {
          sitekey: RECAPTCHA_SITE_KEY,
          theme: 'dark',
        });
      }
    };

    if (window.grecaptcha) {
      renderCaptcha();
    } else {
      window.onloadRecaptcha = renderCaptcha;
      if (!document.querySelector('script[src*="recaptcha/api.js"]')) {
        const script = document.createElement('script');
        script.src = 'https://www.google.com/recaptcha/api.js?onload=onloadRecaptcha&render=explicit';
        script.async = true;
        script.defer = true;
        document.body.appendChild(script);
      }
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form data
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('error');
      return;
    }

    // Bot checks: honeypot field filled, or form submitted faster than a
    // human could type it. Fake success so bots don't retry.
    if (formData.website || Date.now() - formLoadedAt.current < MIN_FILL_TIME_MS) {
      setFormData({ name: '', email: '', message: '', website: '' });
      setSubmitStatus('success');
      return;
    }

    const captchaToken = window.grecaptcha?.getResponse();
    if (!captchaToken) {
      setSubmitStatus('captcha');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Send email using EmailJS
      await emailjs.send(
        "service_fcwc5zz",     
        "template_6sa36mk",   
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          'g-recaptcha-response': captchaToken,
        }
      );

      // Clear form and set success status
      setFormData({ name: '', email: '', message: '', website: '' });
      setSubmitStatus('success');
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitStatus('error');
    } finally {
      window.grecaptcha?.reset();
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <section id="contact" className="site-section">
      <div className="section-num">04</div>
      <div className="section-label">04 — Get In Touch</div>
      <h2 className="section-heading">Let's Work Together</h2>
      <div className="contact-grid">
        {/* Left: form */}
        <div className="contact-left">
          <form className="contact-form" onSubmit={handleSubmit}>
            {/* Honeypot: invisible to humans, bots fill it */}
            <input
              type="text"
              name="website"
              value={formData.website}
              onChange={handleChange}
              autoComplete="off"
              tabIndex={-1}
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
            />
            <div className="form-group">
              <label htmlFor="name" className="form-label">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-input"
                value={formData.name}
                onChange={handleChange}
                maxLength={100}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-input"
                value={formData.email}
                onChange={handleChange}
                maxLength={254}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea
                id="message"
                name="message"
                className="form-textarea"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                maxLength={5000}
                required
              />
            </div>
            <div ref={captchaContainer} />
            <button type="submit" className="btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : '→ Send Message'}
            </button>

            {submitStatus === 'success' && (
              <div className="form-status success">
                Message sent successfully!
              </div>
            )}
            {submitStatus === 'error' && (
              <div className="form-status error">
                There was an error sending your message. Please try again.
              </div>
            )}
            {submitStatus === 'captcha' && (
              <div className="form-status error">
                Please complete the CAPTCHA before sending.
              </div>
            )}
          </form>

          <div className="avail-banner">
            <div className="status-dot" />
            <div className="avail-banner-text">
              <strong>Available for opportunities</strong> — open to remote or hybrid roles
            </div>
          </div>
        </div>

        {/* Right: links */}
        <div className="contact-right">
          <div className="contact-links">
            <a href="mailto:john@nooney.dev" className="contact-link">
              <div className="contact-link-info">
                <span className="contact-link-label">Email</span>
                <span className="contact-link-value">john@nooney.dev</span>
              </div>
              <span className="contact-link-arrow">→</span>
            </a>
            <a href="https://github.com/JohnNooney" target="_blank" rel="noopener noreferrer" className="contact-link">
              <div className="contact-link-info">
                <span className="contact-link-label">GitHub</span>
                <span className="contact-link-value">github.com/JohnNooney</span>
              </div>
              <span className="contact-link-arrow">→</span>
            </a>
            <a href="https://www.linkedin.com/in/johnnooney/" target="_blank" rel="noopener noreferrer" className="contact-link">
              <div className="contact-link-info">
                <span className="contact-link-label">LinkedIn</span>
                <span className="contact-link-value">linkedin.com/in/johnnooney</span>
              </div>
              <span className="contact-link-arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
