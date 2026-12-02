"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Mail, MapPin, Minus, Phone, Plus } from "lucide-react";
import { getHomePath, getServicePath, localeCopy, type Locale, type ServiceSlug, serviceSlugs } from "@/lib/joelle-locales";
import { buildJoelleWhatsAppUrl, trackJoelleEvent } from "@/lib/joelle-analytics";

const phone = "+9647864489988";
const phoneDisplay = "0786 448 9988";
const email = "dr-zain.jamal@joellesc.iq";
const map = "https://maps.app.goo.gl/YuN22yhGQP3rZBz88";

const filmCopy = {
  ar: {
    top: "BAGHDAD / JOELLE SPECIALIZED CENTER",
    home: "الرئيسية",
    services: "الخدمات",
    index: "الخدمة",
    visual: "رعاية متخصصة / بتفاصيل مدروسة",
    visualNote: "صورة من أرشيف مركز جويل",
    explore: "اكتشف مسار العناية",
    consult: "اطلب استشارة",
    chapterOne: "01 / قبل اتخاذ القرار",
    chapterTwo: "02 / مسار العناية",
    chapterThree: "03 / أسئلة شائعة",
    chapterFour: "04 / خدمات أخرى",
    focusEyebrow: "UNDERSTAND YOUR NEED",
    focusTitle: "كل قرار جيد يبدأ",
    focusHighlight: "بفهم الحالة.",
    journeyEyebrow: "THE JOELLE METHOD",
    journeyTitle: "خطوات واضحة،",
    journeyHighlight: "بلا استعجال.",
    noteTitle: "معلومة مهمة",
    faqEyebrow: "GOOD TO KNOW",
    relatedEyebrow: "CONTINUE EXPLORING",
    contactEyebrow: "YOUR NEXT STEP",
    contactTitle: "لنبدأ",
    contactHighlight: "بالحوار.",
    contactBody: "شاركنا ما ترغب بمعرفته، وسيساعدك فريق مركز جويل على تنسيق استشارة لمناقشة الخيارات المناسبة مع الطبيب المختص.",
    visit: "العنوان",
    call: "الهاتف",
    email: "البريد الإلكتروني",
    map: "عرض الموقع",
    back: "العودة إلى جويل",
    footer: "العناية التي تُرى في التفاصيل.",
    footerNote: "مركز جويل التخصصي · بغداد",
    next: "ابدأ من هنا",
    caseLabel: "مسار الخدمة",
    selected: "المسار المختار"
  },
  en: {
    top: "BAGHDAD / JOELLE SPECIALIZED CENTER",
    home: "Home",
    services: "Services",
    index: "SERVICE",
    visual: "SPECIALIZED CARE / CONSIDERED DETAIL",
    visualNote: "Image from JOELLE's published archive",
    explore: "Explore the care journey",
    consult: "Request a consultation",
    chapterOne: "01 / BEFORE THE DECISION",
    chapterTwo: "02 / THE CARE JOURNEY",
    chapterThree: "03 / COMMON QUESTIONS",
    chapterFour: "04 / EXPLORE MORE",
    focusEyebrow: "UNDERSTAND YOUR NEED",
    focusTitle: "A considered decision",
    focusHighlight: "begins with understanding.",
    journeyEyebrow: "THE JOELLE METHOD",
    journeyTitle: "Clear steps,",
    journeyHighlight: "without rushing.",
    noteTitle: "A note on care",
    faqEyebrow: "GOOD TO KNOW",
    relatedEyebrow: "CONTINUE EXPLORING",
    contactEyebrow: "YOUR NEXT STEP",
    contactTitle: "Let's begin",
    contactHighlight: "with a conversation.",
    contactBody: "Tell us what you would like to understand. The JOELLE team can help arrange a consultation to discuss suitable options with a dentist.",
    visit: "ADDRESS",
    call: "PHONE",
    email: "EMAIL",
    map: "View location",
    back: "Back to JOELLE",
    footer: "Care that shows in every detail.",
    footerNote: "JOELLE Specialized Center · Baghdad",
    next: "START HERE",
    caseLabel: "SERVICE PATH",
    selected: "SELECTED PATH"
  },
  ku: {
    top: "BAGHDAD / JOELLE SPECIALIZED CENTER",
    home: "سەرەتا",
    services: "خزمەتگوزارییەکان",
    index: "خزمەتگوزاری",
    visual: "چاودێریی پسپۆڕانە / وردەکاریی ورد",
    visualNote: "وێنەیەک لە ئەرشیفی بڵاوکراوەی جوێل",
    explore: "گەشتی چاودێری ببینە",
    consult: "داوای ڕاوێژ بکە",
    chapterOne: "01 / پێش بڕیاردان",
    chapterTwo: "02 / گەشتی چاودێری",
    chapterThree: "03 / پرسیارە باوەکان",
    chapterFour: "04 / خزمەتگوزارییەکانی دیکە",
    focusEyebrow: "UNDERSTAND YOUR NEED",
    focusTitle: "هەر بڕیارێکی باش",
    focusHighlight: "بە تێگەیشتن دەست پێدەکات.",
    journeyEyebrow: "THE JOELLE METHOD",
    journeyTitle: "هەنگاوی ڕوون،",
    journeyHighlight: "بێ پەلەکردن.",
    noteTitle: "تێبینییەکی گرنگ",
    faqEyebrow: "GOOD TO KNOW",
    relatedEyebrow: "CONTINUE EXPLORING",
    contactEyebrow: "YOUR NEXT STEP",
    contactTitle: "با دەست پێبکەین",
    contactHighlight: "بە گفتوگۆ.",
    contactBody: "ئەو شتانەمان پێ بڵێ کە دەتەوێت بیزانیت. تیمی ناوەندی جوێل یارمەتیت دەدات ڕاوێژێک لەگەڵ پزیشکی پسپۆڕ ڕێکبخەیت.",
    visit: "ناونیشان",
    call: "تەلەفۆن",
    email: "ئیمەیڵ",
    map: "شوێنەکە ببینە",
    back: "گەڕانەوە بۆ جوێل",
    footer: "چاودێرییەک کە لە وردەکارییەکاندا دەردەکەوێت.",
    footerNote: "ناوەندی پسپۆڕی جوێل · بەغدا",
    next: "لێرەوە دەست پێبکە",
    caseLabel: "ڕێڕەوی خزمەتگوزاری",
    selected: "ڕێڕەوی هەڵبژێردراو"
  }
} as const;

