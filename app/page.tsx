'use client';

import Image from 'next/image';
import { FormEvent, useEffect, useRef, useState } from 'react';

function WhatsAppIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47a8.93 8.93 0 0 1-1.65-2.05c-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.42.25-.7.25-1.3.18-1.42-.08-.13-.27-.2-.57-.35M12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.2-3.59.94.96-3.5-.23-.36A9.44 9.44 0 1 1 12.04 21.5m8.03-17.47A11.29 11.29 0 0 0 12.05.7 11.2 11.2 0 0 0 2.3 17.5L.7 23.3l5.94-1.56a11.2 11.2 0 0 0 5.4 1.38h.01A11.25 11.25 0 0 0 20.07 4.03" />
    </svg>
  );
}

const services = [
  ['Weddings & festivals', 'Elegant décor, a considered ambience, and coordinated execution for every celebration.', 'service-card-wide'],
  ['Birthday celebrations', 'Colourful, customized themes with party décor and props for every age.', ''],
  ['Corporate events', 'Professional environments for conferences, company functions, and brand gatherings.', ''],
  ['University & school events', 'Planning and production for campus functions, exhibitions, festivals, and student events.', ''],
  ['Event décor & planning', 'One creative direction for the theme, stage, florals, guest areas, and complete event flow.', 'service-card-wide'],
  ['Party props & rentals', 'Décor pieces and party props available on rent for birthdays, celebrations, and special setups.', ''],
  ['Product launches', 'Brand-led launch settings designed to present the product and welcome the audience.', ''],
  ['Media conferences', 'Organized setups for press, presentations, guests, and on-ground requirements.', ''],
  ['Sports events', 'Practical planning and event support for sporting occasions and public gatherings.', ''],
  ['Catering support', 'Food-service planning coordinated as part of the wider event experience.', 'service-card-wide'],
];

const portfolioCategories = ['All', 'Weddings', 'Mehndi', 'Engagement', 'Corporate', 'Birthday', 'Outdoor', 'Private'];

const portfolioItems = [
  { src: '/aan-real-stage.jpg', categories: ['Weddings', 'Outdoor'], category: 'Weddings', title: 'White floral stage' },
  { src: '/aan-mehndi-vertical.jpg', categories: ['Mehndi', 'Outdoor', 'Private'], category: 'Mehndi', title: 'Outdoor Mehndi décor' },
  { src: '/aan-engagement-setup.jpg', categories: ['Engagement', 'Private', 'Outdoor'], category: 'Engagement', title: 'Green & white engagement' },
  { src: '/aan-real-venue.jpg', categories: ['Weddings', 'Outdoor'], category: 'Weddings', title: 'Canopy & guest seating' },
  { src: '/aan-real-entrance.jpg', categories: ['Weddings', 'Outdoor'], category: 'Weddings', title: 'Floral arrival' },
  { src: '/aan-real-reception-wide.jpg', categories: ['Weddings', 'Outdoor'], category: 'Weddings', title: 'The complete setting' },
  { src: '/aan-real-table.jpg', categories: ['Weddings', 'Private', 'Outdoor'], category: 'Private event', title: 'Table styling' },
  { src: '/aan-real-floral.jpg', categories: ['Weddings', 'Private', 'Outdoor'], category: 'Private event', title: 'Floral details' },
  { src: '/aan-real-canopy.jpg', categories: ['Weddings', 'Outdoor'], category: 'Weddings', title: 'Draped canopy' },
  { src: '/aan-corporate-birthday-services.jpg', categories: ['Corporate', 'Birthday'], category: 'AAN service feature', title: 'Corporate & birthday events' },
];

const ribbonItems = [
  'Weddings',
  'Corporate events',
  'Birthday events',
  'University functions',
  'Festivals',
  'Sports events',
  'Catering',
  'Product launches',
  'Media conferences',
  'Event décor',
  'Event planning',
  'Party props & rentals',
];

const navItems = [
  ['Home', 'top'],
  ['About', 'about'],
  ['Services', 'services'],
  ['Portfolio', 'work'],
  ['Packages', 'packages'],
  ['Process', 'approach'],
];

const packages: Array<[string, string, string[]]> = [
  ['Weddings & celebrations', 'For weddings, Mehndi, engagement, birthdays, festivals, and family occasions.', ['Concept and event planning', 'Stage, floral, and venue décor', 'Catering coordination', 'Party props and rentals']],
  ['Corporate & institutional', 'For companies, universities, schools, brands, and media organizations.', ['Corporate functions', 'Exhibitions and university events', 'Product launches', 'Conferences and guest flow']],
  ['Décor, rentals & support', 'For clients who need selected services rather than complete event management.', ['Party props on rent', 'Event décor items', 'Planning consultation', 'On-ground event support']],
];

