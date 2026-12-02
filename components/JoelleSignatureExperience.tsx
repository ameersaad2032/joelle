"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight, Check,
  MapPin, Menu, Phone, ScanFace, ShieldCheck, X
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { getHomePath, getServicePath, localeCopy, type Locale } from "@/lib/joelle-locales";

const media = "https://joellesc.iq/wp-content/uploads/2024/08/";
const phoneDisplay = "0786 448 9988";
const phoneLink = "+9647864489988";
const email = "dr-zain.jamal@joellesc.iq";
const mapLink = "https://maps.app.goo.gl/YuN22yhGQP3rZBz88";

const caseImages = [
  { before: media + "sss1.webp", after: media + "sss2.webp" },
  { before: media + "gg1.webp", after: media + "gg2.webp" },
  { before: media + "aaaa1.webp", after: media + "aaaa2.webp" },
  { before: media + "qq1.webp", after: media + "qq2.webp" },
  { before: media + "221.webp", after: media + "ee2.webp" },
  { before: media + "dd1.webp", after: media + "dd2.webp" }
];

const markPathA = "M53.25 0 C69 0 79.5 11.25 79.5 27.75 L79.5 59.25 C79.5 75.75 69.75 89.25 54.75 96.75 C60.75 87 63.75 76.5 63.75 62.25 L63.75 28.5 C63.75 19.5 58.5 13.5 49.5 13.5 Z";
const markPathB = "M2.25 62.25 C12.75 51.75 26.25 46.5 41.25 46.5 L54.75 46.5 C51.75 60.75 41.25 72.75 26.25 77.25 C14.25 80.25 4.5 75.75 .75 68.25 C0 66 .75 63.75 2.25 62.25 Z";

function AnimatedMark({ reduced }: { reduced: boolean }) {
  return <div className="js-mark-scene" aria-hidden="true">
    <motion.svg className="js-mark-orbit js-mark-orbit-a" viewBox="0 0 500 500" animate={reduced ? undefined : { rotate: 360 }} transition={{ duration: 48, repeat: Infinity, ease: "linear" }}>
      <circle cx="250" cy="250" r="226" />
      <circle cx="250" cy="250" r="184" />
      <path d="M250 0 V500 M0 250 H500" />
      <path d="M250 24 A226 226 0 0 1 476 250" strokeDasharray="2 9" />
    </motion.svg>
    <motion.svg className="js-mark-orbit js-mark-orbit-b" viewBox="0 0 500 500" animate={reduced ? undefined : { rotate: -360 }} transition={{ duration: 64, repeat: Infinity, ease: "linear" }}>
      <circle cx="250" cy="250" r="148" />
      <path d="M250 72 L250 428 M72 250 L428 250" />
      <circle cx="250" cy="102" r="4" />
      <circle cx="398" cy="250" r="3" />
    </motion.svg>
    <svg className="js-mark-symbol" viewBox="0 0 79.5 96.75">
      <motion.path d={markPathA} initial={reduced ? false : { opacity: 0, y: -22, rotate: 5 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: reduced ? 0 : 1.15, delay: .25, ease: [.22, 1, .36, 1] }} />
      <motion.path d={markPathB} initial={reduced ? false : { opacity: 0, x: -24, rotate: -8 }} animate={{ opacity: 1, x: 0, rotate: 0 }} transition={{ duration: reduced ? 0 : 1.05, delay: .65, ease: [.22, 1, .36, 1] }} />
    </svg>
    <motion.span className="js-mark-coordinate" animate={reduced ? undefined : { opacity: [.35, .9, .35], scale: [.85, 1.1, .85] }} transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }} />
  </div>;
}