const ease = [0.22, 1, 0.36, 1] as const;

export default function ServiceDetailPage({ locale, slug }: { locale: Locale; slug: ServiceSlug }) {
  const t = localeCopy[locale];
  const copy = filmCopy[locale];
  const reduced = Boolean(useReducedMotion());
  const [openFaq, setOpenFaq] = useState(0);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 26, restDelta: 0.001 });
  const pointerXValue = useMotionValue(0), pointerYValue = useMotionValue(0);
  const pointerX = useSpring(pointerXValue, { stiffness: 155, damping: 26, mass: 0.18 });
  const pointerY = useSpring(pointerYValue, { stiffness: 155, damping: 26, mass: 0.18 });
  const service = t.services.find((item) => item.slug === slug);
  const otherServices = t.services.filter((item) => item.slug !== slug);
  const serviceIndex = serviceSlugs.indexOf(slug);
  const message = locale === "en"
    ? "Hello JOELLE, I would like to ask about " + (service?.title ?? "") + " and arrange a consultation."
    : locale === "ku"
      ? "سڵاو ناوەندی جوێل، دەمەوێت دەربارەی " + (service?.title ?? "") + " پرسیار بکەم و کاتێک بۆ ڕاوێژ ڕێکبخەم."
      : "مرحباً مركز جويل، أرغب بالاستفسار عن " + (service?.title ?? "") + " وتنسيق موعد استشارة.";
  const waLink = "https://wa.me/9647864489988?text=" + encodeURIComponent(message);
  const handleWhatsAppClick = (event: MouseEvent<HTMLAnchorElement>, ctaLocation: string) => {
    event.preventDefault();
    const sourceCode="SERVICE_"+slug.toUpperCase()+"_"+locale.toUpperCase();
    const whatsappUrl=buildJoelleWhatsAppUrl(message,sourceCode,locale);
    trackJoelleEvent("joelle_whatsapp_handoff",{locale,service_slug:slug,cta_location:ctaLocation,source_code:sourceCode},()=>{window.location.href=whatsappUrl;});
  };
  const trackPhoneClick = (ctaLocation: string) => trackJoelleEvent("joelle_phone_click",{locale,service_slug:slug,cta_location:ctaLocation});

  useEffect(() => {
    document.documentElement.lang = locale === "ku" ? "ckb" : locale;
    document.documentElement.dir = localeCopy[locale].dir;
    return () => { document.documentElement.lang = "ar"; document.documentElement.dir = "rtl"; };
  }, [locale]);

  if (!service) return null;

  const rise = (delay = 0) => reduced
    ? { initial: false as const, whileInView: undefined, transition: { duration: 0 } }
    : { initial: { opacity: 0, y: 26 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.72, delay, ease } };

  return (
    <main className={"jl-site jsf jsf-" + locale} dir={t.dir} lang={locale === "ku" ? "ckb" : locale}>
      <motion.div className="jsf-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <header className="jsf-header">
        <a className="jsf-brand" href={getHomePath(locale)} aria-label="JOELLE home">
          <img src="/joelle/brand/joelle-mark.svg" alt="" />
          <span><strong>JOELLE</strong><small>AESTHETIC DENTISTRY</small></span>
        </a>
        <div className="jsf-header-right">
          <a className="jsf-back-link" href={getHomePath(locale) + "#services"}><span>{copy.services}</span><ArrowUpRight size={15} /></a>
          <div className="jsf-languages" aria-label="Language">
            {(["ar", "en", "ku"] as Locale[]).map((code) => (
              <a lang={code === "ku" ? "ckb" : code} key={code} href={getServicePath(code, slug)} aria-current={locale === code ? "page" : undefined}>
                {code === "ar" ? "عربي" : code === "en" ? "EN" : "کوردی"}
              </a>
            ))}
          </div>
          <a className="jsf-header-cta" href={waLink} onClick={event=>handleWhatsAppClick(event,"service_header")}>{t.serviceDetail.book}<ArrowUpRight size={15} /></a>
        </div>
      </header>

      <section className={"jsf-hero jsf-hero--" + slug}>
        <div className="jsf-hero-gridlines" aria-hidden="true" />
        <div className="jsf-container">
          <nav className="jsf-breadcrumb" aria-label="Breadcrumb">
            <a href={getHomePath(locale)}>{copy.home}</a><span>/</span><a href={getHomePath(locale) + "#services"}>{copy.services}</a><span>/</span><strong>{service.title}</strong>
          </nav>
          <div className="jsf-hero-layout">
            <motion.div className="jsf-hero-copy" initial={reduced ? false : { opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.8, ease }}>
              <div className="jsf-eyebrow"><i />{copy.top}</div>
              <div className="jsf-index-line"><span>{copy.index} / {service.number}</span><span>{service.en}</span></div>
              <h1>{service.title}</h1>
              <p>{service.overview}</p>
              <div className="jsf-hero-actions">
                <a className="jsf-primary-action" href={waLink} onClick={event=>handleWhatsAppClick(event,"service_hero")}>{copy.consult}<ArrowUpRight size={17} /></a>
                <a className="jsf-secondary-action" href="#understanding">{copy.explore}<ArrowDown size={16} /></a>
              </div>
              <small className="jsf-hero-note">{t.serviceDetail.note}</small>
            </motion.div>

            <motion.div className="jsf-hero-visual" initial={reduced ? false : { opacity: 0, x: locale === "en" ? 35 : -35, scale: 0.985 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: reduced ? 0 : 1.05, delay: reduced ? 0 : 0.12, ease }}>
              <div className="jsf-image-wrap" onPointerMove={event => { if (event.pointerType !== "mouse" || reduced) return; const bounds = event.currentTarget.getBoundingClientRect(); pointerXValue.set(event.clientX - bounds.left); pointerYValue.set(event.clientY - bounds.top); }}>
                <img src={service.image} alt={service.title} fetchPriority="high" decoding="async" />
                <div className="jsf-image-wash" />
                <motion.div className="jsf-pointer-light" style={{ left: pointerX, top: pointerY }} aria-hidden="true" />
                <motion.div className="jsf-image-scan" aria-hidden="true" initial={reduced ? false : { x: "-130%", opacity: 0 }} animate={reduced ? { opacity: 0 } : { x: "130%", opacity: [0, 0.58, 0] }} transition={{ duration: reduced ? 0 : 1.35, delay: reduced ? 0 : 0.55, ease }} />
                <div className="jsf-image-stamp"><small>{copy.selected}</small><strong>{service.number} / 04</strong></div>
                <div className="jsf-image-caption"><span>{copy.visual}</span><small>{copy.visualNote}</small></div>
                <span className="jsf-image-watermark" aria-hidden="true">{service.number}</span>
              </div>
              <div className="jsf-orbit" aria-hidden="true"><i /><b>{service.number}</b></div>
              <div className="jsf-visual-side-label">{copy.caseLabel}</div>
            </motion.div>
          </div>
          <div className="jsf-hero-footer"><span>{copy.footerNote}</span><span>JOELLE / {service.en} / 0{serviceIndex + 1}</span></div>
        </div>
      </section>

      <motion.section id="understanding" className="jsf-understanding" {...rise(0.04)} viewport={{ once: true, amount: 0.16 }}>
        <div className="jsf-container">
          <div className="jsf-section-heading">
            <div className="jsf-section-kicker"><span>{copy.chapterOne}</span><i /></div>
            <div className="jsf-heading-copy">
              <span className="jsf-overline">{copy.focusEyebrow}</span>
              <h2>{copy.focusTitle}<br /><em>{copy.focusHighlight}</em></h2>
              <p>{t.serviceDetail.intro}</p>
            </div>
          </div>
          <div className="jsf-focus-list">
            {service.focus.map((item, index) => (
              <motion.article className="jsf-focus-row" key={item} {...rise(index * 0.06)} viewport={{ once: true, amount: 0.3 }}>
                <span className="jsf-focus-number">0{index + 1}</span>
                <span className="jsf-focus-point" aria-hidden="true"><i /></span>
                <div className="jsf-focus-copy"><h3>{t.serviceDetail.points[index]?.title}</h3><p>{item}</p></div>
                <Check className="jsf-focus-check" size={17} aria-hidden="true" />
              </motion.article>
            ))}
          </div>
        </div>
      </motion.section>

      <section id="journey" className="jsf-journey">
        <div className="jsf-container">
          <div className="jsf-journey-heading">
            <div><span className="jsf-overline">{copy.chapterTwo}</span><h2>{copy.journeyTitle}<br /><em>{copy.journeyHighlight}</em></h2></div>
            <p>{copy.journeyEyebrow}<br /><span>{t.serviceDetail.stepsTitle}</span></p>
          </div>
          <div className="jsf-timeline">
            <div className="jsf-timeline-track" aria-hidden="true"><motion.i initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 1.1, ease }} /></div>
            {t.serviceDetail.steps.map((step, index) => (
              <motion.article className="jsf-step" key={step.title} {...rise(index * 0.08)} viewport={{ once: true, amount: 0.25 }}>
                <span className="jsf-step-number">0{index + 1}</span>
                <i className="jsf-step-point" aria-hidden="true" />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.article>
            ))}
          </div>
          <div className="jsf-care-note"><span className="jsf-note-symbol"><Check size={16} /></span><div><strong>{copy.noteTitle}</strong><p>{t.serviceDetail.note}</p></div></div>
        </div>
      </section>

      <section id="questions" className="jsf-faq">
        <div className="jsf-container jsf-faq-layout">
          <div className="jsf-faq-heading">
            <span className="jsf-overline">{copy.chapterThree}</span>
            <h2>{t.serviceDetail.faqTitle}</h2>
            <p>{copy.faqEyebrow}</p>
          </div>
          <div className="jsf-faq-list">
            {t.serviceDetail.faq.map((item, index) => {
              const isOpen = openFaq === index;
              const panelId = "jsf-faq-" + slug + "-" + index;
              return (
                <article className={"jsf-faq-item" + (isOpen ? " is-open" : "")} key={item.question}>
                  <button type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenFaq(isOpen ? -1 : index)}>
                    <span className="jsf-faq-number">0{index + 1}</span><strong>{item.question}</strong><i>{isOpen ? <Minus size={16} /> : <Plus size={16} />}</i>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div id={panelId} className="jsf-faq-answer" initial={reduced ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : 0.35, ease: "easeInOut" }}>
                        <p>{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="related" className="jsf-related">
        <div className="jsf-container">
          <div className="jsf-related-heading"><span className="jsf-overline">{copy.chapterFour}</span><h2>{t.serviceDetail.otherServices}</h2><p>{copy.relatedEyebrow}</p></div>
          <div className="jsf-related-grid">
            {otherServices.map((item, index) => (
              <motion.a className="jsf-related-item" href={getServicePath(locale, item.slug)} onClick={()=>trackJoelleEvent("joelle_service_navigation",{locale,from_service:slug,service_slug:item.slug,cta_location:"related_services"})} key={item.slug} {...rise(index * 0.04)} viewport={{ once: true, amount: 0.18 }} whileHover={reduced ? undefined : { y: -5 }} whileTap={reduced ? undefined : { scale: 0.99 }}>
                <div className="jsf-related-image"><img src={item.image} alt="" loading="lazy" decoding="async" /><span>{item.number}</span></div>
                <div className="jsf-related-copy"><small>{item.en}</small><strong>{item.title}</strong><ArrowUpRight size={18} /></div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="jsf-contact">
        <div className="jsf-contact-orbit" aria-hidden="true"><i /><i /><i /></div>
        <div className="jsf-container jsf-contact-grid">
          <div className="jsf-contact-copy">
            <span className="jsf-overline">{copy.contactEyebrow}</span>
            <h2>{copy.contactTitle}<br /><em>{copy.contactHighlight}</em></h2>
            <p>{copy.contactBody}</p>
            <div className="jsf-contact-actions">
              <a className="jsf-primary-action jsf-action-sand" href={waLink} onClick={event=>handleWhatsAppClick(event,"service_contact")}>{t.serviceDetail.book}<ArrowUpRight size={17} /></a>
              <a href={"tel:" + phone} onClick={()=>trackPhoneClick("service_contact")}><Phone size={16} />{phoneDisplay}</a>
            </div>
          </div>
          <div className="jsf-contact-details">
            <div><span>{copy.visit}</span><p><MapPin size={15} />{t.contact.address}</p><a href={map} target="_blank" rel="noreferrer" onClick={()=>trackJoelleEvent("joelle_map_click",{locale,service_slug:slug,cta_location:"service_contact"})}>{copy.map}<ArrowUpRight size={14} /></a></div>
            <div><span>{copy.call}</span><a href={"tel:" + phone} onClick={()=>trackPhoneClick("service_contact_details")}>{phoneDisplay}</a></div>
            <div><span>{copy.email}</span><a href={"mailto:" + email}>{email}</a></div>
          </div>
        </div>
      </section>

      <footer className="jsf-footer">
        <div className="jsf-container jsf-footer-inner">
          <a className="jsf-brand" href={getHomePath(locale)}><img src="/joelle/brand/joelle-mark.svg" alt="" /><span><strong>JOELLE</strong><small>AESTHETIC DENTISTRY</small></span></a>
          <span>{copy.footer}</span>
          <a href={getHomePath(locale)}>{copy.back}<ArrowUpRight size={14} /></a>
          <small>© JOELLE · BAGHDAD · 2026</small>
        </div>
      </footer>

      <div className="jsf-mobile-action">
        <span>{copy.next}</span><a href={waLink} onClick={event=>handleWhatsAppClick(event,"service_mobile_dock")}>{t.serviceDetail.book}<ArrowUpRight size={16} /></a>
      </div>
    </main>
  );
}

export function serviceStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}
