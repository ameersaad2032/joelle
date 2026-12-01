"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight,
  Check, MapPin, Phone, Sparkles
} from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  articles, cases, faqs, services, siteContent, testimonials
} from "@/lib/content";

const wp = "https://joellesc.iq/wp-content/uploads/2024/08/";
const doctorPortraits = [
  wp + "290_result.webp",
  wp + "2432567_0_result.webp",
  wp + "19_2024-638559030538666953-866_result.webp"
];
const clinicImages = [
  testimonials[0]?.image ?? cases[0].after,
  cases[0].after,
  testimonials[1]?.image ?? cases[1].after,
  doctorPortraits[0]
];

const chapters = [
  { id: "home", label: "البداية" },
  { id: "doctor", label: "الخبرة الطبية" },
  { id: "about", label: "عن جويل" },
  { id: "services", label: "الخدمات" },
  { id: "cases", label: "الحالات والنتائج" },
  { id: "stories", label: "تجارب المراجعين" },
  { id: "journal", label: "المعرفة الطبية" },
  { id: "contact", label: "التواصل" }
];

function Reveal({ children, className = "", delay = 0 }: {
  children: ReactNode; className?: string; delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 34, filter: "blur(9px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: reduced ? 0 : 0.95, delay, ease: [0.22, 1, 0.36, 1] }}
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
  const [activeChapter, setActiveChapter] = useState("home");
  const heroRef = useRef<HTMLElement>(null);
  const casesRef = useRef<HTMLElement>(null);
  const service = services[activeService] ?? services[0];
  const story = testimonials[activeStory] ?? testimonials[0];
  const article = articles[activeArticle] ?? articles[0];
  const reduced = useReducedMotion();

  const { scrollYProgress: pageProgress } = useScroll();
  const smoothPageProgress = useSpring(pageProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroImageY = useTransform(heroProgress, [0, 1], reduced ? ["0%", "0%"] : ["0%", "18%"]);
  const heroImageScale = useTransform(heroProgress, [0, 1], reduced ? [1, 1] : [1, 1.18]);
  const heroCopyY = useTransform(heroProgress, [0, 1], reduced ? [0, 0] : [0, -92]);
  const { scrollYProgress: caseProgress } = useScroll({ target: casesRef, offset: ["start start", "end end"] });
  const smoothCaseProgress = useSpring(caseProgress, { stiffness: 85, damping: 24, restDelta: 0.001 });
  const caseTrackX = useTransform(caseProgress, [0, 1], reduced ? ["0%", "0%"] : ["0%", "-83.333%"]);

  useMotionValueEvent(caseProgress, "change", (latest) => {
    const next = Math.min(cases.length - 1, Math.floor(latest * cases.length));
    setActiveCase((current) => current === next ? current : next);
  });

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sections = chapters
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection) {
          setActiveChapter((current) =>
            current === visibleSection.target.id ? current : visibleSection.target.id
          );
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.005, 0.01, 0.02, 0.05, 0.1]
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const activeChapterIndex = Math.max(
    0,
    chapters.findIndex((chapter) => chapter.id === activeChapter)
  );

  return (
    <main className="joelle-journey">
      <motion.div className="jj-scroll-progress" style={{ scaleX: smoothPageProgress }} />
      <nav className="jj-chapter-rail" aria-label="التنقل بين أقسام الموقع">
        <span className="jj-chapter-rail-track" aria-hidden="true">
          <motion.i
            animate={{ scaleY: (activeChapterIndex + 1) / chapters.length }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        </span>
        {chapters.map((chapter, index) => (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            className={activeChapter === chapter.id ? "is-active" : ""}
            aria-label={chapter.label}
            aria-current={activeChapter === chapter.id ? "location" : undefined}
            title={chapter.label}
          >
            <i aria-hidden="true" />
            <span>{chapter.label}</span>
            <b aria-hidden="true">{String(index + 1).padStart(2, "0")}</b>
          </a>
        ))}
      </nav>
      <section ref={heroRef} className="jj-hero" id="home">
        <motion.div className="jj-hero-photo" style={{ y: heroImageY, scale: heroImageScale }}>
          <img src={clinicImages[0]} alt="إحدى ابتسامات مراجعي مركز جويل" fetchPriority="high" />
        </motion.div>
        <div className="jj-hero-overlay" />
        <div className="jj-hero-content">
          <div className="jj-hero-topline">
            <span>JOELLE SPECIALIZED DENTAL CENTER</span>
            <span>بغداد · العراق</span>
          </div>
          <div className="jj-hero-main">
            <motion.div className="jj-hero-copy" style={{ y: heroCopyY }}
              initial={reduced ? false : { opacity: 0, y: 42, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: reduced ? 0 : 1.15, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
              <span className="jj-eyebrow"><i /> مركز جويل التخصصي لطب وتجميل الأسنان</span>
              <motion.h1 aria-label={siteContent.hero.title} initial="hidden" animate="visible"
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.075, delayChildren: 0.32 } } }}>
                {siteContent.hero.title.split(" ").map((word, index) => (
                  <motion.span className="jj-hero-word" key={index}
                    variants={{ hidden: { y: "112%", opacity: 0, filter: "blur(8px)" }, visible: { y: "0%", opacity: 1, filter: "blur(0px)" } }}
                    transition={{ duration: reduced ? 0 : .82, ease: [0.22, 1, 0.36, 1] }}>
                    {word}{index < siteContent.hero.title.split(" ").length - 1 ? " " : ""}
                  </motion.span>
                ))}
              </motion.h1>
              <p>{siteContent.hero.description}</p>
              <div className="jj-hero-actions">
                <button className="jj-button jj-button-light" onClick={onBook}>احجز موعدك <ArrowUpLeft size={17} /></button>
                <a href="#about" className="jj-hero-link">اكتشف المركز <ArrowDown size={16} /></a>
              </div>
            </motion.div>
            <motion.div className="jj-hero-aside"
              initial={reduced ? false : { opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: reduced ? 0 : 0.9, delay: 0.65 }}>
              <span className="jj-hero-aside-mark">J.</span>
              <span>CARE · SCIENCE · CONFIDENCE</span>
              <strong>01 <i /> 10</strong>
            </motion.div>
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
          <Reveal><SectionHead number="01" eyebrow="THE SPECIALIST / الخبرة الطبية" title={<>الخبرة الطبية<br /><em>تمنحك الثقة.</em></>} /></Reveal>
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
          <Reveal><SectionHead number="02" eyebrow="ABOUT JOELLE / عن المركز" title={<>رعاية متخصصة،<br /><em>واهتمام بالتفاصيل.</em></>} description={siteContent.servicesIntro.description} /></Reveal>
          <Reveal className="jj-about-visual">
            <div className="jj-about-image"><img src={clinicImages[1]} alt="إحدى حالات تجميل الأسنان المنشورة من مركز جويل" loading="lazy" /></div>
            <div className="jj-about-caption"><span>JOELLE / BAGHDAD</span><strong>{siteContent.name}</strong></div>
            <div className="jj-about-seal">J<span>·</span></div>
          </Reveal>
          <Reveal className="jj-stats">
            {siteContent.stats.map((stat, index) => (
              <div className="jj-stat" key={stat.label}>
                <span>0{index + 1}</span><strong>{stat.value}</strong><p>{stat.label}</p>
              </div>
            ))}
            <div className="jj-stat">
              <span>04</span><strong>5000+</strong><p>{siteContent.cases.count}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="jj-services jj-section" id="services">
        <div className="jj-container">
          <Reveal><SectionHead number="03" eyebrow="OUR SERVICES / خدماتنا" title={<>كل ابتسامة لها<br /><em>حكاية مختلفة.</em></>} description={siteContent.servicesIntro.title} /></Reveal>
          <Reveal className="jj-services-layout">
            <div className="jj-service-menu">
              {services.map((item, index) => (
                <button key={item.title} className={activeService === index ? "jj-service-row is-active" : "jj-service-row"} onClick={() => setActiveService(index)} aria-pressed={activeService === index}>
                  <span>0{index + 1}</span><strong>{item.title}</strong><ArrowUpLeft size={18} />
                  {activeService === index && <motion.i className="jj-service-active-line" layoutId="jj-service-active-line" transition={{ type: "spring", stiffness: 320, damping: 32 }} />}
                </button>
              ))}
              <p className="jj-service-note">يتم تحديد العلاج المناسب بعد تقييم الحالة من قبل الطبيب المختص.</p>
            </div>
            <div className="jj-service-feature">
              <AnimatePresence mode="wait">
                <motion.div key={service.image} className="jj-service-image" initial={{ opacity: 0, scale: 1.045, clipPath: "inset(0 0 0 100%)" }} animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0 0 0)" }} exit={{ opacity: 0, scale: .985, clipPath: "inset(0 100% 0 0)" }} transition={{ duration: .72, ease: [0.22, 1, 0.36, 1] }}>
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
          </Reveal>
        </div>
      </section>

      <section className="jj-hotline">
        <div className="jj-hotline-image"><img src={clinicImages[2]} alt="ابتسامة من أعمال مركز جويل" loading="lazy" /></div>
        <div className="jj-hotline-shade" />
        <Reveal className="jj-container jj-hotline-content">
          <span className="jj-eyebrow"><i /> {siteContent.hotline.eyebrow}</span>
          <h2>{siteContent.hotline.title}</h2>
          <p>{siteContent.hotline.description}</p>
          <div className="jj-hotline-points">{siteContent.hotline.points.map((point) => <span key={point}><Check size={15} />{point}</span>)}</div>
          <div className="jj-hotline-bottom">
            <div><span>CALL / HOTLINE</span><strong>{siteContent.hotline.number}</strong></div>
            <a href={`tel:${siteContent.hotline.number}`}>اتصل الآن <ArrowUpLeft size={18} /></a>
          </div>
        </Reveal>
      </section>

      <section className="jj-technology jj-section" id="technology">
        <div className="jj-container jj-tech-grid">
          <Reveal className="jj-tech-image">
            <img src={clinicImages[3]} alt="صورة من محتوى مركز جويل" loading="lazy" />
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
          <Reveal><SectionHead number="05" eyebrow="THE JOELLE EXPERIENCE / تجربة المركز" title={<>تفاصيل تصنع<br /><em>تجربة مختلفة.</em></>} description="اكتشف تجربة مركز جويل من خلال الخدمات والصور المنشورة على الموقع الأصلي." /></Reveal>
          <Reveal className="jj-gallery-grid">
            <figure className="jj-gallery-large"><img src={clinicImages[0]} alt="ابتسامة من مراجعي مركز جويل" loading="lazy" /><figcaption><span>01 / JOELLE SMILES</span><strong>ابتسامات مراجعي جويل</strong></figcaption></figure>
            <figure><img src={clinicImages[1]} alt="نتيجة علاج منشورة من مركز جويل" loading="lazy" /><figcaption><span>02 / REAL RESULTS</span><strong>نتائج من أعمال المركز</strong></figcaption></figure>
            <figure><img src={clinicImages[2]} alt="صورة لحالة أسنان منشورة من مركز جويل" loading="lazy" /><figcaption><span>03 / CASE DETAIL</span><strong>تفاصيل الحالات</strong></figcaption></figure>
          </Reveal>
        </div>
      </section>

      <section ref={casesRef} className="jj-cases jj-cases-journey" id="cases">
        <div className="jj-cases-sticky">
          <div className="jj-cases-top jj-container">
            <div className="jj-cases-heading">
              <span className="jj-eyebrow"><i /> REAL RESULTS / نتائج حقيقية</span>
              <h2>النتيجة<br /><em>تتحدث.</em></h2>
              <p>{siteContent.cases.description}</p>
            </div>
            <div className="jj-cases-number" aria-live="polite">
              <strong>{String(activeCase + 1).padStart(2, "0")}</strong>
              <span>/ {String(cases.length).padStart(2, "0")}</span>
            </div>
          </div>

          <motion.div className="jj-case-track" style={{ x: caseTrackX }}>
            {cases.map((item, index) => (
              <article className="jj-case-panel" key={item.id}>
                <div className="jj-case-panel-index">
                  <span>JOELLE / CASE FILE</span>
                  <strong>0{index + 1}</strong>
                  <i />
                  <small>{item.category}</small>
                </div>
                <div className="jj-case-panel-main">
                  <div className="jj-case-visual">
                    <img src={item.before} alt={`قبل العلاج — الحالة ${index + 1}`} loading="lazy" />
                    <div className="jj-case-after" style={{ clipPath: `inset(0 0 0 ${comparison}%)` }}>
                      <img src={item.after} alt={`بعد العلاج — الحالة ${index + 1}`} loading="lazy" />
                    </div>
                    <div className="jj-case-divider" style={{ left: `${comparison}%` }}>
                      <span><ArrowLeft size={13} /><ArrowRight size={13} /></span>
                    </div>
                    <span className="jj-case-before-label">BEFORE</span>
                    <span className="jj-case-after-label">AFTER</span>
                    <input type="range" min="0" max="100" value={comparison} onChange={(event) => setComparison(Number(event.target.value))} aria-label={`قارن قبل وبعد للحالة ${index + 1}`} />
                  </div>
                  <div className="jj-case-panel-caption">
                    <span>0{index + 1} / {String(cases.length).padStart(2, "0")}</span>
                    <h3>حالة من أعمال مركز جويل</h3>
                    <p>اسحب المؤشر لمشاهدة الفرق بين النتيجتين</p>
                  </div>
                </div>
                <div className="jj-case-panel-watermark">JOELLE</div>
              </article>
            ))}
          </motion.div>

          <div className="jj-cases-foot jj-container">
            <span>SCROLL TO EXPLORE</span>
            <div className="jj-case-progress"><motion.i style={{ scaleX: smoothCaseProgress }} /></div>
            <span>DRAG TO COMPARE</span>
          </div>
        </div>
      </section>

      <section className="jj-stories jj-section" id="stories">
        <div className="jj-container">
          <Reveal><SectionHead number="07" eyebrow="PATIENT STORIES / تجارب المراجعين" title={<>قصص نجاح،<br /><em>وابتسامات جديدة.</em></>} description={siteContent.stories.description} /></Reveal>
          <Reveal className="jj-story-feature">
            <AnimatePresence mode="wait">
              <motion.div key={activeStory} className="jj-story-image" initial={{ opacity: 0, clipPath: "inset(0 0 0 100%)" }} animate={{ opacity: 1, clipPath: "inset(0 0 0 0)" }} exit={{ opacity: 0 }} transition={{ duration: .65, ease: [0.22, 1, 0.36, 1] }}>
                <img src={story.image} alt="من قصص وتجارب مراجعي مركز جويل" loading="lazy" />
                <span>JOELLE / PATIENT STORIES</span>
              </motion.div>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.div key={activeStory + "-copy"} className="jj-story-copy" initial={{ opacity: 0, y: 22, filter: "blur(7px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .5 }}>
                <span className="jj-story-index">0{activeStory + 1} / 0{testimonials.length}</span>
                <blockquote>“{story.quote}”</blockquote>
                <h3>{story.title}</h3>
              <div className="jj-story-controls">
                <button onClick={() => setActiveStory((activeStory + testimonials.length - 1) % testimonials.length)} aria-label="القصة السابقة"><ArrowRight /></button>
                <button onClick={() => setActiveStory((activeStory + 1) % testimonials.length)} aria-label="القصة التالية"><ArrowLeft /></button>
              </div>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </section>

      <section className="jj-journal jj-section" id="journal">
        <div className="jj-container">
          <Reveal><SectionHead number="08" eyebrow="THE JOURNAL / المعرفة الطبية" title={<>المعرفة الطبية<br /><em>جزء من الرعاية.</em></>} description={siteContent.blog.description} /></Reveal>
          <Reveal className="jj-journal-feature">
            <AnimatePresence mode="wait">
              <motion.div key={activeArticle + "-image"} className="jj-journal-image" initial={{ opacity: 0, clipPath: "inset(0 0 0 100%)" }} animate={{ opacity: 1, clipPath: "inset(0 0 0 0)" }} exit={{ opacity: 0 }} transition={{ duration: .6 }}>
                <img src={article.image} alt="" loading="lazy" />
                <span>JOELLE / HEALTH JOURNAL</span>
              </motion.div>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.div key={activeArticle + "-copy"} className="jj-journal-copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: .45 }}>
                <span>0{activeArticle + 1} / 0{articles.length}</span>
                <h3>{article.title}</h3><p>{article.excerpt}</p>
                <a href={article.href} target="_blank" rel="noreferrer">اقرأ المقال كاملاً <ArrowUpLeft size={17} /></a>
              <div className="jj-journal-controls">
                <button onClick={() => setActiveArticle((activeArticle + articles.length - 1) % articles.length)} aria-label="المقال السابق"><ArrowRight /></button>
                <button onClick={() => setActiveArticle((activeArticle + 1) % articles.length)} aria-label="المقال التالي"><ArrowLeft /></button>
              </div>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </section>

      <section className="jj-payment jj-section" id="payment">
        <Reveal className="jj-container jj-payment-grid">
          <div className="jj-payment-image"><img src={wp + "New-Project-30-1024x576.webp"} alt="Qi Card" loading="lazy" /></div>
          <div className="jj-payment-copy">
            <span className="jj-eyebrow">PAYMENT / خطط الدفع</span>
            <strong>0%</strong>
            <h2>{siteContent.payment.title}</h2>
            <p>{siteContent.payment.description}</p>
            <small>{siteContent.payment.note}</small>
          </Reveal>
        </div>
      </section>

      <section className="jj-contact jj-section" id="contact">
        <div className="jj-container">
          <Reveal><SectionHead number="09" eyebrow="YOUR NEXT STEP / تواصل معنا" title={<>ابتسامتك القادمة<br /><em>تبدأ من هنا.</em></>} description={siteContent.hotline.description} /></Reveal>
          <Reveal className="jj-contact-grid">
            <div><span>PHONE / CALL</span><strong>{siteContent.contact.phone}</strong><a href={`tel:${siteContent.contact.phone}`}>اتصل بنا <ArrowUpLeft size={15} /></a></div>
            <div><span>VISIT JOELLE</span><p><MapPin size={16} />{siteContent.contact.address}</p><a href={siteContent.contact.map} target="_blank" rel="noreferrer">افتح الموقع على الخريطة <ArrowUpRight size={15} /></a></div>
            <div><span>EMAIL</span><a href={`mailto:${siteContent.contact.email}`}>{siteContent.contact.email}</a><p>يسعدنا استقبال استفساراتكم</p></div>
          </Reveal>
          <Reveal className="jj-faq">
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
          </Reveal>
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
