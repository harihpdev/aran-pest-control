import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronDown,
  Menu, ShieldCheck, Building2, House, Phone, MapPin, Mail, X, Sparkles
} from "lucide-react";

const services = [
  { no: "01", title: "Termite treatment", desc: "Inspection-led termite care for new builds and existing properties.", tag: "OUR SPECIALITY", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85", featured: true },
  { no: "02", title: "Cockroach control", desc: "Targeted treatment and prevention guidance for homes and workplaces.", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=85" },
  { no: "03", title: "Rodent control", desc: "Assessment, control and proofing recommendations for your property.", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85" },
  { no: "04", title: "Bed bug treatment", desc: "A careful plan for affected rooms, furniture and follow-up support.", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85" },
  { no: "05", title: "Mosquito control", desc: "Breeding-site assessment, treatment and practical prevention advice.", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85" },
  { no: "06", title: "Ant control", desc: "Identify activity and apply a considered plan for recurring ant issues.", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85" },
  { no: "07", title: "Fly control", desc: "Treatment recommendations informed by breeding areas and sanitation.", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85" },
  { no: "08", title: "Lizard & bird management", desc: "Property assessment and practical exclusion or deterrent guidance.", image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=85" },
  { no: "09", title: "General pest management", desc: "Customized pest management for residential, commercial and industrial spaces.", image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=900&q=85" },
];

const customers = [
  "Hotel Mohammed", "Grill Junction, Kinathukadavu", "LMN Hajjiyar Briyani", "Green Tea Restaurant",
  "Gokul Enterprises", "Mud Cups Restaurant", "Je Je Travels", "Ayeshama Briyani",
  "Mohabbath Restaurant", "Abitha Briyani", "T&T Restaurant", "Dussel Contract Private Limited",
  "City Cake Restaurants", "BEM (Burhani Engineering Mart)", "KVR Constructions", "AVM Labs",
];

const workPhotos = [
  { image: "works/Aran work photos 1.jpg", alt: "Technician carrying out an outdoor pest treatment", title: "Outdoor pest treatment", type: "FIELD WORK", layout: "medium" },
  { image: "works/Aran work photos 3.jpg", alt: "Technician treating the edge of an interior floor", title: "Interior treatment", type: "PROPERTY CARE", layout: "tall" },
  { image: "works/Aran work photos 4.png", alt: "Aran technician at work on a property", title: "On-site protection", type: "FIELD WORK", layout: "medium" },
  { image: "works/Aran work photos 5.png", alt: "Pest control service in progress", title: "Treatment in progress", type: "PROPERTY CARE", layout: "short" },
  { image: "works/Aran work photos 6.png", alt: "Aran team carrying out pest control work", title: "Professional pest care", type: "FIELD WORK", layout: "medium" },
  { image: "works/Aran work photos 7.jpg", alt: "Technician drilling treatment points into an exterior wall", title: "Termite protection", type: "STRUCTURAL CARE", layout: "tall" },
  { image: "works/Aran work photos 8.jpg", alt: "Technician preparing pest control equipment", title: "Preparing for treatment", type: "FIELD WORK", layout: "wide" },
  { image: "works/Aran work photos 9.png", alt: "Aran technician completing a pest control service", title: "Care on every visit", type: "PROPERTY CARE", layout: "medium" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="site-shell">
      <div className="topline">
        <span>PROFESSIONAL PEST MANAGEMENT</span>
        <span className="topline-right"><MapPin size={12} /> CHENNAI <i /> COIMBATORE</span>
      </div>

      <header className="header">
        <a className="brand" href="#home" aria-label="Aran home" onClick={closeMenu}>
          <img className="brand-logo" src={`${import.meta.env.BASE_URL}aran-logo.png`} alt="" />
          <span className="brand-copy"><strong>Aran</strong><small>PEST CONTROL</small></span>
        </a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a href="#services" onClick={closeMenu}>Services <ChevronDown size={13}/></a>
          <a href="#our-work" onClick={closeMenu}>Our work</a>
          <a href="#sectors" onClick={closeMenu}>Who we protect</a>
          <a href="#locations" onClick={closeMenu}>Locations</a>
          <a href="#contact" onClick={closeMenu} className="mobile-contact">Contact</a>
        </nav>
        <a className="header-cta" href="#contact">Book an inspection <ArrowUpRight size={15}/></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X/> : <Menu/>}
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-shade" />
          <div className="hero-content">
            <motion.div initial="hidden" animate="visible" variants={fadeUp}>
              <div className="eyebrow eyebrow-light"><span className="eyebrow-line"/> PEST GONE. PEACE ON.</div>
              <h1>Protect what<br/><em>you've built.</em></h1>
              <p className="hero-lede">Expert termite protection and considered pest management for the places that matter most.</p>
              <div className="hero-actions">
                <a className="button button-lime" href="#contact">Arrange an inspection <ArrowUpRight size={17}/></a>
                <a className="text-link light-link" href="#services">Explore our services <ArrowDownRight size={16}/></a>
              </div>
            </motion.div>
          </div>
          <div className="hero-bottom">
            <span>RESIDENTIAL & COMMERCIAL</span>
            <span className="hero-scroll">SCROLL TO EXPLORE <span className="scroll-rule"/></span>
            <span>CHENNAI · COIMBATORE</span>
          </div>
          <div className="hero-index">01 <span/> 04</div>
        </section>

        <section className="intro section-pad" id="approach">
          <motion.div className="intro-aside" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <span className="section-kicker">01 / THE ARAN APPROACH</span>
            <div className="intro-stamp"><ShieldCheck size={25}/><span>CARE IN<br/>EVERY DETAIL</span></div>
          </motion.div>
          <motion.div className="intro-main" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2>Safe, reliable care.<br/><em>Trust built through service.</em></h2>
            <div className="intro-bottom">
              <p>Aran Pest Control provides safe, effective and reliable pest management for residential, commercial and industrial properties. Our trained technicians use thoughtful treatment plans and eco-conscious practices to protect people, pets and the places they depend on.</p>
              <a className="circle-link" href="#services" aria-label="Explore our services"><ArrowDownRight/></a>
            </div>
          </motion.div>
        </section>

        <section className="speciality">
          <div className="speciality-photo">
            <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1500&q=90" alt="Contemporary home with warm natural materials" />
            <div className="photo-caption"><span>STRUCTURAL PROTECTION</span><span>01 — 03</span></div>
          </div>
          <div className="speciality-copy">
            <span className="section-kicker section-kicker-light">OUR SPECIALITY / TERMITE PROTECTION</span>
            <h2>What you can't see<br/>can matter <em>the most.</em></h2>
            <p>Termites can compromise timber and structures quietly. The right response starts with understanding the property, identifying the concern and choosing an appropriate treatment approach.</p>
            <ul className="check-list">
              <li><Check size={15}/> Experienced and trained technicians</li>
              <li><Check size={15}/> Inspection-led, customized plans</li>
              <li><Check size={15}/> Safe methods and quality-approved products</li>
              <li><Check size={15}/> Prevention advice and follow-up support</li>
            </ul>
            <a className="button button-outline-light" href="#contact">Talk to our team <ArrowUpRight size={16}/></a>
            <span className="speciality-watermark">A</span>
          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="section-heading">
            <div>
              <span className="section-kicker">02 / WHAT WE DO</span>
              <h2>Complete care.<br/><em>Thoughtfully delivered.</em></h2>
            </div>
            <p>We serve homes, businesses and organizations across Tamil Nadu with customized plans, prompt service and reliable follow-up.</p>
          </div>
          <div className="service-grid">
            {services.map((s, i) => (
              <motion.a href="#contact" className={`service-card ${s.featured ? "service-featured" : ""}`} key={s.no}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: .5, delay: (i % 4) * .07 }}>
                <div className="service-image"><img src={s.image} alt="" loading="lazy"/><span className="service-number">{s.no}</span><span className="service-arrow"><ArrowUpRight size={18}/></span></div>
                <div className="service-info">
                  {s.tag && <span className="service-tag">{s.tag}</span>}
                  <h3>{s.title}</h3><p>{s.desc}</p>
                </div>
              </motion.a>
            ))}
          </div>
          <div className="services-foot"><span>CUSTOMIZED PLANS · COMPETITIVE PRICING</span><a className="text-link" href="#contact">Request a service plan <ArrowUpRight size={15}/></a></div>
        </section>

        <section className="work-section section-pad" id="our-work">
          <div className="section-heading work-heading">
            <div>
              <span className="section-kicker">03 / OUR WORK</span>
              <h2>Care in action.<br/><em>Across every property.</em></h2>
            </div>
            <p>A look at our team on site, preparing and carrying out treatments with care.</p>
          </div>
          <div className="work-gallery">
            {workPhotos.map((work) => (
              <figure className={`work-card work-card--${work.layout}`} key={work.image}>
                <img src={encodeURI(`${import.meta.env.BASE_URL}${work.image}`)} alt={work.alt} loading="lazy" />
                <span className="work-overlay" />
                <figcaption className="work-caption"><span>{work.type}</span><strong>{work.title}</strong></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="sectors" id="sectors">
          <div className="sectors-heading">
            <span className="section-kicker section-kicker-light">04 / WHO WE PROTECT</span>
            <h2>For every property.<br/><em>For every industry.</em></h2>
            <p className="sectors-lede">From homes and offices to healthcare, education, hospitality, warehouses and construction sites, our plans are shaped around the property and the pest concern.</p>
          </div>
          <div className="sector-panels">
            <article className="sector-card sector-home">
              <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85" alt="Warm contemporary residential interior" loading="lazy"/>
              <div className="sector-overlay"/>
              <div className="sector-content"><House size={21}/><span>RESIDENTIAL</span><h3>Comfort and care<br/>for the spaces<br/>you call home.</h3><a href="#contact">Home pest management <ArrowUpRight size={16}/></a></div>
            </article>
            <article className="sector-card sector-business">
              <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85" alt="Contemporary commercial office" loading="lazy"/>
              <div className="sector-overlay"/>
              <div className="sector-content"><Building2 size={21}/><span>COMMERCIAL & INDUSTRIAL</span><h3>Reliable protection<br/>for the places<br/>people depend on.</h3><a href="#contact">Business pest management <ArrowUpRight size={16}/></a></div>
            </article>
          </div>
        </section>

        <section className="process section-pad">
          <div className="process-heading">
            <span className="section-kicker">05 / HOW WE WORK</span>
            <h2>Thoughtful service.<br/><em>From inspection to follow-up.</em></h2>
          </div>
          <div className="process-steps">
            <div className="process-step"><span>01</span><div><h3>Inspect</h3><p>We visit the property and understand your concerns.</p></div></div>
            <div className="process-step"><span>02</span><div><h3>Identify</h3><p>We assess pest activity and the areas affected.</p></div></div>
            <div className="process-step"><span>03</span><div><h3>Plan</h3><p>We recommend a treatment plan suited to the property.</p></div></div>
            <div className="process-step"><span>04</span><div><h3>Treat</h3><p>Our trained team carries out the agreed service professionally.</p></div></div>
            <div className="process-step"><span>05</span><div><h3>Guide</h3><p>We share relevant safety guidance and prevention steps.</p></div></div>
            <div className="process-step"><span>06</span><div><h3>Follow up</h3><p>We provide follow-up support when required.</p></div></div>
          </div>
        </section>

        <section className="trusted-clients section-pad">
          <div className="section-heading">
            <div>
              <span className="section-kicker">TRUSTED BY BUSINESSES ACROSS TAMIL NADU</span>
              <h2>Our work speaks<br/><em>through lasting trust.</em></h2>
            </div>
          </div>
          <div className="client-list">{customers.map((customer) => <span key={customer}>{customer}</span>)}</div>
        </section>

        <section className="locations" id="locations">
          <div className="locations-image"/>
          <div className="locations-content">
            <span className="section-kicker section-kicker-light">06 / WHERE WE WORK</span>
            <h2>Based in two cities.<br/><em>Serving Tamil Nadu.</em></h2>
            <p>Our teams are based in Chennai and Coimbatore. We aim to become one of Tamil Nadu's most trusted pest management providers through safe, effective service and outstanding customer support.</p>
            <div className="city-list">
              <div><span>01</span><strong>Chennai</strong><ArrowUpRight size={18}/><small>No. 2, Bharathiyar South 2nd Street, Palavanthangal, Chennai 600114</small></div>
              <div><span>02</span><strong>Coimbatore</strong><ArrowUpRight size={18}/><small>No. 25, First Floor, Thottayan Kovil Street, Katoor, Coimbatore 641009</small></div>
            </div>
            <small>Contact us to confirm service availability in your area.</small>
          </div>
        </section>

        <section className="cta-section section-pad" id="contact">
          <div className="cta-copy">
            <span className="section-kicker">07 / START A CONVERSATION</span>
            <h2>Let's make your<br/><em>space feel safer.</em></h2>
            <p>Tell us what you need help with. Our team can arrange an inspection and recommend the next step.</p>
            <a className="contact-detail" href="tel:+916374017914"><Phone size={17}/><span>Chennai: +91 63740 17914</span></a>
            <a className="contact-detail" href="tel:+919361418537"><Phone size={17}/><span>Coimbatore: +91 93614 18537</span></a>
            <a className="contact-detail" href="mailto:info.aranpestcontrol@gmail.com"><Mail size={17}/><span>info.aranpestcontrol@gmail.com</span></a>
          </div>
          <form className="enquiry-form" onSubmit={onSubmit}>
            {submitted ? (
              <div className="success-state"><div className="success-icon"><Check/></div><h3>Thank you for reaching out.</h3><p>This is a front-end demo form. Connect it to your business email or CRM to receive enquiries.</p><button type="button" className="text-link" onClick={() => setSubmitted(false)}>Send another enquiry <ArrowRight size={15}/></button></div>
            ) : <>
              <div className="form-top"><span>ENQUIRY FORM</span><span>01 — 04</span></div>
              <label>Your name<input required name="name" placeholder="Enter your name"/></label>
              <label>Phone number<input required name="phone" type="tel" placeholder="+91 00000 00000"/></label>
              <label>I'm looking for<select name="service" defaultValue=""><option value="" disabled>Select a service</option><option>Termite treatment</option><option>Cockroach control</option><option>Rodent control</option><option>Bed bug treatment</option><option>Mosquito control</option><option>Ant control</option><option>Fly control</option><option>Lizard and bird management</option><option>General pest management</option></select></label>
              <label>City<select name="city" defaultValue=""><option value="" disabled>Select your city</option><option>Chennai</option><option>Coimbatore</option><option>Other</option></select></label>
              <label className="full-label">A little about the issue<textarea name="message" rows={3} placeholder="Tell us what you have noticed (optional)"/></label>
              <button className="button button-dark form-submit" type="submit">Send enquiry <ArrowUpRight size={17}/></button>
              <p className="form-note">By submitting, you agree to be contacted about your enquiry.</p>
            </>}
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <a className="brand brand-footer" href="#home" aria-label="Aran home">
            <img className="brand-logo" src={`${import.meta.env.BASE_URL}aran-logo.png`} alt="" />
            <span className="brand-copy"><strong>Aran</strong><small>PEST CONTROL</small></span>
          </a>
          <p>Pest gone. Peace on.<br/>Safe, reliable pest management across Tamil Nadu.</p>
          <a className="footer-top" href="#home">BACK TO TOP <ArrowUpRight size={15}/></a>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Aran Pest Control. All rights reserved.</span><span>GSTIN: 33ACOFA9911C1ZJ</span><span>CHENNAI · COIMBATORE</span></div>
      </footer>

      <a className="floating-enquire" href="#contact"><Sparkles size={16}/> <span>Talk to Aran</span></a>
    </div>
  );
}

export default App;
