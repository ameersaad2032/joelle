"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  Plus,
  Sparkles,
  X
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  articles,
  cases,
  faqs,
  services,
  siteContent,
  testimonials
} from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({
  children,
  className = "",
  delay = 0
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: reduceMotion ? 0 : 0.72,
        delay,
        ease
      }}
    >
      {children}
    </motion.div>
  );
}

function BeforeAfterCard({
  item,
  index
}: {
  item: (typeof cases)[number];
  index: number;
}) {
  const [position, setPosition] = useState(50);

  return (
    <motion.article
      className="case-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.06, ease }}
    >
      <div className="case-frame">
        <img className="case-base" src={item.before} alt="قبل العلاج" loading="lazy" />
        <div
          className="case-after"
          style={{ clipPath: "inset(0 " + (100 - position) + "% 0 0)" }}
        >
          <img src={item.after} alt="بعد العلاج" loading="lazy" />
        </div>
        <div className="case-divider" style={{ left: position + "%" }}>
          <span><ArrowLeft size={13} /><ArrowRight size={13} /></span>
        </div>
        <input
          aria-label="اسحب لمقارنة صورة قبل وبعد"
          className="case-range"
          dir="ltr"
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
        />
        <span className="case-tag case-tag-before">قبل</span>
        <span className="case-tag case-tag-after">بعد</span>
      </div>
      <div className="case-caption">
        <span>حالة علاجية</span>
        <span className="case-number">0{index + 1}</span>
      </div>
    </motion.article>
  );
}