const trackRecord = [
  ['500+', 'successful events reported by AAN across celebrations, brands, and institutions'],
  ['FAST & Hamdard', 'university event experience named in AAN’s public business profile'],
  ['Popular Group & ARY', 'publicly named work with Popular Group and ARY Digital’s Good Morning Pakistan'],
];

const stages = [
  ['Tell us the occasion', 'Share your event type, date, venue or city, guest count, and the experience you have in mind.'],
  ['Build the right scope', 'AAN brings the required planning, décor, catering support, and rentals into one clear proposal.'],
  ['Confirm every detail', 'The creative direction, setup requirements, event flow, and custom quotation are agreed before production.'],
  ['Celebrate, we manage', 'AAN coordinates the agreed setup and event requirements on site so you can stay present for the occasion.'],
];

export default function Home() {
  const [status, setStatus] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeSection, setActiveSection] = useState('top');
  const [isScrolled, setIsScrolled] = useState(false);
  const [ribbonPaused, setRibbonPaused] = useState(false);
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const photoDialog = useRef<HTMLDialogElement>(null);
  const photoOpener = useRef<HTMLButtonElement>(null);
  const visiblePortfolio = activeCategory === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.categories.includes(activeCategory));
  const selectedPhoto = photoIndex === null ? null : visiblePortfolio[photoIndex];

  function openPhoto(index: number, opener: HTMLButtonElement) {
    photoOpener.current = opener;
    setPhotoIndex(index);
    photoDialog.current?.showModal();
  }

  function movePhoto(direction: number) {
    setPhotoIndex(index => index === null
      ? null
      : (index + direction + visiblePortfolio.length) % visiblePortfolio.length);
  }

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(
      '.about-copy,.about-image,.services-board-header,.services-card-grid,.portfolio-header,.portfolio-filters,.portfolio-grid,.experience-proof,.packages-header,.package-grid,.custom-quote,.testimonials>header,.testimonial-grid,.process-show>header,.process-track,.contact-copy,.contact form,.footer-callout,.footer-directory',
    ));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) return;

    targets.forEach(target => target.classList.add('reveal-ready'));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });

    targets.forEach(target => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const progressBar = document.querySelector<HTMLElement>('.scroll-progress span');
    const updateHeader = () => {
      setIsScrolled(window.scrollY > 36);
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? Math.min(window.scrollY / scrollableHeight, 1) : 0;
      progressBar?.style.setProperty('transform', `scaleX(${progress})`);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    const sections = navItems
      .map(([, id]) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: '-25% 0px -65% 0px' });
    sections.forEach(section => observer.observe(section));

    return () => {
      window.removeEventListener('scroll', updateHeader);
      observer.disconnect();
    };
  }, []);

  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`AAN event inquiry — ${data.get('eventType')}`);
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nPhone: ${data.get('phone')}\nEmail: ${data.get('email')}\nEvent: ${data.get('eventType')}\nCity: ${data.get('city')}\nDate: ${data.get('date')}\nGuests: ${data.get('guests')}\nBudget: ${data.get('budget')}\n\nWhat matters most:\n${data.get('vision')}`,
    );
    setStatus('WhatsApp is opening with your event details ready to send.');
    window.open(`https://wa.me/923110429199?text=${encodeURIComponent(`${decodeURIComponent(subject)}\n\n${decodeURIComponent(body)}`)}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="shell">
      <main className="site">
        <div className="scroll-progress" aria-hidden="true"><span /></div>
        <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
          <div className="nav-shell">
            <a className="nav-logo" href="#top" aria-label="AAN Event Management home"><Image src="/aan-logo.jpg" alt="" width={64} height={64} priority /></a>
            <nav className="desktop-nav" aria-label="Primary navigation">{navItems.map(([label, id]) => <a className={activeSection === id ? 'active' : ''} aria-current={activeSection === id ? 'location' : undefined} href={`#${id}`} key={id}>{label}</a>)}</nav>
            <a className="nav-cta" href="#contact">Plan your event <span>→</span></a>
            <details className="mobile-nav">
              <summary aria-label="Open navigation menu"><i /><i /><i /></summary>
              <nav aria-label="Mobile navigation">{navItems.map(([label, id]) => <a className={activeSection === id ? 'active' : ''} aria-current={activeSection === id ? 'location' : undefined} href={`#${id}`} onClick={event => event.currentTarget.closest('details')?.removeAttribute('open')} key={id}>{label}</a>)}<a className="mobile-nav-cta" href="#contact" onClick={event => event.currentTarget.closest('details')?.removeAttribute('open')}>Plan your event <span>→</span></a></nav>
            </details>
          </div>
        </header>

        <section className="hero" id="top">
          <Image className="hero-image" src="/aan-real-stage.jpg" alt="A white floral event stage completed by AAN Event Management" fill priority sizes="100vw" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="hero-pill"><span /> AAN Event Planner · Consultant · Rental</p>
            <h1>Your celebration.<br /><em>Our responsibility.</em></h1>
            <p className="hero-lead">Weddings, corporate events, birthdays, university functions, launches, and more—planned in Karachi with creativity, precision, and complete event support.</p>
            <div className="hero-actions"><a className="hero-primary" href="#contact">Plan your event <span>→</span></a><a className="hero-secondary" href="#work">View our work</a></div>
          </div>
          <a className="scroll-mark" href="#about" aria-label="Scroll to about AAN"><span /></a>
        </section>

        <div className="event-ribbon">
          <div className="event-ribbon-window" aria-label="AAN event services">
            <div className={`event-ribbon-track${ribbonPaused ? ' is-paused' : ''}`}>{[0, 1].map(group => <div className="event-ribbon-group" aria-hidden={group === 1} key={group}>{ribbonItems.map(item => <span key={item}>{item}<b>✦</b></span>)}</div>)}</div>
          </div>
          <button className="event-ribbon-toggle" type="button" onClick={() => setRibbonPaused(paused => !paused)}>
            {ribbonPaused ? 'Play ticker' : 'Pause ticker'}
          </button>
        </div>

        <section className="about-aan" id="about">
          <div className="about-copy">
            <p className="section-code">Our story / 01</p>
            <h2>One team.<br />Every detail.</h2>
            <p>AAN Event Planner, Consultant & Rental creates weddings, corporate functions, birthdays, university and school events, launches, conferences, festivals, and sporting occasions across Karachi.</p>
            <p>With 500+ successful events reported in its public profile, AAN combines creative planning, event décor, catering support, and rental items from the first idea through the completed setup.</p>
            <div className="about-values"><span>Concept to completion</span><span>Décor & themed setups</span><span>Planning & consultation</span><span>Party props & rentals</span></div>
          </div>
          <div className="about-image">
            <Image src="/aan-real-venue.jpg" alt="Completed AAN outdoor event with white seating, floral décor, chandeliers, and a draped canopy" fill sizes="(max-width: 850px) 100vw, 50vw" />
            <div className="about-stat"><strong>500+</strong><span>events reported<br />by AAN</span></div>
          </div>
        </section>

        <section className="services-board" id="services">
          <header className="services-board-header">
            <div><p className="section-code section-code-light">What we do / 02</p><h2>Our services.</h2></div>
            <p>AAN’s publicly listed capabilities, brought together for private celebrations, brands, schools, universities, and public events.</p>
          </header>
          <div className="services-card-grid">{services.map(([title, text, className], index) => <article className={className} key={title}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{text}</p></div><a href="#contact" aria-label={`Request a quote for ${title}`}>↗</a></article>)}</div>
        </section>

        <section className="portfolio-editorial" id="work">
          <header className="portfolio-header"><div><p className="section-code section-code-light">AAN portfolio / 03</p><h2>Recent<br />events.</h2></div></header>
          <div className="portfolio-filters" role="group" aria-label="Filter AAN portfolio">
            {portfolioCategories.map(category => <button type="button" aria-pressed={activeCategory === category} className={activeCategory === category ? 'active' : ''} onClick={() => setActiveCategory(category)} key={category}>{category}</button>)}
          </div>
          <div className={`portfolio-grid ${activeCategory === 'All' ? 'portfolio-grid-all' : 'portfolio-grid-filtered'}`} aria-live="polite">
            {visiblePortfolio.map((item, index) => <figure className={`portfolio-card-${index + 1}`} key={`${item.title}-${item.src}`}>
              <Image src={item.src} alt={`${item.title}, published by AAN Event Management`} fill loading="lazy" decoding="async" quality={72} sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 66vw" />
              <button className="portfolio-image-trigger" type="button" aria-label={`View photo: ${item.title}`} aria-haspopup="dialog" onClick={event => openPhoto(index, event.currentTarget)}>
                <span>View photo</span>
              </button>
              <figcaption><div><span>{item.category}</span><h3>{item.title}</h3></div><a href="https://www.facebook.com/aanrentals/photos" target="_blank" rel="noreferrer" aria-label={`View AAN's published ${item.title} work on Facebook`}>↗</a></figcaption>
              <small>{String(index + 1).padStart(2, '0')}</small>
            </figure>)}
          </div>
        </section>

        <dialog
          ref={photoDialog}
          className="portfolio-viewer"
          aria-label="AAN portfolio photos"
          onClose={() => {
            setPhotoIndex(null);
            photoOpener.current?.focus({ preventScroll: true });
          }}
          onClick={event => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          onKeyDown={event => {
            if (visiblePortfolio.length < 2 || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
            event.preventDefault();
            movePhoto(event.key === 'ArrowLeft' ? -1 : 1);
          }}
        >
          <div className="portfolio-viewer-panel">
            <div className="portfolio-viewer-toolbar">
              <button type="button" onClick={() => photoDialog.current?.close()}>Close photo</button>
            </div>
            {selectedPhoto && photoIndex !== null && <>
              <div className="portfolio-viewer-image">
                <Image src={selectedPhoto.src} alt={selectedPhoto.title} fill sizes="(max-width: 720px) 92vw, 960px" />
              </div>
              <div className="portfolio-viewer-details">
                <div aria-live="polite" aria-atomic="true">
                  <p>{selectedPhoto.category} · {photoIndex + 1} of {visiblePortfolio.length}</p>
                  <h2>{selectedPhoto.title}</h2>
                </div>
                {visiblePortfolio.length > 1 && <div className="portfolio-viewer-navigation" role="group" aria-label="Photo navigation">
                  <button type="button" onClick={() => movePhoto(-1)}>Previous</button>
                  <button type="button" onClick={() => movePhoto(1)}>Next</button>
                </div>}
              </div>
            </>}
          </div>
        </dialog>

        <section className="experience-proof" aria-label="AAN experience">
          <div><strong>500<span>+</span></strong><p>Successful events reported by AAN across celebrations, companies, media, and education.</p></div>
          <div className="proof-points"><span>Popular Group</span><span>FAST National University</span><span>Hamdard University</span><span>ARY Digital</span></div>
        </section>

        <section className="packages" id="packages">
          <header className="packages-header"><div><p className="section-code">Custom quotation / 04</p><h2>Start with<br />your event.</h2></div><p>Every date, venue, guest list, and setup is different. Select the closest starting point and AAN will prepare a quotation around the real requirements.</p></header>
          <div className="package-grid">{packages.map(([title, text, features], index) => <article className={index === 1 ? 'package-featured' : ''} key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text as string}</p><ul>{(features as string[]).map(feature => <li key={feature}>{feature}</li>)}</ul><a href="#contact">Request a quote <b>→</b></a></article>)}</div>
          <div className="custom-quote"><div><span>No forced packages</span><h3>Request your AAN quotation.</h3><p>Send the event type, date, city, expected guests, budget, and the services you need. AAN will respond with the right event scope.</p></div><div><a href="#contact">Build my quote →</a><a href="https://wa.me/923110429199?text=Hello%20AAN%2C%20I%20would%20like%20to%20book%20a%20consultation." target="_blank" rel="noreferrer">Book a consultation</a></div></div>
        </section>

        <section className="testimonials">
          <header><p className="section-code section-code-light">Published track record / 05</p><h2>Trusted across<br />every kind of room.</h2></header>
          <div className="testimonial-grid">{trackRecord.map(([fact, detail]) => <article key={fact}><span>↗</span><h3>{fact}</h3><p>{detail}</p></article>)}</div>
        </section>

        <section className="process-show" id="approach">
          <div className="process-facet" aria-hidden="true" />
          <div className="process-ghost" aria-hidden="true">AAN</div>
          <header className="![row-gap:0]"><p className="section-code section-code-light">The AAN process / 06</p><h2>You celebrate.<br /><em>We take care<br />of the rest.</em></h2></header>
          <div className="process-track">{stages.map(([title, text], index) => <article key={title}><span>{String(index + 1).padStart(2, '0')}</span><div><small>Movement {index + 1}</small><h3>{title}</h3><p>{text}</p></div><b aria-hidden="true">↘</b></article>)}</div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-copy">
            <p className="contact-pill">Get in touch</p>
            <h2>Start planning<br /><em>with AAN.</em></h2>
            <p>Share your occasion, date, location, guest count, budget, and ideas. AAN will confirm availability and shape a custom quotation around your event.</p>
            <div className="contact-details">
              <a className="contact-detail-card" href="tel:+923110429199"><span className="detail-icon" aria-hidden="true">☎</span><div><small>Phone</small><strong>0311 0429199</strong></div><i aria-hidden="true">→</i></a>
              <a className="contact-detail-card" href="mailto:jshahzeb24@gmail.com"><span className="detail-icon" aria-hidden="true">✉</span><div><small>Email</small><strong>jshahzeb24@gmail.com</strong></div><i aria-hidden="true">→</i></a>
              <a className="contact-detail-card" href="https://wa.me/923110429199" target="_blank" rel="noreferrer"><span className="detail-icon detail-icon-whatsapp"><WhatsAppIcon /></span><div><small>WhatsApp</small><strong>Message AAN directly</strong></div><i aria-hidden="true">→</i></a>
            </div>
          </div>
          <form onSubmit={submitInquiry}>
            <div className="form-intro"><div><span>Event inquiry</span><h3>Tell us about your occasion</h3></div><b>↘</b></div>
            <div className="field-pair"><label>Full name *<input name="name" autoComplete="name" placeholder="Your name" required /></label><label>Phone *<input name="phone" type="tel" autoComplete="tel" placeholder="+92 300 0000000" required /></label></div>
            <div className="field-pair"><label>Email *<input name="email" type="email" autoComplete="email" placeholder="you@email.com" required /></label><label>Event type *<select name="eventType" defaultValue="" required><option value="" disabled>Select type...</option><option>Wedding</option><option>Mehndi</option><option>Birthday event</option><option>Corporate event</option><option>University function</option><option>Product launch</option><option>Media conference</option><option>Sports event</option><option>Event décor</option><option>Event rentals</option><option>Catering</option><option>Consultation call</option></select></label></div>
            <div className="field-pair"><label>Event city *<input name="city" placeholder="Where will it take place?" required /></label><label>Preferred date *<input name="date" type="date" required /></label></div>
            <div className="field-pair"><label>Guest count *<select name="guests" defaultValue="" required><option value="" disabled>Select range...</option><option>Under 50</option><option>50–100</option><option>100–250</option><option>250–500</option><option>500+</option></select></label><label>Approximate budget (PKR) *<input name="budget" inputMode="numeric" placeholder="Your working budget" required /></label></div>
            <label>Your vision<textarea name="vision" rows={4} placeholder="Share the atmosphere, priorities, or ideas you have in mind..." required /></label>
            <button type="submit"><span>Submit enquiry</span><b>→</b></button>
            <p className="form-status" role="status" aria-live="polite">{status}</p>
          </form>
        </section>

        <footer className="site-footer">
          <div className="footer-callout">
            <Image src="/aan-logo.jpg" width={104} height={104} alt="AAN Event Management" />
            <div><span>Have a date in mind?</span><h2>Let’s make it unforgettable.</h2></div>
            <a href="#contact">Start planning <b>→</b></a>
          </div>
          <div className="footer-directory">
            <div className="footer-about"><p>Concept-to-completion event planning, décor, catering support, and rentals for celebrations, companies, schools, and universities in Karachi.</p><span>AAN Event Planner · Consultant · Rental</span></div>
            <div><h3>Navigate</h3><nav aria-label="Footer navigation"><a href="#top">Home</a><a href="#services">Services</a><a href="#work">Portfolio</a><a href="#approach">Process</a><a href="#contact">Contact</a></nav></div>
            <div><h3>We create</h3><p>Weddings & festivals<br />Corporate & university events<br />Birthdays & exhibitions<br />Décor, catering & rentals</p></div>
          </div>
          <div className="footer-bottom"><small>© 2026 AAN Event Management. All rights reserved.</small><small>Where everything begins.</small></div>
        </footer>
        <a className="whatsapp-float" href="https://wa.me/923110429199?text=Hello%20AAN%2C%20I%20would%20like%20to%20plan%20an%20event." target="_blank" rel="noreferrer" aria-label="Enquire with AAN on WhatsApp"><WhatsAppIcon /></a>
      </main>
    </div>
  );
}
