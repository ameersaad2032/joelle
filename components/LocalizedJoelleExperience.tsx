"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, MapPin, Menu, Phone,
  ScanFace, ShieldCheck, Sparkles, Stethoscope, X
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { getHomePath, getServicePath, localeCopy, type Locale } from "@/lib/joelle-locales";

const media = "https://joellesc.iq/wp-content/uploads/2024/08/";
const phoneDisplay = "0786 448 9988";
const phoneLink = "+9647864489988";
const email = "dr-zain.jamal@joellesc.iq";
const mapLink = "https://maps.app.goo.gl/YuN22yhGQP3rZBz88";

const caseImages = [
  { before: "sss1.webp", after: "sss2.webp" },
  { before: "gg1.webp", after: "gg2.webp" },
  { before: "aaaa1.webp", after: "aaaa2.webp" },
  { before: "qq1.webp", after: "qq2.webp" },
  { before: "221.webp", after: "ee2.webp" },
  { before: "dd1.webp", after: "dd2.webp" }
];

const articleLinks = [
  "https://joellesc.iq/%D8%B2%D9%8A%D8%AF-%D8%AC%D9%85%D8%A7%D9%84-%D9%8A%D9%86%D8%B5%D8%AD-%D8%A8%D8%B9%D8%AF%D9%85-%D8%A7%D9%84%D8%A5%D9%81%D8%B1%D8%A7%D8%B7-%D9%81%D9%8A-%D8%AA%D9%86%D8%A7%D9%88%D9%84-%D9%81%D9%88%D8%A7/",
  "https://joellesc.iq/%D8%A7%D9%84%D8%AA%D8%AF%D8%AE%D9%8A%D9%86-%D9%8A%D8%B9%D8%AF-%D8%A3%D9%87%D9%85-%D8%A3%D8%B3%D8%A8%D8%A7%D8%A8-%D8%A7%D9%84%D8%A5%D8%B5%D8%A7%D8%A8%D8%A9-%D8%A8%D8%B3%D8%B1%D8%B7%D8%A7%D9%86-%D8%A7/",
  "https://joellesc.iq/%D8%AD%D9%82%D9%8A%D9%82%D8%A9-%D8%B9%D9%84%D8%A7%D8%AC-%D8%B9%D8%B5%D8%A8-%D8%A7%D9%84%D8%A3%D8%B3%D9%86%D8%A7%D9%86-%D8%A8%D8%A7%D9%84%D9%83%D9%84%D9%88%D8%B1/"
];

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: reduced ? 0 : 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function LocaleSwitcher({ locale }: { locale: Locale }) {
  const items: { code: Locale; label: string }[] = [
    { code: "ar", label: "عربي" },
    { code: "en", label: "EN" },
    { code: "ku", label: "کوردی" }
  ];
  return <div className="jl-languages" aria-label={locale === "en" ? "Choose language" : "زمان هەڵبژێرە"}>
    {items.map((item) => <a key={item.code} href={getHomePath(item.code)} lang={item.code === "ku" ? "ckb" : item.code} aria-current={locale === item.code ? "page" : undefined} className={locale === item.code ? "is-current" : ""}>{item.label}</a>)}
  </div>;
}

function AppointmentDialog({ locale, open, onClose }: { locale: "en" | "ku"; open: boolean; onClose: () => void }) {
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
      ? "Hello JOELLE, I would like to arrange a consultation.\nName: " + name + "\nPhone: " + phone + "\nService of interest: " + treatment + "\nPlease contact me to arrange a suitable time."
      : "سڵاو ناوەندی جوێل، دەمەوێت کاتێک بۆ ڕاوێژ ڕێکبخەم.\nناو: " + name + "\nژمارەی مۆبایل: " + phone + "\nخزمەتگوزاری: " + treatment + "\nتکایە بۆ دیاریکردنی کاتێکی گونجاو پەیوەندیم پێوە بکەن.";
    window.location.href = "https://wa.me/9647864489988?text=" + encodeURIComponent(message);
  };
  return <AnimatePresence>{open && <motion.div className="jl-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <motion.div className="jl-modal" role="dialog" aria-modal="true" aria-labelledby="jl-modal-title" initial={reduced ? false : { opacity: 0, y: 20, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 14 }} transition={{ duration: reduced ? 0 : .32 }}>
      <button className="jl-modal-close" onClick={onClose} aria-label={t.appointment.close}><X size={20} /></button>
      <span className="jl-eyebrow">{t.appointment.eyebrow}</span>
      <h2 id="jl-modal-title">{t.appointment.title}</h2>
      <p>{t.appointment.description}</p>
      <form onSubmit={submit}>
        <label>{t.appointment.name}<input name="name" autoComplete="name" placeholder={t.appointment.namePlaceholder} required /></label>
        <label>{t.appointment.phone}<input name="phone" type="tel" autoComplete="tel" placeholder={t.appointment.phonePlaceholder} required /></label>
        <label>{t.appointment.treatment}<select name="treatment" defaultValue={t.appointment.general}><option>{t.appointment.general}</option>{t.services.map((service) => <option key={service.slug}>{service.title}</option>)}</select></label>
        <button className="jl-button jl-button-dark" type="submit">{t.appointment.submit} <ArrowUpRight size={17} /></button>
      </form>
      <small>{t.appointment.privacy}</small>
      <a className="jl-modal-phone" href={"tel:" + phoneLink}><Phone size={15} /> {phoneDisplay}</a>
    </motion.div>
  </motion.div>}</AnimatePresence>;
}