function AppointmentDialog({ locale, open, onClose }: { locale: Locale; open: boolean; onClose: () => void }) {
  const t = localeCopy[locale];
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open, onClose]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const phone = String(data.get("phone") || "");
    const treatment = String(data.get("treatment") || t.appointment.general);
    const message = locale === "en"
      ? "Hello JOELLE, I would like to arrange a consultation.\nName: " + name + "\nPhone: " + phone + "\nService of interest: " + treatment
      : locale === "ku"
        ? "سڵاو ناوەندی جوێل، دەمەوێت کاتێک بۆ ڕاوێژ ڕێکبخەم.\nناو: " + name + "\nژمارەی مۆبایل: " + phone + "\nخزمەتگوزاری: " + treatment
        : "مرحباً مركز جويل، أرغب بتنسيق موعد استشارة.\nالاسم: " + name + "\nرقم الهاتف: " + phone + "\nالخدمة: " + treatment;
    window.location.href = "https://wa.me/9647864489988?text=" + encodeURIComponent(message);
  };

  return <AnimatePresence>{open && <motion.div className="js-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <motion.div className="js-modal" role="dialog" aria-modal="true" aria-labelledby="js-modal-title" initial={reduced ? false : { opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 14 }} transition={{ duration: reduced ? 0 : .32 }}>
      <button className="js-modal-close" onClick={onClose} aria-label={t.appointment.close}><X size={19} /></button>
      <span className="js-kicker">{t.appointment.eyebrow}</span>
      <h2 id="js-modal-title">{t.appointment.title}</h2>
      <p>{t.appointment.description}</p>
      <form onSubmit={submit}>
        <label>{t.appointment.name}<input name="name" autoComplete="name" placeholder={t.appointment.namePlaceholder} required /></label>
        <label>{t.appointment.phone}<input name="phone" type="tel" autoComplete="tel" placeholder={t.appointment.phonePlaceholder} required /></label>
        <label>{t.appointment.treatment}<select name="treatment" defaultValue={t.appointment.general}><option>{t.appointment.general}</option>{t.services.map((service) => <option key={service.slug}>{service.title}</option>)}</select></label>
        <button className="js-button js-button-dark" type="submit">{t.appointment.submit} <ArrowUpLeft size={17} /></button>
      </form>
      <small>{t.appointment.privacy}</small>
      <a className="js-modal-phone" href={"tel:" + phoneLink}><Phone size={15} /> {phoneDisplay}</a>
    </motion.div>
  </motion.div>}</AnimatePresence>;
}

