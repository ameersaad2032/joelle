"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  Check
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue
} from "framer-motion";
import {
  articles,
  cases,
  faqs,
  services,
  siteContent,
  testimonials
} from "@/lib/content";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];
const sceneCount = 10;
const sceneNames = [
  "البداية",
  "من نحن",
  "إنجازاتنا",
  "خدماتنا",
  "النتائج",
  "قصص المراجعين",
  "الخبرة الطبية",
  "التقنية",
  "المعرفة",
  "تواصل معنا"
];
const sceneIds = [
  "home",
  "identity",
  "achievements",
  "services",
  "cases",
  "stories",
  "experts",
  "ai",
  "journal",
  "contact"
];
const doctorPortraits = [
  "https://joellesc.iq/wp-content/uploads/2024/08/290_result.webp",
  "https://joellesc.iq/wp-content/uploads/2024/08/2432567_0_result.webp",
  "https://joellesc.iq/wp-content/uploads/2024/08/19_2024-638559030538666953-866_result.webp"
];
const aiImage =
  "https://joellesc.iq/wp-content/uploads/2024/08/ChatGPT-Image-Aug-10-2026-07_59_35-PM-1024x690.webp";

function FilmScene({
  progress,
  index,
  active,
  image,
  children,
  className = ""
}: {
  progress: MotionValue<number>;
  index: number;
  active: boolean;
  image: string;
  children: ReactNode;
  className?: string;
}) {
  const segment = 1 / sceneCount;
  const start = index * segment;
  // Framer Motion can promote scroll-linked transforms to the Web Animations
  // API. Its keyframe offsets must stay inside the normalized 0..1 interval.
  const end = Math.min(1, (index + 1) * segment);
  const fadeInStart = Math.max(0, start - segment * 0.16);
  const fadeInEnd = Math.min(1, start + segment * 0.13);
  const fadeOutStart = Math.max(fadeInEnd, end - segment * 0.13);
  const opacity = useTransform(
    progress,
    index === sceneCount - 1
      ? [fadeInStart, fadeInEnd, 1]
      : [fadeInStart, fadeInEnd, fadeOutStart, end],
    index === sceneCount - 1 ? [0, 1, 1] : [0, 1, 1, 0]
  );
  const imageScale = useTransform(progress, [fadeInStart, end], [1.14, 1]);
  const contentY = useTransform(progress, [fadeInStart, end], [34, -22]);

  return (
    <motion.article
      className={`film-scene ${className}`}
      style={{ opacity, pointerEvents: active ? "auto" : "none" }}
      aria-hidden={!active}
    >
      <motion.div className="film-scene-image" style={{ scale: imageScale }}>
        <AnimatePresence mode="sync" initial={false}>
          <motion.img
            key={image}
            src={image}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0, scale: 1.035 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.025 }}
            transition={{ duration: 0.7, ease }}
          />
        </AnimatePresence>
      </motion.div>
      <div className="film-scene-overlay" />
      <motion.div className="film-scene-content" style={{ y: contentY }}>
        {children}
      </motion.div>
      <div className="film-scene-corner">
        <span>JOELLE / {String(index + 1).padStart(2, "0")}</span>
        <i />
        <span>{String(sceneCount).padStart(2, "0")}</span>
      </div>
    </motion.article>
  );
}

