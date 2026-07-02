import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  Facebook,
  Hammer,
  Instagram,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Phone,
  Scissors,
  ShieldCheck,
  Shovel,
  Sprout,
  Star,
  Trash2,
  Trees,
  Wrench,
  X,
} from 'lucide-react';
import './styles.css';

const navItems = ['Home', 'About', 'Services', 'Gallery', 'Contact'];
const phoneNumber = '085 000 0000';
const whatsappUrl = 'https://wa.me/353850000000';

const propertyServices = [
  {
    title: 'Garden maintenance',
    icon: Leaf,
    text: 'Regular tidy-ups, edging, pruning and outdoor care to keep your garden looking sharp.',
  },
  {
    title: 'Lawn care & mowing',
    icon: Scissors,
    text: 'Reliable mowing, clean edges and neat finishes for small gardens and larger lawns.',
  },
  {
    title: 'Hedge trimming',
    icon: Trees,
    text: 'Careful hedge shaping, reductions and boundary tidying with attention to detail.',
  },
  {
    title: 'Weed control',
    icon: Sprout,
    text: 'Practical weed control for beds, driveways, patios, paths and garden borders.',
  },
  {
    title: 'Garden clearance',
    icon: Shovel,
    text: 'One-off clear-outs for tired, overgrown or neglected gardens that need a reset.',
  },
  {
    title: 'Waste removal',
    icon: Trash2,
    text: 'Garden waste and light outdoor waste removed neatly after the work is complete.',
  },
  {
    title: 'Planting & turfing',
    icon: Leaf,
    text: 'Fresh planting, turfing and practical garden improvements for stronger kerb appeal.',
  },
  {
    title: 'Pressure washing',
    icon: Droplets,
    text: 'Patio, path and driveway cleaning to lift dirt, moss and weather staining.',
  },
  {
    title: 'Decking, fencing & sheds',
    icon: Hammer,
    text: 'Decking installation and maintenance, fencing repairs, and shed installation or repairs.',
  },
  {
    title: 'Roof repairs',
    icon: Wrench,
    text: 'Straightforward roof repairs and roofline checks to help protect your property.',
    roof: true,
  },
  {
    title: 'Roof & gutter cleaning',
    icon: ShieldCheck,
    text: 'Roof cleaning and gutter clearing to keep rainwater moving safely away from the home.',
    roof: true,
  },
];

const homeServiceTitles = [
  'Garden maintenance',
  'Lawn care & mowing',
  'Hedge trimming',
  'Garden clearance',
  'Waste removal',
  'Planting & turfing',
];

const homeServices = homeServiceTitles
  .map((title) => propertyServices.find((service) => service.title === title))
  .filter(Boolean);

const galleryItems = [
  {
    title: 'Freshly Cut Lawns',
    image: '/images/lawn-care.png',
    text: 'Clean mowing, crisp edges and a garden ready to enjoy.',
  },
  {
    title: 'Planting & Turfing',
    image: '/images/planting-borders.png',
    text: 'Healthy planting, tidy borders and useful garden upgrades.',
  },
  {
    title: 'Hedge & Garden Clean-Ups',
    image: '/images/hedge-cleanup.png',
    text: 'Trimmed boundaries, cleared corners and tidy finishes.',
  },
  {
    title: 'Roofing Maintenance',
    image: '/images/roofing-maintenance.png',
    text: 'Roof repairs, roof cleaning and gutter care for stronger properties.',
  },
];

const testimonials = [
  {
    name: 'Local homeowner',
    detail: 'Garden tidy-up',
    quote:
      'The garden was cleared, trimmed and left spotless. Easy to contact and very tidy work.',
  },
  {
    name: 'Rental property owner',
    detail: 'Maintenance visit',
    quote:
      'Reliable for outdoor maintenance between tenants. Clear quote, fair price and no fuss.',
  },
  {
    name: 'Homeowner',
    detail: 'Roofline clean',
    quote:
      'The gutters and roofline were sorted quickly. Professional, careful and straightforward.',
  },
];