export default function LocalizedJoelleExperience({ locale }: { locale: "en" | "ku" }) {
  const t = localeCopy[locale];
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeCase, setActiveCase] = useState(0);
  const [comparison, setComparison] = useState(50);
  const [openFaq, setOpenFaq] = useState(0);
  const reduced = useReducedMotion();
  const dir = t.dir;

  useEffect(() => {
    document.documentElement.lang = locale === "ku" ? "ckb" : locale;
    document.documentElement.dir = dir;
    return () => {
      document.documentElement.lang = "ar";
      document.documentElement.dir = "rtl";
    };
  }, [locale, dir]);

  const navItems = [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.specialist, href: "#specialist" },
    { label: t.nav.technology, href: "#digital" },
    { label: t.nav.results, href: "#cases" },
    { label: t.nav.journal, href: "#journal" },
    { label: t.nav.contact, href: "#contact" }
  ];

  const changeCase = (direction: number) => {
    setActiveCase((current) => (current + direction + caseImages.length) % caseImages.length);
    setComparison(50);
  };

  return <main className={"joelle-experience jl-site jl-" + locale} dir={dir} lang={locale === "ku" ? "ckb" : locale}>
    <a className="jl-skip" href="#jl-main">{locale === "en" ? "Skip to content" : "بازدان بە ناوەڕۆک"}</a>
    <header className="jl-header">
      <div className="jl-header-inner">
        <a className="jl-brand" href={getHomePath(locale)} aria-label="JOELLE home">
          <img src="/joelle/brand/joelle-mark.svg" alt="" />
          <span><strong>JOELLE</strong><small>AESTHETIC DENTISTRY</small></span>
        </a>
        <nav className={"jl-nav" + (menuOpen ? " is-open" : "")} aria-label={locale === "en" ? "Main navigation" : "ڕێنمایی سەرەکی"}>
          {navItems.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
          <LocaleSwitcher locale={locale} />
        </nav>
        <div className="jl-header-actions">
          <a href={"tel:" + phoneLink} className="jl-call" aria-label={t.contact.call}><Phone size={17} /></a>
          <button className="jl-button jl-button-outline" onClick={() => setBookingOpen(true)}>{t.contact.primary} <ArrowUpRight size={16} /></button>
          <button className="jl-menu" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen} aria-label={locale === "en" ? (menuOpen ? "Close menu" : "Open menu") : (menuOpen ? "داخستنی لیست" : "کردنەوەی لیست")}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
    </header>

    <section className="jl-hero" id="jl-main">
      <div className="jl-hero-orbit jl-orbit-one" /><div className="jl-hero-orbit jl-orbit-two" />
      <div className="jl-container jl-hero-layout">
        <div className="jl-hero-copy">
          <Reveal>
            <span className="jl-eyebrow jl-eyebrow-light"><i />{t.hero.eyebrow}</span>
            <h1>{t.hero.title}<br /><em>{t.hero.highlight}</em></h1>
            <p>{t.hero.description}</p>
            <div className="jl-hero-actions">
              <button className="jl-button jl-button-sand" onClick={() => setBookingOpen(true)}>{t.hero.primary} <ArrowUpRight size={18} /></button>
              <a className="jl-text-link jl-text-link-light" href="#journey">{t.hero.secondary} <ArrowDown size={16} /></a>
            </div>
          </Reveal>
          <div className="jl-hero-meta"><span>01 / A MORE PERSONAL APPROACH</span><span>{t.hero.note}</span></div>
        </div>
        <Reveal className="jl-hero-visual">
          <img src={media + "ee2.webp"} alt={locale === "en" ? "Smile result published by JOELLE" : "پێکەنینێک لە ئەنجامە بڵاوکراوەکانی جوێل"} fetchPriority="high" />
          <span className="jl-photo-index">JOELLE / 01</span>
          <span className="jl-photo-caption">PRECISION · BALANCE · CONTINUITY</span>
        </Reveal>
      </div>
      <a className="jl-hero-bottom" href="#journey"><span>SCROLL TO EXPLORE</span><i /><span>{t.hero.secondary}</span></a>
    </section>

    <section className="jl-section jl-journey" id="journey">
      <div className="jl-container">
        <Reveal><SectionIntro number="01" eyebrow={t.journey.eyebrow} title={t.journey.title} highlight={t.journey.highlight} description={t.journey.description} /></Reveal>
        <div className="jl-journey-grid">
          {t.journey.steps.map((step, index) => <Reveal className="jl-journey-card" key={step.kicker} delay={index * .08}>
            <span className="jl-index">0{index + 1}</span><small>{step.kicker}</small><h3>{step.title}</h3><p>{step.description}</p><i />
          </Reveal>)}
        </div>
        <div className="jl-section-signature"><span>JOELLE</span><i /> CARE, IN BALANCE.</div>
      </div>
    </section>

    <section className="jl-section jl-about" id="about">
      <div className="jl-container jl-about-grid">
        <Reveal className="jl-about-image"><img src={media + "2432567_0_result.webp"} alt={locale === "en" ? "JOELLE clinical care" : "چاودێری پزیشکی لە جوێل"} /><span>JOELLE / CLINICAL CARE</span></Reveal>
        <Reveal className="jl-about-copy">
          <SectionIntro number="02" eyebrow={t.about.eyebrow} title={t.about.title} highlight={t.about.highlight} description={t.about.description} />
          <p>{t.about.note}</p>
          <a className="jl-text-link" href="#specialist">{t.about.link} <ArrowUpRight size={16} /></a>
          <div className="jl-principle-tags"><span>ALIGNMENT</span><span>BALANCE</span><span>CONTINUITY</span></div>
        </Reveal>
      </div>
    </section>

    <section className="jl-section jl-services" id="services">
      <div className="jl-container">
        <Reveal><SectionIntro number="03" eyebrow={t.servicesIntro.eyebrow} title={t.servicesIntro.title} highlight={t.servicesIntro.highlight} description={t.servicesIntro.description} light /></Reveal>
        <div className="jl-service-grid">
          {t.services.map((service) => <a className="jl-service-card" href={getServicePath(locale, service.slug)} key={service.slug}>
            <div className="jl-service-image"><img src={service.image} alt={service.title} loading="lazy" /><span>{service.number}</span></div>
            <div className="jl-service-copy"><small>{service.en}</small><h3>{service.title}</h3><p>{service.description}</p><span className="jl-service-link">{t.servicesIntro.open} <ArrowUpRight size={16} /></span></div>
          </a>)}
        </div>
        <p className="jl-service-disclaimer">{t.servicesIntro.disclaimer}</p>
      </div>
    </section>

    <section className="jl-section jl-specialist" id="specialist">
      <div className="jl-container jl-specialist-grid">
        <Reveal className="jl-specialist-copy">
          <SectionIntro number="04" eyebrow={t.specialist.eyebrow} title={t.specialist.title} highlight={t.specialist.highlight} description={t.specialist.description} />
          <div className="jl-doctor-name"><span>JOELLE / DENTAL SPECIALIST</span><h3>{t.specialist.name}</h3><p>{t.specialist.role}</p></div>
          <a className="jl-text-link" href="https://joellesc.iq/" target="_blank" rel="noreferrer">{t.specialist.link} <ArrowUpRight size={16} /></a>
        </Reveal>
        <Reveal className="jl-specialist-image"><img src={media + "290_result.webp"} alt={t.specialist.name} loading="lazy" /><span>EXPERTISE / TRUST / CARE</span></Reveal>
      </div>
    </section>

    <section className="jl-section jl-digital" id="digital">
      <div className="jl-container jl-digital-grid">
        <Reveal className="jl-digital-visual">
          <div className="jl-digital-panel">
            <div className="jl-digital-panel-head"><span>JOELLE / DIGITAL SMILE</span><span><i /> OFFICIAL FLOW</span></div>
            <h3>{locale === "en" ? "Your initial assessment" : "هەڵسەنگاندنی سەرەتایی"}</h3>
            <div className="jl-digital-steps">{t.digital.steps.map((step, index) => <div key={step.title}><span>0{index + 1}</span>{index === 0 ? <ScanFace /> : index === 1 ? <ShieldCheck /> : index === 2 ? <Check /> : <ArrowUpRight />}<strong>{step.title}</strong><small>{step.description}</small></div>)}</div>
            <div className="jl-digital-panel-foot"><span>VISUAL REVIEW</span><span>NOT A CLINICAL DIAGNOSIS</span></div>
          </div>
        </Reveal>
        <Reveal className="jl-digital-copy">
          <SectionIntro eyebrow={t.digital.eyebrow} title={t.digital.title} highlight={t.digital.highlight} description={t.digital.description} />
          <a className="jl-button jl-button-dark" href="https://joellesc.iq/ai-smile-assistance-ar/" target="_blank" rel="noreferrer">{t.digital.button} <ScanFace size={17} /></a>
          <small>{t.digital.note}</small>
        </Reveal>
      </div>
    </section>

    <section className="jl-section jl-cases" id="cases">
      <div className="jl-container">
        <Reveal><SectionIntro number="05" eyebrow={t.cases.eyebrow} title={t.cases.title} highlight={t.cases.highlight} description={t.cases.description} /></Reveal>
        <div className="jl-case-stage">
          <div className="jl-case-top"><span>CASE STUDY / 0{activeCase + 1}</span><span>0{activeCase + 1} / 0{caseImages.length}</span></div>
          <div className="jl-comparison" dir="ltr">
            <img className="jl-before" src={media + caseImages[activeCase].before} alt={t.cases.before + " case " + (activeCase + 1)} />
            <div className="jl-after" style={{ clipPath: "inset(0 0 0 " + comparison + "%)" }}><img src={media + caseImages[activeCase].after} alt={t.cases.after + " case " + (activeCase + 1)} /></div>
            <div className="jl-comparison-line" style={{ left: comparison + "%" }}><span><ArrowLeft size={13} /><ArrowRight size={13} /></span></div>
            <span className="jl-comparison-label jl-before-label">{t.cases.before}</span><span className="jl-comparison-label jl-after-label">{t.cases.after}</span>
            <input type="range" min="0" max="100" value={comparison} onChange={(event) => setComparison(Number(event.target.value))} aria-label={t.cases.drag} />
          </div>
          <div className="jl-case-controls"><span>{t.cases.drag}</span><div><button onClick={() => changeCase(-1)} aria-label={locale === "en" ? "Previous case" : "کەیسی پێشوو"}><ArrowLeft size={18} /></button><button onClick={() => changeCase(1)} aria-label={locale === "en" ? "Next case" : "کەیسی داهاتوو"}><ArrowRight size={18} /></button></div></div>
        </div>
        <div className="jl-case-thumbs">{caseImages.map((item, index) => <button key={item.after} className={activeCase === index ? "is-active" : ""} onClick={() => { setActiveCase(index); setComparison(50); }} aria-label={"Case " + (index + 1)} aria-pressed={activeCase === index}><img src={media + item.after} alt="" loading="lazy" /><span>0{index + 1}</span></button>)}</div>
        <p className="jl-disclaimer">{t.cases.note}</p>
      </div>
    </section>

    <section className="jl-section jl-principles">
      <div className="jl-container">
        <Reveal><SectionIntro eyebrow={t.principles.eyebrow} title={t.principles.title} highlight={t.principles.highlight} /></Reveal>
        <div className="jl-principle-grid">{t.principles.items.map((item, index) => <Reveal key={item.title} delay={index * .08}><span>0{index + 1}</span>{index === 0 ? <ShieldCheck /> : index === 1 ? <Stethoscope /> : <Sparkles />}<h3>{item.title}</h3><p>{item.description}</p></Reveal>)}</div>
      </div>
    </section>

    <section className="jl-section jl-journal" id="journal">
      <div className="jl-container">
        <Reveal><SectionIntro number="06" eyebrow={t.journal.eyebrow} title={t.journal.title} highlight={t.journal.highlight} description={t.journal.description} /></Reveal>
        <div className="jl-journal-grid">{t.journal.articles.map((article, index) => <Reveal key={article.title} delay={index * .08} className="jl-article">
          <a href={articleLinks[index]} target="_blank" rel="noreferrer" className="jl-article-art"><span>0{index + 1}</span><i /><small>JOELLE / MEDICAL JOURNAL</small><strong>{article.category}</strong></a>
          <div><h3>{article.title}</h3><p>{article.excerpt}</p><a href={articleLinks[index]} target="_blank" rel="noreferrer">{t.journal.read} <ArrowUpRight size={15} /></a></div>
        </Reveal>)}</div>
      </div>
    </section>

    <section className="jl-section jl-faq" id="faq">
      <div className="jl-container jl-faq-grid">
        <Reveal><SectionIntro number="07" eyebrow={t.faq.eyebrow} title={t.faq.title} highlight={t.faq.highlight} description={t.faq.description} /><a className="jl-text-link" href={"tel:" + phoneLink}>{t.contact.call} {phoneDisplay}</a></Reveal>
        <div className="jl-faq-list">{t.faq.items.map((item, index) => <div className={"jl-faq-item" + (openFaq === index ? " is-open" : "")} key={item.question}>
          <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}><span>0{index + 1}</span><strong>{item.question}</strong><i>{openFaq === index ? "−" : "+"}</i></button>
          <AnimatePresence initial={false}>{openFaq === index && <motion.div className="jl-faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : .25 }}><p>{item.answer}</p></motion.div>}</AnimatePresence>
        </div>)}</div>
      </div>
    </section>

    <section className="jl-contact" id="contact">
      <div className="jl-container jl-contact-grid">
        <Reveal><span className="jl-eyebrow jl-eyebrow-light">{t.contact.eyebrow}</span><h2>{t.contact.title}<br /><em>{t.contact.highlight}</em></h2><p>{t.contact.description}</p><div className="jl-contact-actions"><button className="jl-button jl-button-sand" onClick={() => setBookingOpen(true)}>{t.contact.primary} <ArrowUpRight size={17} /></button><a href={"tel:" + phoneLink}><Phone size={16} /> {phoneDisplay}</a></div></Reveal>
        <div className="jl-contact-details"><div><span>{t.contact.visit}</span><p><MapPin size={16} />{t.contact.address}</p><a href={mapLink} target="_blank" rel="noreferrer">{t.contact.map} <ArrowUpRight size={15} /></a></div><div><span>{t.contact.call}</span><a href={"tel:" + phoneLink}>{phoneDisplay}</a></div><div><span>{t.contact.email}</span><a href={"mailto:" + email}>{email}</a></div></div>
      </div>
    </section>

    <footer className="jl-footer"><div className="jl-container jl-footer-inner"><a className="jl-brand" href={getHomePath(locale)}><img src="/joelle/brand/joelle-mark.svg" alt="" /><span><strong>JOELLE</strong><small>AESTHETIC DENTISTRY</small></span></a><span>CARE, IN BALANCE.</span><div><a href={getHomePath(locale)}>{t.nav.about}</a><a href="#services">{t.nav.services}</a><a href="#contact">{t.nav.contact}</a><LocaleSwitcher locale={locale} /></div><small>© JOELLE · BAGHDAD · 2026</small></div></footer>
    <div className="jl-mobile-dock"><a href={"tel:" + phoneLink}><Phone size={16} /> {t.contact.call}</a><button onClick={() => setBookingOpen(true)}>{t.contact.primary} <ArrowUpRight size={16} /></button></div>
    <AppointmentDialog locale={locale} open={bookingOpen} onClose={() => setBookingOpen(false)} />
  </main>;
}

function SectionIntro({ number, eyebrow, title, highlight, description, light = false }: { number?: string; eyebrow: string; title: string; highlight: string; description?: string; light?: boolean }) {
  return <div className={"jl-section-intro" + (light ? " is-light" : "")}>
    {number && <span className="jl-section-number">{number}</span>}
    <div><span className="jl-eyebrow">{eyebrow}</span><h2>{title}<br /><em>{highlight}</em></h2></div>
    {description && <p>{description}</p>}
  </div>;
}
