"use client";

import { useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  Check,
  MapPin,
  Phone,
  Sparkles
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

const media = "https://joellesc.iq/wp-content/uploads/2024/08/";
const gallery = [
  { src: media + "screenshot_20240821_203900_result.webp", label: "تفاصيل من المركز" },
  { src: media + "screenshot_20240821_203922_result.webp", label: "التجهيزات الطبية" },
  { src: media + "screenshot_20240821_204058_result.webp", label: "بيئة العلاج" },
  { src: media + "screenshot_20240821_203800_result.webp", label: "تجربة المراجعين" },
  { src: media + "screenshot_20240821_204018_result.webp", label: "من داخل المركز" },
  { src: media + "screenshot_20240821_203427_result.webp", label: "رعاية متخصصة" }
];
const doctorPortraits = [
  media + "290_result.webp",
  media + "2432567_0_result.webp",
  media + "19_2024-638559030538666953-866_result.webp"
];

function Reveal({
  children,
  className = "",
  delay = 0
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: reduceMotion ? 0 : 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionNumber({ children }: { children: ReactNode }) {
  return <span className="aj-section-number">{children}</span>;
}

export default function JoelleAyadExperience({
  onBook
}: {
  onBook: () => void;
}) {
  const [activeService, setActiveService] = useState(0);
  const [activeCase, setActiveCase] = useState(0);
  const [comparison, setComparison] = useState(51);
  const [activeDoctorImage, setActiveDoctorImage] = useState(0);
  const [activeStory, setActiveStory] = useState(0);
  const [activeArticle, setActiveArticle] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  const service = services[activeService] ?? services[0];
  const selectedCase = cases[activeCase] ?? cases[0];
  const story = testimonials[activeStory] ?? testimonials[0];
  const article = articles[activeArticle] ?? articles[0];

  return (
    <main className="ayad-joelle">
      <section className="aj-hero" id="home">
        <div className="aj-hero-image">
          <img src={gallery[0].src} alt="" fetchPriority="high" />
        </div>
        <div className="aj-hero-shade" />
        <div className="aj-hero-grid">
          <div className="aj-hero-copy">
            <span className="aj-kicker"><i /> JOELLE SPECIALIZED DENTAL CENTER</span>
            <h1>{siteContent.hero.title}</h1>
            <p>{siteContent.hero.description}</p>
            <div className="aj-hero-actions">
              <button className="aj-button aj-button-light" onClick={onBook}>
                احجز موعدك <ArrowUpLeft size={17} />
              </button>
              <a href="#about" className="aj-text-link">
                اكتشف جويل <ArrowDown size={16} />
              </a>
            </div>
          </div>
          <div className="aj-hero-side">
            <span>01 / 11</span>
            <i />
            <span>THE JOELLE EXPERIENCE</span>
          </div>
        </div>
        <div className="aj-hero-bottom">
          <span>بغداد · العراق</span>
          <span>SCROLL TO DISCOVER</span>
          <span>CARE · SCIENCE · CONFIDENCE</span>
        </div>
        <div className="aj-hero-watermark" aria-hidden="true">J.</div>
      </section>

      <div className="aj-marquee" aria-label="خدمات مركز جويل">
        <div className="aj-marquee-track">
          {[0, 1].map((copy) => (
            <div className="aj-marquee-set" key={copy}>
              <span>رعاية متخصصة</span><i>✳</i>
              <span>تجميل الأسنان</span><i>✳</i>
              <span>تقنيات حديثة</span><i>✳</i>
              <span>ابتسامة بثقة</span><i>✳</i>
              <span>زراعة وتقويم الأسنان</span><i>✳</i>
            </div>
          ))}
        </div>
      </div>

      <section className="aj-doctor section" id="team">
        <div className="container">
          <div className="aj-doctor-layout">
            <Reveal className="aj-doctor-portrait">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeDoctorImage}
                  src={doctorPortraits[activeDoctorImage]}
                  alt="د. زيد جمال الكناني"
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  loading="lazy"
                />
              </AnimatePresence>
              <span>JOELLE / MEDICAL TEAM</span>
            </Reveal>
            <Reveal className="aj-doctor-copy" delay={0.12}>
              <SectionNumber>01 — OUR SPECIALIST</SectionNumber>
              <span className="aj-kicker aj-kicker-dark"><i /> الخبرة الطبية</span>
              <h2>خبرة طبية<br /><em>تمنحك الثقة.</em></h2>
              <h3>د. زيد جمال الكناني</h3>
              <p>أخصائي طب أسنان · مركز جويل التخصصي</p>
              <p className="aj-doctor-note">تعرف على الطبيب من خلال صوره ومواده الطبية المنشورة على الموقع الأصلي للمركز.</p>
              <div className="aj-doctor-thumbs">
                {doctorPortraits.map((src, index) => (
                  <button
                    key={src}
                    type="button"
                    className={activeDoctorImage === index ? "active" : ""}
                    onClick={() => setActiveDoctorImage(index)}
                    aria-label={`عرض صورة الطبيب ${index + 1}`}
                    aria-pressed={activeDoctorImage === index}
                  >
                    <img src={src} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="aj-intro section" id="about">
        <div className="container">
          <div className="aj-intro-top">
            <Reveal>
              <SectionNumber>02 — ABOUT JOELLE</SectionNumber>
              <span className="aj-kicker aj-kicker-dark"><i /> من نحن</span>
              <h2>{siteContent.name}</h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="aj-intro-description">{siteContent.servicesIntro.description}</p>
              <a className="aj-underlined-link" href="#services">اكتشف خدماتنا <ArrowUpLeft size={16} /></a>
            </Reveal>
          </div>
          <div className="aj-intro-visual">
            <div className="aj-intro-image">
              <img src={gallery[4].src} alt={gallery[4].label} loading="lazy" />
            </div>
            <div className="aj-intro-caption">
              <span>JOELLE / BAGHDAD</span>
              <strong>تجربة رعاية تبدأ بالاهتمام بالتفاصيل</strong>
            </div>
            <div className="aj-intro-mark">J</div>
          </div>
          <div className="aj-stat-row">
            {siteContent.stats.map((stat, index) => (
              <Reveal className="aj-stat" delay={index * 0.08} key={stat.label}>
                <span>0{index + 1}</span>
                <strong>{stat.value}</strong>
                <p>{stat.label}</p>
              </Reveal>
            ))}
            <Reveal className="aj-stat aj-stat-wide" delay={0.24}>
              <span>04</span>
              <strong>5000+</strong>
              <p>{siteContent.cases.count}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="aj-statement">
        <div className="aj-statement-bg" />
        <div className="container aj-statement-inner">
          <Reveal>
            <SectionNumber>03 — OUR APPROACH</SectionNumber>
            <span className="aj-kicker"><i /> فلسفتنا في الرعاية</span>
            <h2>العناية بالتفاصيل<br /><em>تصنع الفرق.</em></h2>
            <p>{siteContent.servicesIntro.description}</p>
          </Reveal>
          <div className="aj-statement-side">
            <span>01</span><i /><span>02</span><i /><span>03</span>
          </div>
        </div>
      </section>

      <section className="aj-services section" id="services">
        <div className="container">
          <div className="aj-section-heading">
            <Reveal>
              <SectionNumber>04 — OUR SERVICES</SectionNumber>
              <span className="aj-kicker aj-kicker-dark"><i /> خدماتنا</span>
              <h2>كل ابتسامة لها<br /><em>حكاية مختلفة.</em></h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p>{siteContent.servicesIntro.title}</p>
              <span className="aj-heading-note">استكشف خدمات مركز جويل التخصصي</span>
            </Reveal>
          </div>
          <div className="aj-services-layout">
            <div className="aj-service-list">
              {services.map((item, index) => (
                <button
                  type="button"
                  key={item.title}
                  className={activeService === index ? "aj-service-item active" : "aj-service-item"}
                  onClick={() => setActiveService(index)}
                  aria-pressed={activeService === index}
                >
                  <span className="aj-service-index">0{index + 1}</span>
                  <strong>{item.title}</strong>
                  <ArrowUpLeft size={19} />
                </button>
              ))}
              <div className="aj-service-note">
                <span>PERSONALISED DENTAL CARE</span>
                <p>يتم تحديد العلاج المناسب بعد تقييم الحالة من قبل الطبيب المختص.</p>
              </div>
            </div>
            <div className="aj-service-feature">
              <AnimatePresence mode="wait">
                <motion.div
                  className="aj-service-feature-image"
                  key={service.image}
                  initial={{ opacity: 0, scale: 1.035 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.45 }}
                >
                  <img src={service.image} alt={service.title} loading="lazy" />
                </motion.div>
              </AnimatePresence>
              <div className="aj-service-feature-caption">
                <span>0{activeService + 1} / 0{services.length}</span>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <button className="aj-round-arrow" onClick={onBook} aria-label="احجز استشارة">
                  <ArrowUpLeft />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      

      <section className="aj-technology section" id="technology">
        <div className="container aj-tech-layout">
          <Reveal className="aj-tech-image">
            <img src={media + "ChatGPT-Image-Aug-10-2026-07_59_35-PM-1024x690.webp"} alt="تقنيات طب الأسنان" loading="lazy" />
            <span>TECHNOLOGY &amp; CARE</span>
          </Reveal>
          <Reveal className="aj-tech-copy" delay={0.14}>
            <SectionNumber>05 — DIGITAL EXPERIENCE</SectionNumber>
            <span className="aj-kicker"><i /> التقنية والابتكار</span>
            <h2>{siteContent.ai.title}</h2>
            <p>{siteContent.ai.description}</p>
            <ul>
              {siteContent.ai.points.map((point) => (
                <li key={point}><Check size={16} />{point}</li>
              ))}
            </ul>
            <span className="aj-tech-disclaimer">هذه معلومات تعريفية عن الخدمة كما وردت في الموقع الأصلي؛ لا تمثل هذه المعاينة أداة تشخيص طبي فعلي.</span>
          </Reveal>
        </div>
      </section>

      <section className="aj-experience section" id="experience">
        <div className="container">
          <div className="aj-experience-heading">
            <Reveal>
              <SectionNumber>06 — THE EXPERIENCE</SectionNumber>
              <span className="aj-kicker"><i /> تجربة جويل</span>
              <h2>مساحة صُممت<br /><em>لراحتك.</em></h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p>صور من مركز جويل ومواده المنشورة، تعرض أجواء الرعاية والتفاصيل التي تشكل تجربة المراجع.</p>
              <span className="aj-heading-note">A CLOSER LOOK INSIDE JOELLE</span>
            </Reveal>
          </div>
          <div className="aj-gallery">
            <div className="aj-gallery-main">
              <img src={gallery[1].src} alt={gallery[1].label} loading="lazy" />
              <span>01 / JOELLE</span>
            </div>
            <div className="aj-gallery-side">
              <div><img src={gallery[2].src} alt={gallery[2].label} loading="lazy" /><span>02 / DETAILS</span></div>
              <div><img src={gallery[3].src} alt={gallery[3].label} loading="lazy" /><span>03 / CARE</span></div>
            </div>
          </div>
          <div className="aj-gallery-ribbon">
            {gallery.slice(3).map((item, index) => (
              <div key={item.src}>
                <img src={item.src} alt={item.label} loading="lazy" />
                <span>0{index + 4} / {item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      

      <section className="aj-cases section" id="cases">
        <div className="container">
          <div className="aj-cases-heading">
            <Reveal>
              <SectionNumber>07 — REAL RESULTS</SectionNumber>
              <span className="aj-kicker"><i /> النتائج تتحدث</span>
              <h2>{siteContent.cases.title}</h2>
              <p>{siteContent.cases.description}</p>
            </Reveal>
            <Reveal delay={0.12} className="aj-cases-count">
              <strong>5000+</strong>
              <span>{siteContent.cases.count}</span>
            </Reveal>
          </div>
          <div className="aj-case-stage">
            <div className="aj-case-controls" aria-label="اختر حالة للمقارنة">
              {cases.map((item, index) => (
                <button
                  type="button"
                  key={item.id}
                  className={activeCase === index ? "active" : ""}
                  onClick={() => { setActiveCase(index); setComparison(51); }}
                  aria-label={`الحالة ${index + 1}`}
                  aria-pressed={activeCase === index}
                >
                  <img src={item.after} alt="" loading="lazy" />
                  <span>0{index + 1}</span>
                  <small>{item.category}</small>
                </button>
              ))}
            </div>
            <div className="aj-before-after">
              <img src={selectedCase.before} alt="قبل العلاج" loading="lazy" />
              <div className="aj-after-layer" style={{ clipPath: `inset(0 ${100 - comparison}% 0 0)` }}>
                <img src={selectedCase.after} alt="بعد العلاج" loading="lazy" />
              </div>
              <div className="aj-comparison-line" style={{ left: `${comparison}%` }}>
                <span><ArrowLeft size={13} /><ArrowRight size={13} /></span>
              </div>
              <span className="aj-before-label">BEFORE</span>
              <span className="aj-after-label">AFTER</span>
              <input
                type="range"
                min="0"
                max="100"
                value={comparison}
                onChange={(event) => setComparison(Number(event.target.value))}
                aria-label="قارن بين النتيجة قبل وبعد"
              />
            </div>
            <div className="aj-case-footer">
              <span>REAL CASES / JOELLE</span>
              <span>اسحب للمقارنة بين النتيجتين</span>
            </div>
          </div>
        </div>
      </section>

      <section className="aj-testimonials section" id="stories">
        <div className="container aj-testimonial-layout">
          <Reveal className="aj-testimonial-image">
            <img src={story.image} alt="من قصص وتجارب مراجعي مركز جويل" loading="lazy" />
            <span>JOELLE / PATIENT STORIES</span>
          </Reveal>
          <Reveal className="aj-testimonial-copy" delay={0.12}>
            <SectionNumber>08 — PATIENT STORIES</SectionNumber>
            <span className="aj-kicker aj-kicker-dark"><i /> تجارب المراجعين</span>
            <span className="aj-story-index">0{activeStory + 1} <i>/ 0{testimonials.length}</i></span>
            <h2>{siteContent.stories.title}</h2>
            <blockquote>“{story.quote}”</blockquote>
            <p>{story.title}</p>
            <div className="aj-story-nav">
              <button onClick={() => setActiveStory((activeStory + testimonials.length - 1) % testimonials.length)} aria-label="القصة السابقة"><ArrowRight /></button>
              <button onClick={() => setActiveStory((activeStory + 1) % testimonials.length)} aria-label="القصة التالية"><ArrowLeft /></button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="aj-journal section" id="journal">
        <div className="container">
          <div className="aj-journal-heading">
            <Reveal>
              <SectionNumber>09 — THE JOURNAL</SectionNumber>
              <span className="aj-kicker aj-kicker-dark"><i /> المعرفة الطبية</span>
              <h2>{siteContent.blog.title}</h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p>{siteContent.blog.description}</p>
              <a className="aj-underlined-link" href="https://joellesc.iq/كافة-المقالات/" target="_blank" rel="noreferrer">جميع المقالات <ArrowUpLeft size={16} /></a>
            </Reveal>
          </div>
          <div className="aj-journal-feature">
            <div className="aj-journal-image">
              <img src={article.image} alt="" loading="lazy" />
              <span>JOELLE / HEALTH JOURNAL</span>
            </div>
            <div className="aj-journal-copy">
              <span>0{activeArticle + 1} / 0{articles.length}</span>
              <h3>{article.title}</h3>
              <p>{article.excerpt}</p>
              <a href={article.href} target="_blank" rel="noreferrer">اقرأ المقال كاملاً <ArrowUpLeft size={17} /></a>
              <div className="aj-journal-nav">
                <button onClick={() => setActiveArticle((activeArticle + articles.length - 1) % articles.length)} aria-label="المقال السابق"><ArrowRight /></button>
                <button onClick={() => setActiveArticle((activeArticle + 1) % articles.length)} aria-label="المقال التالي"><ArrowLeft /></button>
              </div>
            </div>
          </div>
        </div>
      </section>

            <section className="aj-payment section" id="payment">
        <div className="container">
          <div className="aj-payment-strip">
            <div><span>{siteContent.payment.eyebrow}</span><strong>0%</strong></div>
            <p>{siteContent.payment.title}</p>
            <small>{siteContent.payment.note}</small>
          </div>
        </div>
      </section>

<section className="aj-contact section" id="contact">
        <div className="container">
          <div className="aj-contact-top">
            <Reveal>
              <SectionNumber>10 — YOUR NEXT STEP</SectionNumber>
              <span className="aj-kicker"><i /> تواصل مع جويل</span>
              <h2>ابتسامتك القادمة<br /><em>تبدأ من هنا.</em></h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p>{siteContent.hotline.description}</p>
              <button className="aj-button aj-button-light" onClick={onBook}>احجز موعدك <ArrowUpLeft size={17} /></button>
            </Reveal>
          </div>
          <div className="aj-contact-grid">
            <div className="aj-contact-item">
              <span>CALL / HOTLINE</span>
              <strong>{siteContent.contact.phone}</strong>
              <a href={`tel:${siteContent.contact.phone}`}><Phone size={15} /> اتصل بنا</a>
            </div>
            <div className="aj-contact-item">
              <span>VISIT JOELLE</span>
              <p><MapPin size={16} /> {siteContent.contact.address}</p>
              <a href={siteContent.contact.map} target="_blank" rel="noreferrer">افتح الموقع على الخريطة <ArrowUpRight size={15} /></a>
            </div>
            <div className="aj-contact-item">
              <span>EMAIL</span>
              <a href={`mailto:${siteContent.contact.email}`}>{siteContent.contact.email}</a>
              <p>يسعدنا استقبال استفساراتكم</p>
            </div>
          </div>

          <div className="aj-faq">
            <div className="aj-faq-heading">
              <span className="aj-kicker"><i /> الأسئلة الشائعة</span>
              <h3>كيف يمكننا مساعدتك؟</h3>
            </div>
            <div className="aj-faq-list">
              {faqs.map((faq, index) => (
                <div className={openFaq === index ? "aj-faq-item active" : "aj-faq-item"} key={faq.question}>
                  <button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}>
                    <span>0{index + 1}</span>
                    <strong>{faq.question}</strong>
                    <i>{openFaq === index ? "−" : "+"}</i>
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === index && (
                      <motion.div
                        className="aj-faq-answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p>{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
          <footer className="aj-footer">
            <a href="#home" className="aj-footer-brand">JOELLE<span>.</span></a>
            <span>مركز جويل التخصصي لطب وتجميل الأسنان</span>
            <span>© JOELLE · BAGHDAD</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
