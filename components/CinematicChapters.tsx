"use client";

import { useRef, useState } from "react";
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ChevronDown,
  Quote,
  Sparkles
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform
} from "framer-motion";
import { cases, services, siteContent, testimonials } from "@/lib/content";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function CinematicChapters({
  onBook
}: {
  onBook: () => void;
}) {
  const chaptersRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: chaptersRef,
    offset: ["start start", "end end"]
  });

  const servicesOpacity = useTransform(
    scrollYProgress,
    [0, 0.045, 0.275, 0.375],
    [1, 1, 1, 0]
  );
  const servicesY = useTransform(scrollYProgress, [0, 0.375], [0, -28]);
  const servicesImageScale = useTransform(scrollYProgress, [0, 0.36], [1.04, 1.16]);

  const casesOpacity = useTransform(
    scrollYProgress,
    [0.285, 0.385, 0.615, 0.72],
    [0, 1, 1, 0]
  );
  const casesY = useTransform(scrollYProgress, [0.285, 0.385, 0.72], [34, 0, -24]);
  const casesImageScale = useTransform(scrollYProgress, [0.32, 0.70], [1.08, 1]);

  const storiesOpacity = useTransform(
    scrollYProgress,
    [0.625, 0.735, 1],
    [0, 1, 1]
  );
  const storiesY = useTransform(scrollYProgress, [0.625, 0.735], [32, 0]);
  const storiesImageScale = useTransform(scrollYProgress, [0.68, 1], [1.1, 1]);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const [activeChapter, setActiveChapter] = useState(1);
  const [activeService, setActiveService] = useState(0);
  const [activeCase, setActiveCase] = useState(0);
  const [comparison, setComparison] = useState(50);
  const [activeStory, setActiveStory] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setActiveChapter(latest < 0.34 ? 1 : latest < 0.68 ? 2 : 3);

    if (latest < 0.30) {
      const nextService = Math.min(
        services.length - 1,
        Math.floor((latest / 0.30) * services.length)
      );
      setActiveService((current) => current === nextService ? current : nextService);
    }
  });

  const service = services[activeService];
  const selectedCase = cases[activeCase];
  const story = testimonials[activeStory];

  const selectCase = (index: number) => {
    setActiveCase(index);
    setComparison(50);
  };

  const previousStory = () => {
    setActiveStory((current) => (current + testimonials.length - 1) % testimonials.length);
  };

  const nextStory = () => {
    setActiveStory((current) => (current + 1) % testimonials.length);
  };

  return (
    <section
      className={reduceMotion ? "cinematic-chapters cinematic-chapters-reduced" : "cinematic-chapters"}
      id="services"
      ref={chaptersRef}
      aria-label="رحلة خدمات ونتائج وقصص مركز جويل"
    >
      <span className="chapter-cases-anchor" id="cases" aria-hidden="true" />
      <div className="chapters-stage">
        <motion.article
          className={activeChapter === 1 || reduceMotion ? "chapter-scene chapter-services is-active" : "chapter-scene chapter-services"}
          style={reduceMotion ? { opacity: 1, y: 0 } : { opacity: servicesOpacity, y: servicesY }}
          aria-hidden={activeChapter !== 1 && !reduceMotion}
        >
          <motion.div
            className="chapter-service-photo"
            style={reduceMotion ? { scale: 1 } : { scale: servicesImageScale }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={service.image}
                src={service.image}
                alt={service.title}
                initial={reduceMotion ? false : { opacity: 0, scale: 1.06, clipPath: "inset(0 0 0 12%)" }}
                animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0 0 0%)" }}
                exit={{ opacity: 0, scale: 1.025, clipPath: "inset(0 100% 0 0)" }}
                transition={{ duration: reduceMotion ? 0 : 0.78, ease }}
              />
            </AnimatePresence>
          </motion.div>
          <div className="chapter-service-shade" />
          <div className="chapter-service-content">
            <span className="chapter-kicker"><span /> الفصل الرابع · خدماتنا</span>
            <div className="chapter-service-number">0{activeService + 1}<i> / 0{services.length}</i></div>
            <h2>{service.title}</h2>
            <p>{service.description}</p>
            <div className="chapter-service-selector" aria-label="اختيار الخدمة">
              <div className="chapter-service-rail" aria-hidden="true">
                <span />
                <motion.span
                  className="chapter-service-rail-point"
                  animate={{ top: `${(activeService / Math.max(services.length - 1, 1)) * 100}%` }}
                  transition={{ duration: reduceMotion ? 0 : 0.55, ease }}
                />
              </div>
              <div className="chapter-service-list">
                {services.map((item, index) => (
                  <button
                    type="button"
                    key={item.title}
                    className={index === activeService ? "chapter-service-tab active" : "chapter-service-tab"}
                    onClick={() => setActiveService(index)}
                    aria-pressed={index === activeService}
                  >
                    <span className="chapter-service-index">0{index + 1}</span>
                    <b>{item.title}</b>
                    <ArrowUpLeft size={16} />
                  </button>
                ))}
              </div>
            </div>
            <button className="button button-primary chapter-book-button" onClick={onBook}>
              احجز استشارتك <ArrowUpLeft size={17} />
            </button>
          </div>
          <div className="chapter-side-label">SERVICES · JOELLE</div>
          <div className="chapter-number chapter-number-light"><strong>04</strong><span />06</div>
        </motion.article>

        <motion.article
          className={activeChapter === 2 || reduceMotion ? "chapter-scene chapter-cases is-active" : "chapter-scene chapter-cases"}
          style={reduceMotion ? { opacity: 1, y: 0 } : { opacity: casesOpacity, y: casesY }}
          aria-hidden={activeChapter !== 2 && !reduceMotion}
        >
          <div className="chapter-cases-layout">
            <div className="chapter-cases-copy">
              <span className="chapter-kicker chapter-kicker-dark"><span /> الفصل الرابع · النتائج</span>
              <span className="chapter-ghost-word">RESULTS</span>
              <h2>{siteContent.cases.title}</h2>
              <p>{siteContent.cases.description}</p>
              <div className="chapter-case-proof">
                <Sparkles size={16} />
                <span>{siteContent.cases.count}</span>
              </div>
              <div className="chapter-case-selector" aria-label="اختيار حالة للمقارنة">
                <div className="chapter-case-selector-track" aria-hidden="true">
                  <motion.span
                    animate={{ width: `${((activeCase + 1) / cases.length) * 100}%` }}
                    transition={{ duration: reduceMotion ? 0 : 0.45, ease }}
                  />
                </div>
                <div className="chapter-case-selector-items">
                  {cases.map((item, index) => (
                    <button
                      type="button"
                      key={item.id}
                      className={index === activeCase ? "chapter-case-dot active" : "chapter-case-dot"}
                      onClick={() => selectCase(index)}
                      aria-label={`عرض الحالة ${index + 1}`}
                      aria-pressed={index === activeCase}
                    >
                      <span>0{index + 1}</span>
                    </button>
                  ))}
                </div>
              </div>
              <button className="button button-dark chapter-case-book" onClick={onBook}>
                ناقش حالتك مع الطبيب <ArrowUpLeft size={17} />
              </button>
            </div>

            <motion.div
              className="chapter-comparison-wrap"
              style={reduceMotion ? { scale: 1 } : { scale: casesImageScale }}
            >
              <div className="chapter-comparison-frame">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    className="chapter-comparison-images"
                    key={selectedCase.id}
                    initial={reduceMotion ? false : { opacity: 0, clipPath: "inset(0 0 0 100%)", scale: 1.025 }}
                    animate={{ opacity: 1, clipPath: "inset(0 0 0 0%)", scale: 1 }}
                    exit={reduceMotion ? undefined : { opacity: 0, clipPath: "inset(0 100% 0 0)", scale: 1.015 }}
                    transition={{ duration: reduceMotion ? 0 : 0.62, ease }}
                  >
                    <img className="chapter-comparison-before" src={selectedCase.before} alt="قبل العلاج" />
                    <div
                      className="chapter-comparison-after"
                      style={{ clipPath: "inset(0 0 0 " + (100 - comparison) + "%)" }}
                    >
                      <img src={selectedCase.after} alt="بعد العلاج" />
                    </div>
                  </motion.div>
                </AnimatePresence>
                <div className="chapter-comparison-divider" style={{ left: comparison + "%" }}>
                  <span><ArrowLeft size={14} /><ArrowRight size={14} /></span>
                </div>
                <input
                  className="chapter-comparison-range"
                  type="range"
                  min="0"
                  max="100"
                  value={comparison}
                  onChange={(event) => setComparison(Number(event.target.value))}
                  aria-label="اسحب لمقارنة النتيجة قبل وبعد"
                  dir="ltr"
                />
                <span className="chapter-comparison-tag chapter-before-tag">قبل</span>
                <span className="chapter-comparison-tag chapter-after-tag">بعد</span>
                <span className="chapter-comparison-index">JOELLE · CASE 0{activeCase + 1}</span>
              </div>
              <div className="chapter-comparison-hint">
                <span /> اسحب المؤشر لمشاهدة الفرق
              </div>
            </motion.div>
          </div>
          <div className="chapter-number chapter-number-dark"><strong>05</strong><span />06</div>
        </motion.article>

        <motion.article
          className={activeChapter === 3 || reduceMotion ? "chapter-scene chapter-stories is-active" : "chapter-scene chapter-stories"}
          style={reduceMotion ? { opacity: 1, y: 0 } : { opacity: storiesOpacity, y: storiesY }}
          aria-hidden={activeChapter !== 3 && !reduceMotion}
        >
          <motion.div
            className="chapter-story-photo"
            style={reduceMotion ? { scale: 1 } : { scale: storiesImageScale }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={story.image}
                src={story.image}
                alt="صورة منشورة ضمن قصص مركز جويل"
                initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: reduceMotion ? 0 : 0.65, ease }}
              />
            </AnimatePresence>
          </motion.div>
          <div className="chapter-story-overlay" />
          <div className="chapter-story-content">
            <span className="chapter-kicker"><span /> الفصل الخامس · قصص النجاح</span>
            <span className="chapter-story-mark"><Quote size={48} /></span>
            <h2>{siteContent.stories.title}</h2>
            <AnimatePresence mode="wait">
              <motion.div
                className="chapter-story-quote"
                key={story.title}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: reduceMotion ? 0 : 0.45, ease }}
              >
                <h3>{story.title}</h3>
                <p>“{story.quote}”</p>
              </motion.div>
            </AnimatePresence>
            <div className="chapter-story-controls">
              <button type="button" onClick={previousStory} aria-label="القصة السابقة">
                <ArrowRight size={17} />
              </button>
              <div className="chapter-story-pagination">
                {testimonials.map((item, index) => (
                  <button
                    type="button"
                    key={item.title}
                    className={index === activeStory ? "active" : ""}
                    onClick={() => setActiveStory(index)}
                    aria-label={`القصة ${index + 1}`}
                    aria-pressed={index === activeStory}
                  />
                ))}
              </div>
              <button type="button" onClick={nextStory} aria-label="القصة التالية">
                <ArrowLeft size={17} />
              </button>
              <span className="chapter-story-count">0{activeStory + 1} / 0{testimonials.length}</span>
            </div>
            <button className="button button-primary chapter-story-book" onClick={onBook}>
              ابدأ قصة ابتسامتك <ArrowUpLeft size={17} />
            </button>
          </div>
          <div className="chapter-side-label">REAL STORIES · JOELLE</div>
          <div className="chapter-number chapter-number-light"><strong>06</strong><span />06</div>
        </motion.article>

        <div className="chapters-scroll-track" aria-hidden="true">
          <span>SCROLL TO DISCOVER</span>
          <i />
          <b>JOELLE</b>
        </div>
        <div className="chapters-progress">
          <motion.span style={reduceMotion ? { width: "100%" } : { width: progressWidth }} />
        </div>
      </div>
    </section>
  );
}