export default function NoqtaFilmExperience({
  onBook
}: {
  onBook: () => void;
}) {
  const filmRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: filmRef,
    offset: ["start start", "end end"]
  });
  const [activeScene, setActiveScene] = useState(0);
  const [activeService, setActiveService] = useState(0);
  const [activeCase, setActiveCase] = useState(0);
  const [comparison, setComparison] = useState(52);
  const [activeStory, setActiveStory] = useState(0);
  const [activePortrait, setActivePortrait] = useState(0);
  const [activeArticle, setActiveArticle] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = Math.min(sceneCount - 1, Math.floor(latest * sceneCount));
    setActiveScene((current) => current === next ? current : next);
  });

  const goToScene = (index: number) => {
    document.getElementById(`film-anchor-${index}`)?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start"
    });
  };

  const selectedService = services[activeService];
  const selectedCase = cases[activeCase];
  const selectedStory = testimonials[activeStory];
  const selectedArticle = articles[activeArticle];

  return (
    <section
      className={reduceMotion ? "noqta-film noqta-film-reduced" : "noqta-film"}
      ref={filmRef}
      id="home"
      aria-label="رحلة جويل السينمائية"
      style={{ height: `${(sceneCount + 1) * 100}svh` }}
    >
      <div className="film-anchor-list" aria-hidden="true">
        {sceneIds.map((id, index) => (
          <span
            key={id}
            id={`film-anchor-${index}`}
            data-scene-id={id}
            aria-label={id}
            style={{ top: `${index * 100}svh` }}
          />
        ))}
      </div>

      <div className="film-stage">
        <FilmScene
          progress={scrollYProgress}
          index={0}
          active={activeScene === 0}
          image={services[1].image}
          className="film-opening"
        >
          <div className="film-opening-copy">
            <span className="film-overline"><i /> JOELLE SPECIALIZED DENTAL CENTER</span>
            <h1>{siteContent.hero.title}</h1>
            <p>{siteContent.hero.description}</p>
            <div className="film-opening-actions">
              <button className="film-cta" onClick={onBook}>
                احجز موعدك <ArrowUpLeft size={18} />
              </button>
              <span><ArrowDown size={17} /> مرّر لتبدأ الرحلة</span>
            </div>
          </div>
          <div className="film-opening-watermark" aria-hidden="true">J.</div>
          <div className="film-opening-note">A DIFFERENT KIND OF DENTAL EXPERIENCE</div>
        </FilmScene>

        <FilmScene
          progress={scrollYProgress}
          index={1}
          active={activeScene === 1}
          image={services[0].image}
          className="film-identity"
        >
          <div className="film-identity-word" aria-hidden="true">JOELLE</div>
          <div className="film-identity-copy">
            <span className="film-overline"><i /> CHAPTER 01 / THE IDENTITY</span>
            <h2>{siteContent.name}</h2>
            <p>{siteContent.servicesIntro.description}</p>
            <span className="film-side-note">CARE · SCIENCE · CONFIDENCE</span>
          </div>
        </FilmScene>

        <FilmScene
          progress={scrollYProgress}
          index={2}
          active={activeScene === 2}
          image={services[3].image}
          className="film-achievements"
        >
          <div className="film-achievement-heading">
            <span className="film-overline"><i /> CHAPTER 02 / THE IMPACT</span>
            <h2>إنجازات تتحدث<br /><em>عن نفسها</em></h2>
            <p>كل رقم يحمل حكاية من الرعاية والعمل والثقة.</p>
          </div>
          <div className="film-stat-stream">
            {siteContent.stats.map((stat, index) => (
              <div className="film-stat" key={stat.label}>
                <span>0{index + 1}</span>
                <strong>{stat.value}</strong>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="film-achievement-foot">{siteContent.cases.count}</div>
        </FilmScene>

        <FilmScene
          progress={scrollYProgress}
          index={3}
          active={activeScene === 3}
          image={selectedService.image}
          className="film-services"
        >
          <div className="film-service-heading">
            <span className="film-overline"><i /> CHAPTER 03 / THE CRAFT</span>
            <span className="film-giant-index">0{activeService + 1}</span>
            <h2>{selectedService.title}</h2>
            <p>{selectedService.description}</p>
            <button className="film-cta" onClick={onBook}>
              احجز استشارتك <ArrowUpLeft size={18} />
            </button>
          </div>
          <div className="film-service-sequence" aria-label="استكشف الخدمات">
            {services.map((service, index) => (
              <button
                type="button"
                key={service.title}
                className={activeService === index ? "active" : ""}
                onClick={() => setActiveService(index)}
                aria-pressed={activeService === index}
              >
                <span>0{index + 1}</span>
                <b>{service.title}</b>
                <i />
              </button>
            ))}
          </div>
        </FilmScene>

        <FilmScene
          progress={scrollYProgress}
          index={4}
          active={activeScene === 4}
          image={selectedCase.after}
          className="film-cases"
        >
          <div className="film-case-intro">
            <span className="film-overline"><i /> CHAPTER 04 / REAL TRANSFORMATIONS</span>
            <h2>{siteContent.cases.title}</h2>
            <p>{siteContent.cases.description}</p>
            <span className="film-case-count">{siteContent.cases.count}</span>
            <div className="film-case-pager">
              {cases.map((item, index) => (
                <button
                  type="button"
                  key={item.id}
                  className={activeCase === index ? "active" : ""}
                  onClick={() => {
                    setActiveCase(index);
                    setComparison(52);
                  }}
                  aria-label={`الحالة ${index + 1}`}
                  aria-pressed={activeCase === index}
                >
                  {String(index + 1).padStart(2, "0")}
                </button>
              ))}
            </div>
          </div>
          <div className="film-before-after">
            <img src={selectedCase.before} alt="قبل العلاج" loading="lazy" />
            <div
              className="film-after-layer"
              style={{ clipPath: `inset(0 ${100 - comparison}% 0 0)` }}
            >
              <img src={selectedCase.after} alt="بعد العلاج" loading="lazy" />
            </div>
            <div className="film-comparison-line" style={{ left: `${comparison}%` }}>
              <span><ArrowLeft size={13} /><ArrowRight size={13} /></span>
            </div>
            <span className="film-before-label">BEFORE</span>
            <span className="film-after-label">AFTER</span>
            <input
              aria-label="قارن بين الصورة قبل وبعد"
              type="range"
              min="0"
              max="100"
              value={comparison}
              onChange={(event) => setComparison(Number(event.target.value))}
            />
          </div>
        </FilmScene>

        <FilmScene
          progress={scrollYProgress}
          index={5}
          active={activeScene === 5}
          image={selectedStory.image}
          className="film-stories"
        >
          <div className="film-story-content">
            <span className="film-overline"><i /> CHAPTER 05 / REAL VOICES</span>
            <span className="film-story-index">0{activeStory + 1}<i> / 0{testimonials.length}</i></span>
            <h2>{siteContent.stories.title}</h2>
            <blockquote>“{selectedStory.quote}”</blockquote>
            <p>{selectedStory.title}</p>
            <div className="film-story-controls">
              <button
                type="button"
                onClick={() => setActiveStory((activeStory + testimonials.length - 1) % testimonials.length)}
                aria-label="القصة السابقة"
              >
                <ArrowRight />
              </button>
              <button
                type="button"
                onClick={() => setActiveStory((activeStory + 1) % testimonials.length)}
                aria-label="القصة التالية"
              >
                <ArrowLeft />
              </button>
              <span>{siteContent.stories.description}</span>
            </div>
          </div>
        </FilmScene>

        <FilmScene
          progress={scrollYProgress}
          index={6}
          active={activeScene === 6}
          image={doctorPortraits[activePortrait]}
          className="film-doctor"
        >
          <div className="film-doctor-copy">
            <span className="film-overline"><i /> CHAPTER 06 / THE EXPERTISE</span>
            <span className="film-doctor-ghost">DR. ZAID</span>
            <h2>د. زيد جمال الكناني</h2>
            <p>أخصائي طب أسنان · مركز جويل التخصصي</p>
            <p className="film-doctor-note">صور منشورة ضمن المقالات والمواد الطبية على الموقع الأصلي للمركز.</p>
            <div className="film-doctor-thumbs">
              {doctorPortraits.map((portrait, index) => (
                <button
                  type="button"
                  key={portrait}
                  className={activePortrait === index ? "active" : ""}
                  onClick={() => setActivePortrait(index)}
                  aria-label={`الصورة ${index + 1} للدكتور زيد جمال الكناني`}
                  aria-pressed={activePortrait === index}
                >
                  <img src={portrait} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        </FilmScene>

        <FilmScene
          progress={scrollYProgress}
          index={7}
          active={activeScene === 7}
          image={aiImage}
          className="film-ai"
        >
          <div className="film-ai-copy">
            <span className="film-overline"><i /> CHAPTER 07 / INTELLIGENCE</span>
            <h2>{siteContent.ai.title}</h2>
            <p>{siteContent.ai.description}</p>
            <div className="film-ai-points">
              {siteContent.ai.points.map((point) => (
                <span key={point}><Check size={15} /> {point}</span>
              ))}
            </div>
            <span className="film-ai-disclaimer">معاينة تصميمية للتجربة؛ لا يتم إجراء تشخيص طبي فعلي في هذه النسخة.</span>
          </div>
          <div className="film-ai-orbit" aria-hidden="true"><span /><i /><b /></div>
        </FilmScene>

        <FilmScene
          progress={scrollYProgress}
          index={8}
          active={activeScene === 8}
          image={selectedArticle.image}
          className="film-journal"
        >
          <div className="film-journal-copy">
            <span className="film-overline"><i /> CHAPTER 08 / THE KNOWLEDGE</span>
            <span className="film-journal-number">0{activeArticle + 1}<i> / 0{articles.length}</i></span>
            <h2>{selectedArticle.title}</h2>
            <p>{selectedArticle.excerpt}</p>
            <a href={selectedArticle.href} target="_blank" rel="noreferrer" className="film-article-link">
              اقرأ المقال كاملاً <ArrowUpLeft size={18} />
            </a>
            <div className="film-article-nav">
              <button
                type="button"
                onClick={() => setActiveArticle((activeArticle + articles.length - 1) % articles.length)}
                aria-label="المقال السابق"
              ><ArrowRight /></button>
              <button
                type="button"
                onClick={() => setActiveArticle((activeArticle + 1) % articles.length)}
                aria-label="المقال التالي"
              ><ArrowLeft /></button>
              <span>MEDICAL JOURNAL / JOELLE</span>
            </div>
          </div>
        </FilmScene>

        <FilmScene
          progress={scrollYProgress}
          index={9}
          active={activeScene === 9}
          image={services[3].image}
          className="film-contact"
        >
          <div className="film-contact-top">
            <span className="film-overline"><i /> THE NEXT CHAPTER STARTS WITH YOU</span>
            <h2>ابتسامتك القادمة<br /><em>تبدأ من هنا</em></h2>
            <button className="film-cta" onClick={onBook}>
              احجز موعدك <ArrowUpLeft size={18} />
            </button>
          </div>
          <div className="film-contact-grid">
            <div className="film-contact-hotline">
              <span>{siteContent.hotline.eyebrow}</span>
              <strong>{siteContent.contact.phone}</strong>
              <a href={`tel:${siteContent.contact.phone}`}>اتصل بنا <ArrowUpLeft size={16} /></a>
              <p>{siteContent.hotline.description}</p>
            </div>
            <div className="film-contact-details">
              <span>JOELLE / BAGHDAD</span>
              <p>{siteContent.contact.address}</p>
              <a href={`mailto:${siteContent.contact.email}`}>{siteContent.contact.email}</a>
              <a href={siteContent.contact.map} target="_blank" rel="noreferrer">افتح الموقع على الخريطة <ArrowUpLeft size={15} /></a>
            </div>
            <div className="film-contact-payment">
              <span>{siteContent.payment.eyebrow}</span>
              <strong>0%</strong>
              <p>{siteContent.payment.title}</p>
              <small>{siteContent.payment.note}</small>
            </div>
          </div>
          <div className="film-faq-strip">
            {faqs.map((faq, index) => (
              <div className={openFaq === index ? "film-faq-item active" : "film-faq-item"} key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  aria-expanded={openFaq === index}
                >
                  <span>0{index + 1}</span>
                  <b>{faq.question}</b>
                  <i>{openFaq === index ? "−" : "+"}</i>
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === index && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease }}
                    >
                      {faq.answer}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
          <div className="film-end-mark">JOELLE<span>.</span></div>
        </FilmScene>
      </div>

      <div className="film-interface">
        <div className="film-progress-track">
          <motion.span style={{ scaleY: scrollYProgress }} />
        </div>
        <div className="film-chapter-list">
          {sceneNames.map((name, index) => (
            <button
              type="button"
              key={name}
              className={activeScene === index ? "active" : ""}
              onClick={() => goToScene(index)}
              aria-label={`الانتقال إلى ${name}`}
              aria-current={activeScene === index ? "step" : undefined}
            >
              <i />
              <span>{name}</span>
            </button>
          ))}
        </div>
        <div className="film-current-chapter">
          <span>0{activeScene + 1}</span>
          <i />
          <span>{String(sceneCount).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  );
}