function App() {
  const [page, setPage] = useState('Home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMenuOpen(false);
  }, [page]);

  const goTo = (target) => setPage(target);

  return (
    <div className="site-shell">
      <Header page={page} goTo={goTo} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        {page === 'Home' && <Home goTo={goTo} />}
        {page === 'About' && <About goTo={goTo} />}
        {page === 'Services' && <Services goTo={goTo} />}
        {page === 'Gallery' && <Gallery goTo={goTo} />}
        {page === 'Contact' && <Contact />}
      </main>
      <Footer goTo={goTo} />
    </div>
  );
}

function Header({ page, goTo, menuOpen, setMenuOpen }) {
  return (
    <header className="site-header">
      <button className="brand" onClick={() => goTo('Home')} aria-label="Go to home page">
        <span className="brand-mark">
          <BMToolsLogo />
        </span>
        <span>
          <strong>B&M Property Maintenance</strong>
          <small>Roofing & landscaping</small>
        </span>
      </button>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
        {navItems.map((item) => (
          <button
            key={item}
            className={page === item ? 'active' : ''}
            onClick={() => goTo(item)}
          >
            {item === 'Gallery' ? 'Gallery / Our Work' : item}
          </button>
        ))}
      </nav>
    </header>
  );
}

function Home({ goTo }) {
  return (
    <>
      <section className="hero">
        <img src="/images/eire-gardens-hero.png" alt="A tidy garden with a green lawn, planting and stone path" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow">Your property. Our passion. Perfect results.</p>
          <h1>B&M Property Maintenance</h1>
          <p>
            Reliable roofing, landscaping and outdoor maintenance for homeowners who want
            careful work, competitive prices and a clean finish.
          </p>
          <div className="button-row">
            <button className="btn primary" onClick={() => goTo('Contact')}>
              Get a Free Quote <ArrowRight size={18} />
            </button>
            <button className="btn secondary" onClick={() => goTo('Services')}>
              View Services
            </button>
          </div>
        </div>
      </section>

      <ServiceHighlights goTo={goTo} />
      <WhyChooseUs />
      <GalleryPreview goTo={goTo} />
      <ContactBand goTo={goTo} />
    </>
  );
}

