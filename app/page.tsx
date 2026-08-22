'use client';

import Image from 'next/image';
import { FormEvent, useState } from 'react';

const services = [
  { number: '01', title: 'Wedding experiences', text: 'From the first moodboard to the final farewell, we shape celebrations that feel unmistakably yours.' },
  { number: '02', title: 'Corporate events', text: 'Purposeful launches, conferences, and brand moments delivered with precision, pace, and polish.' },
  { number: '03', title: 'Private celebrations', text: 'Intimate dinners and milestone occasions transformed through thoughtful details and effortless hosting.' },
  { number: '04', title: 'Rental & production', text: 'A considered collection of décor, staging, lighting, and production support—all coordinated as one.' },
];

const process = [
  ['Discover', 'We listen closely—to your story, your priorities, and how you want the room to feel.'],
  ['Design', 'We translate the vision into one clear creative direction, from floor plan to final detail.'],
  ['Deliver', 'Our team orchestrates every moving part so you can be fully present for the moment.'],
];

export default function Home() {
  const [status, setStatus] = useState('');

  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`AAN event inquiry — ${data.get('eventType')}`);
    const body = encodeURIComponent(`Name: ${data.get('name')}\nPhone: ${data.get('phone')}\nEvent type: ${data.get('eventType')}\nEvent date: ${data.get('date')}\n\nVision:\n${data.get('vision')}`);
    setStatus('Your email app is opening with your inquiry ready to send.');
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="AAN Event Management home">
          <Image src="/aan-logo.jpg" alt="" width={64} height={64} priority />
          <span><strong>AAN</strong><small>Event Management</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#services">Services</a><a href="#story">Our approach</a><a href="#work">Signature work</a><a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href="#contact">Plan your event <span>↗</span></a>
        <details className="mobile-menu">
          <summary aria-label="Open navigation"><span /><span /></summary>
          <nav aria-label="Mobile navigation">
            <a href="#services">Services</a><a href="#story">Our approach</a><a href="#work">Signature work</a><a href="#contact">Contact</a>
          </nav>
        </details>
      </header>

      <section className="hero" id="top">
        <Image src="/aan-event-hero.png" alt="A dramatic red floral wedding reception designed for an elegant celebration" fill priority sizes="100vw" className="hero-image" />
        <div className="hero-shade" /><div className="hero-lines" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow"><span /> Event planner · Consultant · Rental</p>
          <h1>Where every<br />moment <em>begins.</em></h1>
          <p className="hero-copy">We turn meaningful ideas into beautifully considered events—designed with feeling, managed with clarity, and remembered long after.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">Begin your story <span>↗</span></a>
            <a className="button button-ghost" href="#services">Explore AAN</a>
          </div>
        </div>
        <div className="hero-index" aria-hidden="true"><span>A</span><span>A</span><span>N</span></div>
        <a className="scroll-cue" href="#services"><i /> Discover our world</a>
      </section>

      <section className="manifesto" aria-label="AAN philosophy"><p>Imagination</p><span>◆</span><p>Intention</p><span>◆</span><p>Impeccable delivery</p></section>

      <section className="services section" id="services">
        <div className="section-heading">
          <div><p className="kicker">What we create</p><h2>Celebrations,<br /><em>considered.</em></h2></div>
          <p className="section-intro">Every AAN experience balances atmosphere with intention. The result is not simply beautiful—it feels personal, natural, and completely resolved.</p>
        </div>
        <div className="service-list">
          {services.map((service) => <article className="service-item" key={service.number}>
            <span className="service-number">{service.number}</span><h3>{service.title}</h3><p>{service.text}</p>
            <a href="#contact" aria-label={`Enquire about ${service.title}`}>Enquire <span>↗</span></a>
          </article>)}
        </div>
      </section>

      <section className="signature" id="work">
        <div className="signature-image"><Image src="/aan-event-hero.png" alt="AAN red floral event setting with candlelit tables" fill sizes="(max-width: 900px) 100vw, 58vw" /></div>
        <div className="signature-copy">
          <p className="kicker kicker-light">A signature setting</p><p className="project-number">01 / 03</p>
          <h2>An evening<br />in <em>crimson.</em></h2>
          <p>Architectural florals, intimate light, and a clear sense of arrival. One immersive visual language, carried through every guest touchpoint.</p>
          <div className="project-meta"><span>Wedding reception</span><span>Planning · Styling · Production</span></div>
        </div>
      </section>

      <section className="story section" id="story">
        <div className="story-mark" aria-hidden="true">A</div>
        <div className="story-copy">
          <p className="kicker">Our point of view</p><h2>Beauty is in<br />the <em>meaning.</em></h2>
          <p className="lead">The best events do more than impress. They make people feel welcomed, understood, and part of something unforgettable.</p>
          <p>AAN brings creative direction and calm coordination under one roof. We hold the big picture and the smallest detail with equal care, making the journey feel as considered as the celebration itself.</p>
          <a className="text-link" href="#contact">Tell us what you are imagining <span>↗</span></a>
        </div>
      </section>

      <section className="process-section">
        <div className="process-heading"><p className="kicker kicker-light">How we work</p><h2>One vision.<br /><em>Seamlessly made.</em></h2></div>
        <div className="process-grid">{process.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-copy">
          <p className="kicker">Start with a feeling</p><h2>Let’s make it<br /><em>unforgettable.</em></h2>
          <p>Share the beginnings of your vision. We’ll bring the questions, ideas, and experience to help shape what comes next.</p>
          <div className="contact-note"><span>Response time</span><strong>Within 2 business days</strong></div>
        </div>
        <form className="inquiry-form" onSubmit={submitInquiry}>
          <div className="form-heading"><span>Event inquiry</span><b>01</b></div>
          <div className="field-row"><label>Your name<input name="name" autoComplete="name" required /></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" required /></label></div>
          <div className="field-row"><label>Event type<select name="eventType" defaultValue="" required><option value="" disabled>Select one</option><option>Wedding</option><option>Corporate event</option><option>Private celebration</option><option>Rental & production</option></select></label><label>Preferred date<input name="date" type="date" /></label></div>
          <label>Tell us what you envision<textarea name="vision" rows={4} required /></label>
          <button className="button button-primary" type="submit">Prepare inquiry <span>↗</span></button><p className="form-status" role="status" aria-live="polite">{status}</p>
        </form>
      </section>

      <footer>
        <div className="footer-brand"><Image src="/aan-logo.jpg" width={82} height={82} alt="AAN Event Management" /><span><b>AAN</b><small>Event Management</small></span></div>
        <p>Thoughtfully planned. Beautifully designed.<br />Where everything begins.</p>
        <nav aria-label="Footer navigation"><a href="#services">Services</a><a href="#story">Approach</a><a href="#work">Work</a><a href="#contact">Inquire</a></nav>
        <small>© 2026 AAN Event Management. All rights reserved.</small>
      </footer>
    </main>
  );
}
