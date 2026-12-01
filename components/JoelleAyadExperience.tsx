"use client";

import { useState, type ReactNode } from "react";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight,
  Check, MapPin, Phone, Sparkles
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  articles, cases, faqs, services, siteContent, testimonials
} from "@/lib/content";

const wp = "https://joellesc.iq/wp-content/uploads/2024/08/";
const clinicImages = [
  "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=85&w=1800",
  "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=85&w=1400",
  "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=85&w=1400",
  "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=85&w=1400"
];
const doctorPortraits = [
  wp + "290_result.webp",
  wp + "2432567_0_result.webp",
  wp + "19_2024-638559030538666953-866_result.webp"
];

function Reveal({ children, className = "", delay = 0 }: {
  children: ReactNode; className?: string; delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduced ? 0 : 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHead({ number, eyebrow, title, description }: {
  number: string; eyebrow: string; title: ReactNode; description?: string;
}) {
  return (
    <div className="jj-section-head">
      <div className="jj-section-index"><span>{number}</span><i /></div>
      <div className="jj-section-title">
        <span className="jj-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {description && <p className="jj-section-description">{description}</p>}
    </div>
  );
}

export default function JoelleAyadExperience({ onBook }: { onBook: () => void }) {
  const [activeService, setActiveService] = useState(0);
  const [activeCase, setActiveCase] = useState(0);
  const [comparison, setComparison] = useState(50);
  const [activeDoctorImage, setActiveDoctorImage] = useState(0);
  const [activeStory, setActiveStory] = useState(0);
  const [activeArticle, setActiveArticle] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const service = services[activeService] ?? services[0];
  const selectedCase = cases[activeCase] ?? cases[0];
  const story = testimonials[activeStory] ?? testimonials[0];
  const article = articles[activeArticle] ?? articles[0];

  return (
    <main className="joelle-journey">
      <section className="jj-hero" id="home">
        <div className="jj-hero-photo">
          <img src={clinicImages[0]} alt="بيئة عيادة أسنان حديثة" fetchPriority="high" />
        </div>
        <div className="jj-hero-overlay" />
        <div className="jj-hero-content">
          <div className="jj-hero-topline">
            <span>JOELLE SPECIALIZED DENTAL CENTER</span>
            <span>بغداد · العراق</span>
          </div>
          <div className="jj-hero-main">
            <Reveal className="jj-hero-copy">
              <span className="jj-eyebrow"><i /> مركز جويل التخصصي لطب وتجميل الأسنان</span>
              <h1>{siteContent.hero.title}</h1>
              <p>{siteContent.hero.description}</p>
              <div className="jj-hero-actions">
                <button className="jj-button jj-button-light" onClick={onBook}>احجز موعدك <ArrowUpLeft size={17} /></button>
                <a href="#about" className="jj-hero-link">اكتشف المركز <ArrowDown size={16} /></a>
              </div>
            </Reveal>
            <div className="jj-hero-aside">
              <span className="jj-hero-aside-mark">J.</span>
              <span>CARE · SCIENCE · CONFIDENCE</span>
              <strong>01 <i /> 10</strong>
            </div>
          </div>
          <div className="jj-hero-bottom">
            <span>JOELLE / BAGHDAD</span>
            <a href="#doctor">اكتشف قصة المركز <ArrowDown size={14} /></a>
            <span>SCROLL TO DISCOVER</span>
          </div>
        </div>
      </section>

      <div className="jj-ribbon" aria-label="خدمات مركز جويل">
        <div className="jj-ribbon-track">
          {[0, 1].map((copy) => (
            <div className="jj-ribbon-set" key={copy}>
              {["رعاية متخصصة", "تجميل الأسنان", "تقنيات حديثة", "ابتسامة بثقة", "زراعة وتقويم الأسنان"].map((label) => (
                <span key={label}>{label}<i>✳</i></span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="jj-founder jj-section" id="doctor">
        <div className="jj-container">
          <SectionHead number="01" eyebrow="THE SPECIALIST / الخبرة الطبية" title={<>الخبرة الطبية<br /><em>تمنحك الثقة.</em></>} />
          <div className="jj-founder-grid">
            <Reveal className="jj-founder-image">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeDoctorImage}
                  src={doctorPortraits[activeDoctorImage]}
                  alt="د. زيد جمال الكناني"
                  initial={{ opacity: 0, scale: 1.025 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                />
              </AnimatePresence>
              <span>JOELLE / MEDICAL TEAM</span>
              <b>01—03</b>
            </Reveal>
            <Reveal className="jj-founder-copy" delay={0.12}>
              <span className="jj-eyebrow">طبيب مركز جويل</span>
              <h3>د. زيد جمال الكناني</h3>
              <p className="jj-founder-role">أخصائي طب أسنان · مركز جويل التخصصي</p>
              <p className="jj-founder-note">تعرف على الطبيب من خلال صوره ومواده الطبية المنشورة على الموقع الأصلي للمركز.</p>
              <div className="jj-founder-thumbs">
                {doctorPortraits.map((src, index) => (
                  <button key={src} className={activeDoctorImage === index ? "is-active" : ""} onClick={() => setActiveDoctorImage(index)} aria-label={`عرض صورة الطبيب ${index + 1}`}>
                    <img src={src} alt="" />
                    <span>0{index + 1}</span>
                  </button>
                ))}
              </div>
              <a className="jj-line-link" href="https://joellesc.iq/" target="_blank" rel="noreferrer">الموقع الرسمي للمركز <ArrowUpLeft size={16} /></a>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="jj-about jj-section" id="about">
        <div className="jj-container">
          <SectionHead number="02" eyebrow="ABOUT JOELLE / عن المركز" title={<>رعاية متخصصة،<br /><em>واهتمام بالتفاصيل.</em></>} description={siteContent.servicesIntro.description} />
          <div className="jj-about-visual">
            <div className="jj-about-image"><img src={clinicImages[1]} alt="رعاية واستشارة طب الأسنان" loading="lazy" /></div>
            <div className="jj-about-caption"><span>JOELLE / BAGHDAD</span><strong>{siteContent.name}</strong></div>
            <div className="jj-about-seal">J<span>·</span></div>
          </div>
          <div className="jj-stats">
            {siteContent.stats.map((stat, index) => (
              <div className="jj-stat" key={stat.label}>
                <span>0{index + 1}</span><strong>{stat.value}</strong><p>{stat.label}</p>
              </div>
            ))}
            <div className="jj-stat">
              <span>04</span><strong>5000+</strong><p>{siteContent.cases.count}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="jj-services jj-section" id="services">
        <div className="jj-container">
          <SectionHead number="03" eyebrow="OUR SERVICES / خدماتنا" title={<>كل ابتسامة لها<br /><em>حكاية مختلفة.</em></>} description={siteContent.servicesIntro.title} />
          <div className="jj-services-layout">
            <div className="jj-service-menu">
              {services.map((item, index) => (
                <button key={item.title} className={activeService === index ? "jj-service-row is-active" : "jj-service-row"} onClick={() => setActiveService(index)} aria-pressed={activeService === index}>
                  <span>0{index + 1}</span><strong>{item.title}</strong><ArrowUpLeft size={18} />
                </button>
              ))}
              <p className="jj-service-note">يتم تحديد العلاج المناسب بعد تقييم الحالة من قبل الطبيب المختص.</p>
            </div>
            <div className="jj-service-feature">
              <AnimatePresence mode="wait">
                <motion.div key={service.image} className="jj-service-image" initial={{ opacity: 0, scale: 1.025 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: .45 }}>
                  <img src={service.image} alt={service.title} loading="lazy" />
                </motion.div>
              </AnimatePresence>
              <div className="jj-service-feature-copy">
                <span>0{activeService + 1} / 0{services.length}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <button onClick={onBook} aria-label="احجز استشارة لهذه الخدمة"><ArrowUpLeft size={19} /></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="jj-hotline">
        <div className="jj-hotline-image"><img src={clinicImages[2]} alt="رعاية الأسنان" loading="lazy" /></div>
        <div className="jj-hotline-shade" />
        <div className="jj-container jj-hotline-content">
          <span className="jj-eyebrow"><i /> {siteContent.hotline.eyebrow}</span>
          <h2>{siteContent.hotline.title}</h2>
          <p>{siteContent.hotline.description}</p>
          <div className="jj-hotline-points">{siteContent.hotline.points.map((point) => <span key={point}><Check size={15} />{point}</span>)}</div>
          <div className="jj-hotline-bottom">
            <div><span>CALL / HOTLINE</span><strong>{siteContent.hotline.number}</strong></div>
            <a href={`tel:${siteContent.hotline.number}`}>اتصل الآن <ArrowUpLeft size={18} /></a>
          </div>
        </div>
      </section>

      <section className="jj-technology jj-section" id="technology">
        <div className="jj-container jj-tech-grid">
          <Reveal className="jj-tech-image">
            <img src={clinicImages[3]} alt="تقنيات طب الأسنان" loading="lazy" />
            <span>TECHNOLOGY / JOELLE</span>
          </Reveal>
          <Reveal className="jj-tech-copy" delay={0.12}>
            <SectionHead number="04" eyebrow="DIGITAL EXPERIENCE / التقنية والابتكار" title={<>التقنية في خدمة<br /><em>ابتسامتك.</em></>} description={siteContent.ai.description} />
            <ul>{siteContent.ai.points.map((point) => <li key={point}><Check size={16} />{point}</li>)}</ul>
            <a className="jj-button jj-button-dark" href="https://joellesc.iq/ai-smile-assistance-ar/" target="_blank" rel="noreferrer">جرّب تشخيص الابتسامة <ArrowUpLeft size={17} /></a>
            <small>هذه معلومات تعريفية عن الخدمة كما وردت في الموقع الأصلي؛ لا تمثل هذه المعاينة أداة تشخيص طبي فعلي.</small>
          </Reveal>
        </div>
      </section>

      <section className="jj-gallery jj-section" id="experience">
        <div className="jj-container">
          <SectionHead number="05" eyebrow="THE JOELLE EXPERIENCE / تجربة المركز" title={<>تفاصيل تصنع<br /><em>تجربة مختلفة.</em></>} description="اكتشف تجربة مركز جويل من خلال الخدمات والصور المنشورة على الموقع الأصلي." />
          <div className="jj-gallery-grid">
            <figure className="jj-gallery-large"><img src={clinicImages[0]} alt="بيئة علاج الأسنان" loading="lazy" /><figcaption><span>01 / CARE</span><strong>رعاية متخصصة</strong></figcaption></figure>
            <figure><img src={clinicImages[1]} alt="استشارة طب الأسنان" loading="lazy" /><figcaption><span>02 / CONSULTATION</span><strong>اهتمام بالتفاصيل</strong></figcaption></figure>
            <figure><img src={clinicImages[2]} alt="إجراء طب الأسنان" loading="lazy" /><figcaption><span>03 / TREATMENT</span><strong>تقنيات حديثة</strong></figcaption></figure>
          </div>
        </div>
      </section>

      <section className="jj-cases jj-section" id="cases">
        <div className="jj-container">
          <SectionHead number="06" eyebrow="REAL RESULTS / نتائج حقيقية" title={<>قبل وبعد،<br /><em>والنتيجة تتحدث.</em></>} description={siteContent.cases.description} />
          <div className="jj-cases-meta"><strong>5000+</strong><span>{siteContent.cases.count}</span></div>
          <div className="jj-case-thumbs">
            {cases.map((item, index) => (
              <button key={item.id} className={activeCase === index ? "is-active" : ""} onClick={() => { setActiveCase(index); setComparison(50); }} aria-label={`الحالة ${index + 1}`}>
                <img src={item.after} alt="" loading="lazy" /><span>0{index + 1}</span>
              </button>
            ))}
          </div>
          <div className="jj-before-after">
            <img src={selectedCase.before} alt="قبل العلاج" loading="lazy" />
            <div className="jj-after-layer" style={{ clipPath: `inset(0 ${100 - comparison}% 0 0)` }}><img src={selectedCase.after} alt="بعد العلاج" loading="lazy" /></div>
            <div className="jj-comparison-line" style={{ left: `${comparison}%` }}><span><ArrowLeft size={13} /><ArrowRight size={13} /></span></div>
            <span className="jj-before-label">BEFORE</span><span className="jj-after-label">AFTER</span>
            <input type="range" min="0" max="100" value={comparison} onChange={(event) => setComparison(Number(event.target.value))} aria-label="قارن بين النتيجة قبل وبعد" />
          </div>
          <div className="jj-case-caption"><span>JOELLE / CASE FILES</span><span>اسحب للمقارنة بين النتيجتين</span></div>
        </div>
      </section>

      <section className="jj-stories jj-section" id="stories">
        <div className="jj-container">
          <SectionHead number="07" eyebrow="PATIENT STORIES / تجارب المراجعين" title={<>قصص نجاح،<br /><em>وابتسامات جديدة.</em></>} description={siteContent.stories.description} />
          <div className="jj-story-feature">
            <div className="jj-story-image"><img src={story.image} alt="من قصص وتجارب مراجعي مركز جويل" loading="lazy" /><span>JOELLE / PATIENT STORIES</span></div>
            <div className="jj-story-copy">
              <span className="jj-story-index">0{activeStory + 1} / 0{testimonials.length}</span>
              <blockquote>“{story.quote}”</blockquote>
              <h3>{story.title}</h3>
              <div className="jj-story-controls">
                <button onClick={() => setActiveStory((activeStory + testimonials.length - 1) % testimonials.length)} aria-label="القصة السابقة"><ArrowRight /></button>
                <button onClick={() => setActiveStory((activeStory + 1) % testimonials.length)} aria-label="القصة التالية"><ArrowLeft /></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="jj-journal jj-section" id="journal">
        <div className="jj-container">
          <SectionHead number="08" eyebrow="THE JOURNAL / المعرفة الطبية" title={<>المعرفة الطبية<br /><em>جزء من الرعاية.</em></>} description={siteContent.blog.description} />
          <div className="jj-journal-feature">
            <div className="jj-journal-image"><img src={article.image} alt="" loading="lazy" /><span>JOELLE / HEALTH JOURNAL</span></div>
            <div className="jj-journal-copy">
              <span>0{activeArticle + 1} / 0{articles.length}</span>
              <h3>{article.title}</h3><p>{article.excerpt}</p>
              <a href={article.href} target="_blank" rel="noreferrer">اقرأ المقال كاملاً <ArrowUpLeft size={17} /></a>
              <div className="jj-journal-controls">
                <button onClick={() => setActiveArticle((activeArticle + articles.length - 1) % articles.length)} aria-label="المقال السابق"><ArrowRight /></button>
                <button onClick={() => setActiveArticle((activeArticle + 1) % articles.length)} aria-label="المقال التالي"><ArrowLeft /></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="jj-payment jj-section" id="payment">
        <div className="jj-container jj-payment-grid">
          <div className="jj-payment-image"><img src={wp + "New-Project-30-1024x576.webp"} alt="Qi Card" loading="lazy" /></div>
          <div className="jj-payment-copy">
            <span className="jj-eyebrow">PAYMENT / خطط الدفع</span>
            <strong>0%</strong>
            <h2>{siteContent.payment.title}</h2>
            <p>{siteContent.payment.description}</p>
            <small>{siteContent.payment.note}</small>
          </div>
        </div>
      </section>

      <section className="jj-contact jj-section" id="contact">
        <div className="jj-container">
          <SectionHead number="09" eyebrow="YOUR NEXT STEP / تواصل معنا" title={<>ابتسامتك القادمة<br /><em>تبدأ من هنا.</em></>} description={siteContent.hotline.description} />
          <div className="jj-contact-grid">
            <div><span>PHONE / CALL</span><strong>{siteContent.contact.phone}</strong><a href={`tel:${siteContent.contact.phone}`}>اتصل بنا <ArrowUpLeft size={15} /></a></div>
            <div><span>VISIT JOELLE</span><p><MapPin size={16} />{siteContent.contact.address}</p><a href={siteContent.contact.map} target="_blank" rel="noreferrer">افتح الموقع على الخريطة <ArrowUpRight size={15} /></a></div>
            <div><span>EMAIL</span><a href={`mailto:${siteContent.contact.email}`}>{siteContent.contact.email}</a><p>يسعدنا استقبال استفساراتكم</p></div>
          </div>
          <div className="jj-faq">
            <div><span className="jj-eyebrow">QUESTIONS / الاستفسارات</span><h3>الأسئلة الشائعة</h3></div>
            <div className="jj-faq-list">
              {faqs.map((faq, index) => (
                <div className={openFaq === index ? "is-open" : ""} key={faq.question}>
                  <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}>
                    <span>0{index + 1}</span><strong>{faq.question}</strong><b>{openFaq === index ? "−" : "+"}</b>
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === index && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .25 }}>{faq.answer}</motion.p>}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
          <footer className="jj-footer">
            <a href="#home">joelle<span>.</span></a>
            <span>مركز جويل التخصصي لطب وتجميل الأسنان</span>
            <span>© JOELLE · BAGHDAD</span>
            <a href="#home" className="jj-back-top">العودة للأعلى ↑</a>
          </footer>
        </div>
      </section>
    </main>
  );
}