function ServiceHighlights({ goTo }) {
  return (
    <section className="section">
      <div className="section-heading">
        <p className="eyebrow">Roofing & landscaping</p>
        <h2>Practical property care from garden to roofline</h2>
        <p>
          B&M handles small garden jobs, regular maintenance and larger outdoor tidy-ups,
          with roofing support for repairs, cleaning and gutters.
        </p>
      </div>
      <div className="service-grid compact">
        {homeServices.map((service) => (
          <ServiceCard key={service.title} service={service} />
        ))}
      </div>
      <div className="center-actions">
        <button className="btn primary" onClick={() => goTo('Services')}>
          See all services <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const reasons = [
    'Reliable, professional, affordable and fully insured',
    'Quality workmanship with attention to detail',
    'Free quotations and site visits',
    'Competitive prices with customer satisfaction guaranteed',
  ];

  return (
    <section className="split-section">
      <div>
        <p className="eyebrow">Why choose us</p>
        <h2>Built on quality, driven by pride</h2>
        <p>
          From garden maintenance and pressure washing to roof repairs and gutter cleaning,
          B&M keeps the work practical, tidy and focused on lasting results.
        </p>
      </div>
      <div className="reason-list">
        {reasons.map((reason) => (
          <div className="reason" key={reason}>
            <CheckCircle2 size={22} />
            <span>{reason}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function GalleryPreview({ goTo }) {
  return (
    <section className="section soft">
      <div className="section-heading">
        <p className="eyebrow">Gallery preview</p>
        <h2>Beautiful gardens. Stronger properties. Lasting impressions.</h2>
      </div>
      <div className="gallery-grid">
        {galleryItems.map((item) => (
          <GalleryCard key={item.title} item={item} />
        ))}
      </div>
      <div className="center-actions">
        <button className="btn secondary dark" onClick={() => goTo('Gallery')}>
          View our work
        </button>
      </div>
    </section>
  );
}

function About({ goTo }) {
  return (
    <PageShell eyebrow="About B&M" title="Property maintenance with pride in the finish">
      <div className="about-layout">
        <div className="story">
          <h2>Keeping homes tidy, protected and easy to enjoy</h2>
          <p>
            B&M Property Maintenance provides roofing, landscaping and outdoor care for
            homeowners who want reliable help without hassle. The work ranges from small garden
            jobs to full property makeovers.
          </p>
          <p>
            The service is built around care, precision and pride: tidy lawns, shaped hedges,
            clean patios, working gutters and rooflines that are looked after properly.
          </p>
          <p>
            Quotes are clear, site visits are free, and every job is approached with practical
            advice and respect for the property.
          </p>
          <div className="about-points">
            <div>
              <strong>Landscaping focus</strong>
              <span>Garden maintenance, mowing, planting, turfing, fencing, decking and clearances.</span>
            </div>
            <div>
              <strong>Roofing support</strong>
              <span>Roof repairs, roof cleaning, gutter cleaning and roofline maintenance.</span>
            </div>
            <div>
              <strong>Clean finishes</strong>
              <span>Reliable visits, quality workmanship and tidy results after every job.</span>
            </div>
          </div>
          <button className="btn primary" onClick={() => goTo('Contact')}>
            Ask for a Quote <ArrowRight size={18} />
          </button>
        </div>
        <div className="values-panel">
          <h2>What you can expect</h2>
          <p>
            Professional property care with competitive pricing, sustainable solutions and
            attention to detail from start to finish.
          </p>
          {['Quality workmanship', 'Reliable service', 'High quality equipment', 'Satisfaction guaranteed'].map(
            (value) => (
              <div key={value}>
                <Leaf size={20} />
                <strong>{value}</strong>
              </div>
            ),
          )}
          <div className="phone-strip">
            <Phone size={19} />
            <span>Call or WhatsApp: {phoneNumber}</span>
          </div>
          <div className="about-logo-feature" aria-label="B&M Property Maintenance logo">
            <strong>B&M Property Maintenance</strong>
            <BMToolsLogo large />
            <span>Roofing, landscaping and practical outdoor property care</span>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

function Services({ goTo }) {
  return (
    <PageShell eyebrow="Services" title="Landscaping, roofing and outdoor maintenance">
      <p className="page-intro">
        Choose B&M for regular garden maintenance, one-off tidy-ups, pressure washing,
        practical installations, roof repairs, roof cleaning and gutter cleaning.
      </p>
      <div className="service-grid">
        {propertyServices.map((service) => (
          <ServiceCard key={service.title} service={service} />
        ))}
      </div>
      <ContactBand goTo={goTo} compact />
    </PageShell>
  );
}

function Gallery({ goTo }) {
  return (
    <PageShell eyebrow="Gallery / Our Work" title="A look at the kind of work B&M can handle">
      <div className="gallery-grid feature">
        {galleryItems.map((item) => (
          <GalleryCard key={item.title} item={item} />
        ))}
      </div>
      <Testimonials />
      <ContactBand goTo={goTo} compact />
    </PageShell>
  );
}

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });

  const updateField = (event) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const sendToWhatsapp = () => {
    const message = [
      'Hi B&M Property Maintenance, I would like a free quote.',
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      `Email: ${formData.email}`,
      `Service: ${formData.service}`,
      `Message: ${formData.message}`,
    ].join('\n');

    window.location.href = `${whatsappUrl}?text=${encodeURIComponent(message)}`;
  };

  return (
    <PageShell eyebrow="Contact" title="Tell us what your property needs">
      <div className="contact-layout">
        <form className="contact-form">
          <label>
            Name
            <input type="text" name="name" placeholder="Your name" value={formData.name} onChange={updateField} />
          </label>
          <label>
            Phone
            <input type="tel" name="phone" placeholder="Your phone number" value={formData.phone} onChange={updateField} />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="Your email address" value={formData.email} onChange={updateField} />
          </label>
          <label>
            Service required
            <select name="service" value={formData.service} onChange={updateField}>
              <option value="" disabled>
                Select a service
              </option>
              {propertyServices.map((service) => (
                <option key={service.title} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>
          </label>
          <label className="full">
            Message
            <textarea
              name="message"
              rows="6"
              placeholder="Tell us a little about the job"
              value={formData.message}
              onChange={updateField}
            />
          </label>
          <button className="btn primary form-button" type="button" onClick={sendToWhatsapp}>
            Send Enquiry <ArrowRight size={18} />
          </button>
        </form>
        <aside className="contact-card">
          <h2>Free quotes & site visits</h2>
          <p>
            Share the basics and B&M will come back with practical advice and a competitive price.
          </p>
          <div>
            <Phone size={19} />
            <span>Call today: {phoneNumber}</span>
          </div>
          <div>
            <Mail size={19} />
            <span>WhatsApp enquiries welcome</span>
          </div>
          <div>
            <MapPin size={19} />
            <span>Roofing, landscaping and outdoor maintenance</span>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}

function PageShell({ eyebrow, title, children }) {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
      </section>
      <section className="section page-content">{children}</section>
    </>
  );
}

function ServiceCard({ service }) {
  const Icon = service.icon;
  return (
    <article className={service.roof ? 'service-card roof-service' : 'service-card'}>
      <span className="service-icon">
        <Icon size={24} />
      </span>
      <h3>{service.title}</h3>
      <p>{service.text}</p>
    </article>
  );
}

function GalleryCard({ item }) {
  return (
    <article className="gallery-card">
      <img src={item.image} alt={item.title} />
      <div>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
      </div>
    </article>
  );
}

function ContactBand({ goTo, compact = false }) {
  return (
    <section className={compact ? 'contact-band compact-band' : 'contact-band'}>
      <div>
        <p className="eyebrow">Let us take care of the rest</p>
        <h2>Get a free quote from B&M</h2>
        <p>Call or WhatsApp {phoneNumber} for roofing, landscaping and property maintenance.</p>
      </div>
      <button className="btn primary light" onClick={() => goTo('Contact')}>
        Contact Us <ArrowRight size={18} />
      </button>
    </section>
  );
}

function Footer({ goTo }) {
  return (
    <footer className="footer">
      <div>
        <strong>B&M Property Maintenance</strong>
        <p>Roofing, landscaping and practical outdoor property care. Est. 2024.</p>
      </div>
      <div className="footer-socials" aria-label="Social links">
        <a href="#" aria-label="B&M Property Maintenance on Facebook">
          <Facebook size={21} />
        </a>
        <a href="#" aria-label="B&M Property Maintenance on Instagram">
          <Instagram size={21} />
        </a>
        <button onClick={() => goTo('Contact')} aria-label="Contact B&M Property Maintenance">
          <Mail size={21} />
        </button>
      </div>
    </footer>
  );
}

function Testimonials() {
  return (
    <section className="testimonials" aria-label="Customer testimonials">
      <div className="section-heading compact-heading">
        <p className="eyebrow">Testimonials</p>
        <h2>Trusted for tidy, practical property care</h2>
      </div>
      <div className="testimonial-row">
        {testimonials.map((testimonial) => (
          <article className="testimonial-card" key={testimonial.name}>
            <div className="stars" aria-label="Five star review">
              <Star size={17} fill="currentColor" />
              <Star size={17} fill="currentColor" />
              <Star size={17} fill="currentColor" />
              <Star size={17} fill="currentColor" />
              <Star size={17} fill="currentColor" />
            </div>
            <p>{testimonial.quote}</p>
            <strong>{testimonial.name}</strong>
            <span>{testimonial.detail}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function BMToolsLogo({ large = false }) {
  return (
    <img
      className={large ? 'tools-logo-image large' : 'tools-logo-image'}
      src="/images/bm-tools-logo.png"
      alt="B&M logo with a hammer and shovel"
    />
  );
}

createRoot(document.getElementById('root')).render(<App />);