export default function JoelleSignatureExperience({ locale }: { locale: Locale }) {
  const t = localeCopy[locale];
  const dir = t.dir;
  const pageRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [activeCase, setActiveCase] = useState(0);
  const [comparison, setComparison] = useState(50);
  const [openFaq, setOpenFaq] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: pageRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: .22 });
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(heroProgress, [0, 1], [0, 115]);
  const heroScale = useTransform(heroProgress, [0, 1], [1.04, 1.16]);
  const service = t.services[activeService];
  const caseStudy = caseImages[activeCase];

  useEffect(() => {
    document.documentElement.lang = locale === "ku" ? "ckb" : locale;
    document.documentElement.dir = dir;
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.documentElement.lang = "ar";
      document.documentElement.dir = "rtl";
    };
  }, [locale, dir]);

  const navItems = [
    { label: t.nav.about, href: "#manifesto" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.specialist, href: "#specialist" },
    { label: t.nav.technology, href: "#digital" },
    { label: t.nav.results, href: "#results" },
    { label: t.nav.contact, href: "#contact" }
  ];

  const nextCase = () => { setActiveCase((current) => (current + 1) % caseImages.length); setComparison(50); };
  const previousCase = () => { setActiveCase((current) => (current - 1 + caseImages.length) % caseImages.length); setComparison(50); };

  return <main ref={pageRef} className={"joelle-signature js-" + locale} dir={dir} lang={locale === "ku" ? "ckb" : locale} id="main-content">
    <motion.div className="js-progress" style={{ scaleX: progress }} aria-hidden="true" />
    <header className={"js-header" + (isScrolled ? " is-scrolled" : "") + (menuOpen ? " menu-open" : "")}>
      <div className="js-header-inner">
        <a className="js-brand" href={getHomePath(locale)} aria-label="JOELLE home">
          <img src="/joelle/brand/joelle-mark.svg" alt="" />
          <span><strong>JOELLE</strong><small>AESTHETIC DENTISTRY</small></span>
        </a>
        <nav className={"js-nav" + (menuOpen ? " is-open" : "")} aria-label={locale === "en" ? "Main navigation" : locale === "ku" ? "ڕێنمایی سەرەکی" : "التنقل الرئيسي"}>
          {navItems.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
          <div className="js-languages" aria-label="Language">
            {(["ar", "en", "ku"] as Locale[]).map((code) => <a key={code} href={getHomePath(code)} lang={code === "ku" ? "ckb" : code} aria-current={locale === code ? "page" : undefined} className={locale === code ? "is-current" : ""}>{code === "ar" ? "عربي" : code === "en" ? "EN" : "کوردی"}</a>)}
          </div>
        </nav>
        <div className="js-header-actions">
          <a className="js-call" href={"tel:" + phoneLink} aria-label={t.contact.call}><Phone size={16} /></a>
          <button className="js-button js-button-header" onClick={() => setBookingOpen(true)}>{t.contact.primary} <ArrowUpLeft size={16} /></button>
          <button className="js-menu" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </div>
    </header>

    <nav className="js-side-index" aria-label="Page sections">
      <span>JOELLE / 01—06</span>
      {["home", "manifesto", "services", "specialist", "digital", "results", "contact"].map((id, index) => <a key={id} href={"#" + id} aria-label={"Section " + (index + 1)}><i /><small>0{index + 1}</small></a>)}
    </nav>

    <section className="js-hero" id="home" ref={heroRef}>
      <motion.div className="js-hero-photo" style={{ y: heroY, scale: heroScale }}>
        <img src={media + "ee2.webp"} alt={locale === "en" ? "A close view of a smile from JOELLE's published clinical work" : locale === "ku" ? "وێنەیەک لە پێکەنین لە کارە بڵاوکراوەکانی جوێل" : "صورة ابتسامة من الحالات المنشورة لمركز جويل"} fetchPriority="high" />
      </motion.div>
      <div className="js-hero-wash" aria-hidden="true" />
      <div className="js-hero-grid" aria-hidden="true"><span /><span /><span /><span /><i /></div>
      <div className="js-hero-content">
        <div className="js-hero-copy">
          <span className="js-kicker"><i />{t.hero.eyebrow}</span>
          <h1>{t.hero.title}<br /><em>{t.hero.highlight}</em></h1>
          <p>{t.hero.description}</p>
          <div className="js-hero-actions">
            <button className="js-button js-button-sand" onClick={() => setBookingOpen(true)}>{t.hero.primary} <ArrowUpLeft size={18} /></button>
            <a className="js-link-light" href="#manifesto">{t.hero.secondary} <ArrowDown size={16} /></a>
          </div>
          <div className="js-hero-caption"><span>01 / BAGHDAD</span><i /><span>{t.hero.note}</span></div>
        </div>
        <div className="js-hero-emblem">
          <AnimatedMark reduced={!!reduced} />
          <span className="js-emblem-label">CARE / IN BALANCE</span>
          <span className="js-emblem-coordinate">33°18' N — 44°21' E</span>
        </div>
      </div>
      <div className="js-hero-bottom"><span>SCROLL TO DISCOVER</span><span className="js-scroll-line" /><span>JOELLE SPECIALIZED CENTER · BAGHDAD</span></div>
      <span className="js-hero-vertical">PRECISION · BALANCE · CONTINUITY</span>
    </section>

    <div className="js-marquee" aria-hidden="true"><div className="js-marquee-track"><span>PRECISION</span><i>✳</i><span>BALANCE</span><i>✳</i><span>CONTINUITY</span><i>✳</i><span>PRECISION</span><i>✳</i><span>BALANCE</span><i>✳</i><span>CONTINUITY</span><i>✳</i></div></div>

    <section className="js-manifesto" id="manifesto">
      <div className="js-manifesto-top"><span>01 / THE JOELLE POINT OF VIEW</span><span>CARE, IN BALANCE.</span></div>
      <div className="js-manifesto-main">
        <motion.div className="js-manifesto-mark" initial={reduced ? false : { opacity: 0, rotate: -18, scale: .82 }} whileInView={{ opacity: .13, rotate: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 1.1 }}><img src="/joelle/brand/joelle-mark.svg" alt="" /></motion.div>
        <span className="js-kicker"><i />{t.about.eyebrow}</span>
        <h2>{t.about.title}<br /><em>{t.about.highlight}</em></h2>
        <p>{t.about.description} {t.about.note}</p>
      </div>
      <div className="js-manifesto-foot"><span>ALIGNMENT / BALANCE / CONTINUITY</span><span>02 — 06</span></div>
    </section>

    <section className="js-services" id="services">
      <div className="js-section-head js-section-head-dark">
        <span className="js-section-index">02</span>
        <div><span className="js-kicker"><i />{t.servicesIntro.eyebrow}</span><h2>{t.servicesIntro.title}<br /><em>{t.servicesIntro.highlight}</em></h2></div>
        <p>{t.servicesIntro.description}</p>
      </div>
      <div className="js-services-stage">
        <div className="js-service-list" role="tablist" aria-orientation="vertical" aria-label={t.nav.services}>
          {t.services.map((item, index) => <button key={item.slug} role="tab" aria-selected={activeService === index} aria-controls="js-service-feature" id={"js-service-tab-" + item.slug} className={"js-service-tab" + (activeService === index ? " is-active" : "")} onClick={() => setActiveService(index)} onMouseEnter={() => setActiveService(index)} onFocus={() => setActiveService(index)}>
            <span className="js-service-no">{item.number}</span><span className="js-service-name"><small>{item.en}</small><strong>{item.title}</strong></span><span className="js-service-arrow">{activeService === index ? <ArrowUpLeft size={20} /> : "+"}</span>
          </button>)}
          <small className="js-service-disclaimer">{t.servicesIntro.disclaimer}</small>
        </div>
        <div className="js-service-feature" id="js-service-feature" role="tabpanel" aria-labelledby={"js-service-tab-" + service.slug}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.img key={service.slug} src={service.image} alt={service.title} initial={reduced ? false : { opacity: 0, scale: 1.06, clipPath: "inset(0 0 0 12%)" }} animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0 0 0)" }} exit={{ opacity: 0, scale: .98 }} transition={{ duration: reduced ? 0 : .7, ease: [.22, 1, .36, 1] }} />
          </AnimatePresence>
          <div className="js-service-image-shade" />
          <div className="js-service-feature-copy">
            <span>{service.number} / {service.en}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <a href={getServicePath(locale, service.slug)}>{t.servicesIntro.open} <ArrowUpLeft size={17} /></a>
          </div>
          <span className="js-service-image-vertical">JOELLE / SPECIALIZED DENTISTRY</span>
        </div>
      </div>
      <div className="js-services-foot"><span>04 SPECIALIZED PATHWAYS</span><span>ONE PERSONALIZED CLINICAL PLAN</span></div>
    </section>

    <section className="js-specialist" id="specialist">
      <div className="js-specialist-image">
        <motion.img src={media + "290_result.webp"} alt={t.specialist.name} initial={reduced ? false : { scale: 1.12 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 1.4, ease: [.22, 1, .36, 1] }} />
        <span className="js-specialist-image-label">THE HUMAN SIDE OF CARE</span>
      </div>
      <div className="js-specialist-copy">
        <span className="js-section-index">03</span>
        <span className="js-kicker"><i />{t.specialist.eyebrow}</span>
        <h2>{t.specialist.title}<br /><em>{t.specialist.highlight}</em></h2>
        <p>{t.specialist.description}</p>
        <div className="js-doctor-signature"><span>{t.specialist.name}</span><small>{t.specialist.role}</small></div>
        <a href="https://joellesc.iq/" target="_blank" rel="noreferrer">{t.specialist.link} <ArrowUpLeft size={17} /></a>
      </div>
    </section>

    <section className="js-digital" id="digital">
      <div className="js-digital-copy">
        <span className="js-section-index">04</span>
        <span className="js-kicker"><i />{t.digital.eyebrow}</span>
        <h2>{t.digital.title}<br /><em>{t.digital.highlight}</em></h2>
        <p>{t.digital.description}</p>
        <a className="js-button js-button-dark" href="https://joellesc.iq/ai-smile-assistance-ar/" target="_blank" rel="noreferrer">{t.digital.button} <ScanFace size={17} /></a>
        <small>{t.digital.note}</small>
      </div>
      <div className="js-digital-diagram">
        <div className="js-digital-diagram-head"><span>JOELLE / DIGITAL SMILE</span><span>01—04</span></div>
        <div className="js-digital-orbit" aria-hidden="true"><i /><i /><i /></div>
        <div className="js-digital-steps">
          {t.digital.steps.map((step, index) => <motion.div key={step.title} className="js-digital-step" initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : .55, delay: index * .12 }}>
            <span>0{index + 1}</span><i>{index === 0 ? <ScanFace size={19} /> : index === 1 ? <ShieldCheck size={19} /> : index === 2 ? <Check size={19} /> : <ArrowUpRight size={19} />}</i><strong>{step.title}</strong><small>{step.description}</small>
          </motion.div>)}
        </div>
        <div className="js-digital-diagram-foot"><span>VISUAL REVIEW</span><span>NOT A CLINICAL DIAGNOSIS</span></div>
      </div>
    </section>

    <section className="js-results" id="results">
      <div className="js-results-head">
        <span className="js-section-index">05</span>
        <div><span className="js-kicker"><i />{t.cases.eyebrow}</span><h2>{t.cases.title}<br /><em>{t.cases.highlight}</em></h2></div>
        <p>{t.cases.description}</p>
      </div>
      <div className="js-case-workspace">
        <div className="js-case-top"><span>CLINICAL ARCHIVE / CASE {String(activeCase + 1).padStart(2, "0")}</span><span>0{activeCase + 1} <i /> 06</span></div>
        <div className="js-case-image" dir="ltr">
          <img className="js-case-before" src={caseStudy.before} alt={t.cases.before + " — case " + (activeCase + 1)} draggable={false} />
          <div className="js-case-after" style={{ clipPath: "inset(0 0 0 " + comparison + "%)" }}><img src={caseStudy.after} alt={t.cases.after + " — case " + (activeCase + 1)} draggable={false} /></div>
          <div className="js-case-divider" style={{ left: comparison + "%" }}><span><ArrowLeft size={13} /><ArrowRight size={13} /></span></div>
          <span className="js-case-tag js-case-tag-before">{t.cases.before}</span><span className="js-case-tag js-case-tag-after">{t.cases.after}</span>
          <input type="range" min="0" max="100" value={comparison} onChange={(event) => setComparison(Number(event.target.value))} aria-label={t.cases.drag} />
        </div>
        <div className="js-case-controls">
          <span>{t.cases.drag}</span>
          <div><button onClick={previousCase} aria-label="Previous case"><ArrowRight size={18} /></button><button onClick={nextCase} aria-label="Next case"><ArrowLeft size={18} /></button></div>
          <span>IMAGES / JOELLE ARCHIVE</span>
        </div>
        <div className="js-case-thumbs">{caseImages.map((item, index) => <button key={item.after} className={activeCase === index ? "is-active" : ""} onClick={() => { setActiveCase(index); setComparison(50); }} aria-label={"Show case " + (index + 1)} aria-pressed={activeCase === index}><img src={item.after} alt="" loading="lazy" /><span>0{index + 1}</span></button>)}</div>
      </div>
      <p className="js-results-note">{t.cases.note}</p>
    </section>

    <section className="js-contact" id="contact">
      <div className="js-contact-orbit" aria-hidden="true"><span /><i /></div>
      <div className="js-contact-top"><span className="js-section-index">06</span><span>JOELLE / BAGHDAD / IRAQ</span></div>
      <div className="js-contact-main">
        <span className="js-kicker js-kicker-light"><i />{t.contact.eyebrow}</span>
        <h2>{t.contact.title}<br /><em>{t.contact.highlight}</em></h2>
        <p>{t.contact.description}</p>
        <div className="js-contact-actions"><button className="js-button js-button-sand" onClick={() => setBookingOpen(true)}>{t.contact.primary} <ArrowUpLeft size={18} /></button><a href={"tel:" + phoneLink}><Phone size={16} />{phoneDisplay}</a></div>
      </div>
      <div className="js-contact-details">
        <div><span>{t.contact.visit}</span><p><MapPin size={16} />{t.contact.address}</p><a href={mapLink} target="_blank" rel="noreferrer">{t.contact.map} <ArrowUpLeft size={15} /></a></div>
        <div><span>{t.contact.call}</span><a href={"tel:" + phoneLink}>{phoneDisplay}</a></div>
        <div><span>{t.contact.email}</span><a href={"mailto:" + email}>{email}</a></div>
      </div>
      <footer className="js-footer">
        <a className="js-brand" href={getHomePath(locale)}><img src="/joelle/brand/joelle-mark.svg" alt="" /><span><strong>JOELLE</strong><small>AESTHETIC DENTISTRY</small></span></a>
        <span>CARE, IN BALANCE.</span>
        <small>© JOELLE · BAGHDAD · 2026</small>
      </footer>
    </section>

    <div className="js-mobile-dock"><a href={"tel:" + phoneLink}><Phone size={16} />{t.contact.call}</a><button onClick={() => setBookingOpen(true)}>{t.contact.primary} <ArrowUpLeft size={16} /></button></div>
    <AppointmentDialog locale={locale} open={bookingOpen} onClose={() => setBookingOpen(false)} />
  </main>;
}