function BookingModal({
  open,
  onClose
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [notice, setNotice] = useState(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            className="booking-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.32, ease }}
          >
            <button className="modal-close" onClick={onClose} aria-label="إغلاق">
              <X size={19} />
            </button>
            <span className="eyebrow">JOELLE · APPOINTMENT</span>
            <h2 id="booking-title">Book Dental Appointment</h2>
            <p>Schedule your consultation with our dental specialists.</p>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setNotice(true);
              }}
            >
              <label>
                Full Name
                <input name="name" type="text" placeholder="Full Name" required />
              </label>
              <label>
                Phone Number
                <input name="phone" type="tel" placeholder="Phone Number" required />
              </label>
              <label>
                Preferred Treatment
                <select name="treatment" defaultValue="Cosmetic Dentistry">
                  <option>Cosmetic Dentistry</option>
                  <option>Teeth Whitening</option>
                  <option>Invisalign</option>
                  <option>Dental Implants</option>
                  <option>General Checkup</option>
                </select>
              </label>
              <button className="button button-primary button-full" type="submit">
                Confirm Booking Request <ArrowUpLeft size={17} />
              </button>
              {notice && (
                <p className="form-note" role="status">
                  This preview form is not connected to the booking system yet. Please call
                  {" "}{siteContent.contact.phone}{" "}to arrange an appointment.
                </p>
              )}
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All Cases");
  const [openFaq, setOpenFaq] = useState(0);
  const reduceMotion = useReducedMotion();

  const visibleCases = useMemo(
    () =>
      activeFilter === "All Cases"
        ? cases
        : cases.filter((item) => item.category === activeFilter),
    [activeFilter]
  );

  const navItems = [
    { label: "الرئيسية", href: "#home" },
    { label: "الخدمات", href: "#services" },
    { label: "تشخيص AI", href: "#ai" },
    { label: "قبل وبعد", href: "#cases" },
    { label: "المقالات", href: "#journal" },
    { label: "تواصل معنا", href: "#contact" }
  ];

  return (
    <main>
      <div className="top-strip">
        <div className="container top-strip-inner">
          <span><Clock3 size={14} /> دعم مباشر</span>
          <a href="tel:6250"><Phone size={14} /> 6250</a>
          <div className="language-switch">
            <a href="https://joellesc.iq/">العربية</a>
            <span />
            <a href="https://joellesc.iq/en/home-en/">English</a>
            <span />
            <a href="https://joellesc.iq/ku/home-ku/">کوردی</a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#home" aria-label="Joelle home">
            <img
              src="https://joellesc.iq/wp-content/uploads/2024/08/cropped-image_2024-08-21_122131552.png"
              alt=""
            />
            <span>
              <strong>joelle</strong>
              <small>مركز جويل التخصصي</small>
            </span>
          </a>

          <button
            className="mobile-menu-button"
            aria-label="فتح القائمة"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((value) => !value)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>

          <nav className={mobileMenuOpen ? "main-nav is-open" : "main-nav"}>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            className="button button-primary header-book"
            onClick={() => setBookingOpen(true)}
          >
            احجز موعدك <ArrowUpLeft size={17} />
          </button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="container hero-grid">
          <div className="hero-copy">
            <motion.div
              className="hero-kicker"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease }}
            >
              <span className="kicker-line" />
              <span>JOELLE SPECIALIZED DENTAL CENTER</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: reduceMotion ? 0 : 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.18, ease }}
            >
              ابتسامتك
              <br />
              <em>تستحق رعاية الخبراء</em>
            </motion.h1>
            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.34, ease }}
            >
              {siteContent.hero.description}
            </motion.p>
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.46, ease }}
            >
              <button className="button button-primary" onClick={() => setBookingOpen(true)}>
                احجز الآن <ArrowUpLeft size={18} />
              </button>
              <a className="text-link" href="#ai">
                تشخيص الابتسامة الذكية <ArrowDownLeft size={17} />
              </a>
            </motion.div>
            <motion.div
              className="hero-trust"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <div className="trust-avatars">
                <img src="https://joellesc.iq/wp-content/uploads/2024/08/screenshot_20240821_203537_result.webp" alt="" />
                <img src="https://joellesc.iq/wp-content/uploads/2024/08/screenshot_20240821_203800_result.webp" alt="" />
                <img src="https://joellesc.iq/wp-content/uploads/2024/08/screenshot_20240821_203900_result.webp" alt="" />
              </div>
              <span>قصص نجاح لا تنتهي</span>
              <span className="trust-stars">★★★★★</span>
            </motion.div>
          </div>

          <div className="hero-visual">
            <motion.div
              className="hero-photo hero-photo-main"
              initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.05, delay: 0.18, ease }}
            >
              <img
                src="https://joellesc.iq/wp-content/uploads/2024/08/ChatGPT-Image-Aug-14-2026-10_31_03-AM-1024x683.webp"
                alt="ابتسامة من صور مركز جويل"
                fetchPriority="high"
              />
              <span className="photo-caption">ابتسامتك تستحق الأفضل</span>
            </motion.div>
            <motion.div
              className="hero-photo hero-photo-small"
              animate={reduceMotion ? {} : { y: [0, -11, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <img
                src="https://joellesc.iq/wp-content/uploads/2024/08/screenshot_20240821_203537_result.webp"
                alt="إحدى صور قصص النجاح المنشورة في موقع جويل"
              />
            </motion.div>
            <motion.div
              className="floating-score"
              initial={{ opacity: 0, x: -20, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.75, ease }}
            >
              <span className="score-icon"><Sparkles size={17} /></span>
              <span className="score-copy">
                <small>تقييم الذكاء الاصطناعي للابتسامة</small>
                <strong>94<span>/100</span></strong>
                <small>المحاذاة والسطوع الأمثل</small>
              </span>
            </motion.div>
            <div className="hero-orbit hero-orbit-one" />
            <div className="hero-orbit hero-orbit-two" />
          </div>
        </div>
        <div className="container hero-bottom">
          <span>01 / 06</span>
          <span className="hero-scroll">اكتشف جويل <ChevronDown size={16} /></span>
          <span>مركز جويل التخصصي</span>
        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid">
          {siteContent.stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.08} className="stat-item">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </Reveal>
          ))}
          <Reveal delay={0.24} className="stat-item stat-location">
            <strong>6250</strong>
            <span>اتصل بنا مباشرة</span>
          </Reveal>
        </div>
      </section>

      <section className="section section-ai" id="ai">
        <div className="container ai-grid">
          <Reveal className="ai-visual">
            <div className="ai-image-wrap">
              <img
                src="https://joellesc.iq/wp-content/uploads/2024/08/ChatGPT-Image-Aug-10-2026-07_59_35-PM-1024x690.webp"
                alt="صورة توضيحية لتقنية الأسنان من موقع جويل"
                loading="lazy"
              />
            </div>
            <div className="ai-preview-card">
              <span className="ai-spark"><Sparkles size={17} /></span>
              <div>
                <small>تقييم الذكاء الاصطناعي للابتسامة</small>
                <strong>94/100</strong>
                <span>المحاذاة والسطوع الأمثل</span>
              </div>
              <div className="score-ring"><span>94</span></div>
            </div>
          </Reveal>
          <Reveal className="ai-copy" delay={0.12}>
            <span className="eyebrow"><Sparkles size={15} /> {siteContent.ai.eyebrow}</span>
            <h2>{siteContent.ai.title}</h2>
            <p>{siteContent.ai.description}</p>
            <ul className="check-list">
              {siteContent.ai.points.map((point) => (
                <li key={point}><Check size={16} /> {point}</li>
              ))}
            </ul>
            <button className="button button-dark" onClick={() => setBookingOpen(true)}>
              جرب الاختبار الآن <ArrowUpLeft size={17} />
            </button>
            <span className="ai-soon">Ready for your AI Dental Check? · Soon</span>
          </Reveal>
        </div>
      </section>

      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index}>JOELLE <i>✳</i> YOUR SMILE, OUR CARE <i>✳</i> JOELLE <i>✳</i></span>
          ))}
        </div>
      </div>

      <section className="section section-services" id="services">
        <div className="container">
          <Reveal className="section-heading">
            <span className="eyebrow">خدمــــاتنا</span>
            <div className="section-heading-row">
              <h2>{siteContent.servicesIntro.title}</h2>
              <p>{siteContent.servicesIntro.description}</p>
            </div>
          </Reveal>
          <div className="services-grid">
            {services.map((service, index) => (
              <motion.article
                className="service-card"
                key={service.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.68, delay: index * 0.08, ease }}
                whileHover={reduceMotion ? {} : { y: -8 }}
              >
                <div className="service-image">
                  <img src={service.image} alt={service.title} loading="lazy" />
                  <span className="service-index">0{index + 1}</span>
                  <span className="service-arrow"><ArrowUpLeft size={20} /></span>
                </div>
                <div className="service-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <button className="service-link" onClick={() => setBookingOpen(true)}>
                    للحجز <ArrowUpLeft size={16} />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="hotline-section">
        <div className="container hotline-inner">
          <Reveal className="hotline-copy">
            <span className="eyebrow eyebrow-light">{siteContent.hotline.eyebrow}</span>
            <h2>{siteContent.hotline.title}</h2>
            <p>{siteContent.hotline.description}</p>
            <div className="hotline-points">
              {siteContent.hotline.points.map((point) => (
                <span key={point}><Check size={15} /> {point}</span>
              ))}
            </div>
          </Reveal>
          <Reveal className="hotline-number" delay={0.16}>
            <span className="phone-orb"><Phone size={23} /></span>
            <small>اتصل بنا مباشرة</small>
            <strong>6250</strong>
            <a href="tel:6250">اتصل الآن <ArrowUpLeft size={17} /></a>
          </Reveal>
        </div>
      </section>

      <section className="section section-stories">
        <div className="container">
          <Reveal className="section-heading centered-heading">
            <span className="eyebrow">قصص نجاح</span>
            <h2>{siteContent.stories.title}</h2>
            <p>{siteContent.stories.description}</p>
          </Reveal>
          <div className="testimonial-grid">
            {testimonials.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08} className="testimonial-card">
                <div className="testimonial-image">
                  <img src={item.image} alt="صورة من قصص نجاح مركز جويل" loading="lazy" />
                </div>
                <div className="testimonial-body">
                  <span className="quote-mark">“</span>
                  <h3>{item.title}</h3>
                  <p>{item.quote}</p>
                  <button onClick={() => setBookingOpen(true)}>
                    حجز استشارة <ArrowUpLeft size={15} />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="payment-section">
        <div className="container payment-grid">
          <Reveal className="payment-copy">
            <span className="eyebrow"><span className="zero-mark">0%</span> {siteContent.payment.eyebrow}</span>
            <h2>{siteContent.payment.title}</h2>
            <p>{siteContent.payment.description}</p>
            <div className="payment-note">
              <strong>0%</strong>
              <span>{siteContent.payment.note}</span>
            </div>
            <button className="button button-primary" onClick={() => setBookingOpen(true)}>
              حجز موعد <ArrowUpLeft size={17} />
            </button>
          </Reveal>
          <Reveal className="payment-visual" delay={0.12}>
            <img
              src="https://joellesc.iq/wp-content/uploads/2024/08/ChatGPT-Image-Aug-14-2026-10_31_03-AM-1024x683.webp"
              alt="ابتسامة من صور مركز جويل"
              loading="lazy"
            />
            <div className="payment-stamp">
              <span>0%</span>
              <small>{siteContent.payment.rate}</small>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-cases" id="cases">
        <div className="container">
          <Reveal className="section-heading">
            <span className="eyebrow">نتائج حقيقية للمرضى</span>
            <div className="section-heading-row">
              <div>
                <h2>{siteContent.cases.title}</h2>
                <p>{siteContent.cases.description}</p>
              </div>
              <div className="cases-proof"><Sparkles size={17} /> {siteContent.cases.count}</div>
            </div>
          </Reveal>
          <div className="case-filters" role="group" aria-label="تصفية الحالات">
            {["All Cases", "Veneers", "Whitening", "Aligners", "Implants"].map((filter) => (
              <button
                key={filter}
                className={activeFilter === filter ? "filter-button active" : "filter-button"}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="cases-grid">
            {visibleCases.map((item, index) => (
              <BeforeAfterCard key={item.id} item={item} index={index} />
            ))}
          </div>
          {visibleCases.length === 0 && (
            <p className="empty-cases">لا توجد حالات منشورة ضمن هذا التصنيف حالياً.</p>
          )}
          <p className="cases-footnote">
            اسحب شريط التمرير لمقارنة الصور قبل وبعد.
          </p>
        </div>
      </section>

      <section className="section section-experts">
        <div className="container">
          <Reveal className="section-heading centered-heading">
            <span className="eyebrow">الابتسامة</span>
            <h2>{siteContent.experts.title}</h2>
            <p>{siteContent.experts.description}</p>
          </Reveal>
          <div className="experts-grid">
            {testimonials.map((item, index) => (
              <motion.div
                className="expert-card"
                key={item.title}
                whileHover={reduceMotion ? {} : { y: -7 }}
                transition={{ duration: 0.35, ease }}
              >
                <img src={item.image} alt="صورة من موقع مركز جويل" loading="lazy" />
                <div className="expert-overlay">
                  <span>JOELLE · SMILE STORIES</span>
                  <h3>{item.title}</h3>
                  <p>{item.quote}</p>
                  <button onClick={() => setBookingOpen(true)}>حجز استشارة <ArrowUpLeft size={15} /></button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-journal" id="journal">
        <div className="container">
          <Reveal className="section-heading">
            <span className="eyebrow">مدونة طبية</span>
            <div className="section-heading-row">
              <h2>{siteContent.blog.title}</h2>
              <p>{siteContent.blog.description}</p>
            </div>
          </Reveal>
          <div className="journal-grid">
            {articles.map((article, index) => (
              <Reveal key={article.title} delay={index * 0.08} className="journal-card">
                <div className="journal-image">
                  <img src={article.image} alt="صورة من المقالات الطبية في موقع جويل" loading="lazy" />
                  <span>0{index + 1}</span>
                </div>
                <div className="journal-body">
                  <span className="journal-category">معلومة طبية</span>
                  <h3>{article.title}</h3>
                  <p>{article.excerpt}</p>
                  {article.href ? (
                    <a href={article.href} target="_blank" rel="noreferrer">
                      اقرأ المقال <ArrowUpLeft size={15} />
                    </a>
                  ) : (
                    <a href="https://joellesc.iq/" target="_blank" rel="noreferrer">
                      اقرأ المقال <ArrowUpLeft size={15} />
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-faq">
        <div className="container faq-grid">
          <Reveal className="faq-intro">
            <span className="eyebrow">الاستفسارات</span>
            <h2>هل لديك أي أسئلة؟</h2>
            <p>إذا كنت بحاجة إلى مزيد من المعلومات، يسعدنا تواصلك معنا.</p>
            <a className="button button-dark" href="#contact">
              اتصل بنا <ArrowUpLeft size={17} />
            </a>
          </Reveal>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <Reveal key={faq.question} delay={index * 0.035}>
                <div className={openFaq === index ? "faq-item is-open" : "faq-item"}>
                  <button
                    className="faq-question"
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                    aria-expanded={openFaq === index}
                  >
                    <span>{faq.question}</span>
                    <span className="faq-toggle">
                      {openFaq === index ? <X size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === index && (
                      <motion.div
                        className="faq-answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.3, ease }}
                      >
                        <p>{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-cta" id="contact">
        <div className="container contact-cta-inner">
          <Reveal>
            <span className="eyebrow eyebrow-light">JOELLE SPECIALIZED CENTER</span>
            <h2>ابتسامتك المثالية تبدأ من هنا</h2>
            <p>نصنع ابتسامات صحية وجميلة كل يوم</p>
          </Reveal>
          <Reveal delay={0.12} className="contact-cta-actions">
            <button className="button button-light" onClick={() => setBookingOpen(true)}>
              احجز موعدك <ArrowUpLeft size={17} />
            </button>
            <a href={"tel:" + siteContent.contact.phone} className="cta-phone">
              <Phone size={18} /> {siteContent.contact.phone}
            </a>
          </Reveal>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a className="brand brand-footer" href="#home">
              <img
                src="https://joellesc.iq/wp-content/uploads/2024/08/cropped-image_2024-08-21_122131552.png"
                alt=""
              />
              <span>
                <strong>joelle</strong>
                <small>مركز جويل التخصصي</small>
              </span>
            </a>
            <p>نصنع ابتسامات صحية وجميلة كل يوم.</p>
            <div className="footer-social">
              <a href="https://www.instagram.com/" aria-label="Instagram"><Instagram size={17} /></a>
            </div>
          </div>
          <div className="footer-contact">
            <h3>معلومات التواصل</h3>
            <a href={siteContent.contact.map} target="_blank" rel="noreferrer">
              <MapPin size={17} /> {siteContent.contact.address}
            </a>
            <a href={"mailto:" + siteContent.contact.email}>
              <Mail size={17} /> {siteContent.contact.email}
            </a>
            <a href={"tel:" + siteContent.contact.phone}>
              <Phone size={17} /> +964 {siteContent.contact.phone.replace(/^0/, "")}
            </a>
          </div>
          <div className="footer-links">
            <h3>روابط سريعة</h3>
            <a href="#services">الخدمات</a>
            <a href="#cases">حالات قبل وبعد</a>
            <a href="#journal">المقالات الطبية</a>
            <a href="#contact">تواصل معنا</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© مركز جويل التخصصي 2026 | جميع الحقوق محفوظة.</span>
          <a href="https://visiono-iq.com/" target="_blank" rel="noreferrer">Power By Visiono IQ</a>
        </div>
      </footer>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </main>
  );
}
