"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform
} from "framer-motion";
import { ArrowDownLeft, ArrowUpLeft, ChevronDown, Sparkles } from "lucide-react";
import { services, siteContent } from "@/lib/content";
import NoqtaThread from "@/components/NoqtaThread";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function CinematicJourney({
  onBook
}: {
  onBook: () => void;
}) {
  const journeyRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start start", "end end"]
  });

  const openingOpacity = useTransform(scrollYProgress, [0, 0.05, 0.28, 0.37], [1, 1, 1, 0]);
  const openingY = useTransform(scrollYProgress, [0, 0.37], [0, -34]);
  const openingScale = useTransform(scrollYProgress, [0, 0.37], [1.02, 1.15]);

  const identityOpacity = useTransform(scrollYProgress, [0.27, 0.36, 0.60, 0.70], [0, 1, 1, 0]);
  const identityY = useTransform(scrollYProgress, [0.27, 0.36, 0.70], [38, 0, -28]);
  const identityImageScale = useTransform(scrollYProgress, [0.30, 0.68], [1.08, 1]);

  const achievementOpacity = useTransform(scrollYProgress, [0.60, 0.70, 1], [0, 1, 1]);
  const achievementY = useTransform(scrollYProgress, [0.60, 0.70], [32, 0]);
  const achievementImageScale = useTransform(scrollYProgress, [0.62, 1], [1.12, 1]);
  const identitySecondaryY = useTransform(scrollYProgress, [0.28, 0.68], [26, -18]);
  const achievementProgress = useTransform(scrollYProgress, [0.60, 1], ["0%", "100%"]);

  const satisfactionMotion = useTransform(scrollYProgress, [0.68, 0.88], [0, 100]);
  const guaranteeMotion = useTransform(scrollYProgress, [0.70, 0.91], [0, 100]);
  const casesMotion = useTransform(scrollYProgress, [0.68, 0.96], [0, 5000]);

  const [activeScene, setActiveScene] = useState(1);
  const [satisfaction, setSatisfaction] = useState(0);
  const [guarantee, setGuarantee] = useState(0);
  const [caseCount, setCaseCount] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setActiveScene(latest < 0.34 ? 1 : latest < 0.67 ? 2 : 3);
  });
  useMotionValueEvent(satisfactionMotion, "change", (latest) => {
    setSatisfaction(Math.round(latest));
  });
  useMotionValueEvent(guaranteeMotion, "change", (latest) => {
    setGuarantee(Math.round(latest));
  });
  useMotionValueEvent(casesMotion, "change", (latest) => {
    setCaseCount(Math.round(latest));
  });

  const firstStat = siteContent.stats[0];
  const finalStat = siteContent.stats[2];

  return (
    <section
      className={reduceMotion ? "cinematic-journey cinematic-reduced" : "cinematic-journey"}
      id="home"
      ref={journeyRef}
      aria-label="رحلة بصرية للتعريف بمركز جويل"
    >
      <div className="cinematic-stage">
        <motion.article
          className={activeScene === 1 ? "cinematic-scene scene-opening is-active" : "cinematic-scene scene-opening"}
          style={reduceMotion ? { opacity: 1, y: 0 } : { opacity: openingOpacity, y: openingY }}
          aria-hidden={activeScene !== 1 && !reduceMotion}
        >
          <motion.div
            className="cinematic-opening-image"
            style={reduceMotion ? { scale: 1 } : { scale: openingScale }}
          >
            <img
              src={services[1].image}
              alt="صورة ابتسامة من المواد المنشورة في موقع مركز جويل"
              fetchPriority="high"
            />
          </motion.div>
          <div className="cinematic-opening-shade" />
          <div className="cinematic-opening-grain" />
          {!reduceMotion && <NoqtaThread progress={scrollYProgress} />}
          <div className="cinematic-opening-content">
            <motion.span
              className="cinematic-overline"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.8, delay: 0.15, ease }}
            >
              <span />
              JOELLE SPECIALIZED DENTAL CENTER
            </motion.span>
            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 34, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: reduceMotion ? 0 : 1, delay: 0.28, ease }}
            >
              {siteContent.hero.title}
            </motion.h1>
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.85, delay: 0.48, ease }}
            >
              {siteContent.hero.description}
            </motion.p>
            <motion.div
              className="cinematic-opening-actions"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.8, delay: 0.65, ease }}
            >
              <button className="button button-primary" onClick={onBook}>
                احجز موعدك <ArrowUpLeft size={17} />
              </button>
              <span className="cinematic-scroll-cue">
                مرّر لاكتشاف JOELLE <ChevronDown size={17} />
              </span>
            </motion.div>
          </div>
          <div className="cinematic-scene-index">
            <strong>01</strong><span />06
          </div>
          <div className="cinematic-opening-caption">A STORY OF CARE & CONFIDENCE</div>
        </motion.article>

        <motion.article
          className={activeScene === 2 ? "cinematic-scene scene-identity is-active" : "cinematic-scene scene-identity"}
          style={reduceMotion ? { opacity: 1, y: 0 } : { opacity: identityOpacity, y: identityY }}
          aria-hidden={activeScene !== 2 && !reduceMotion}
        >
          <div className="cinematic-identity-copy">
            <span className="cinematic-eyebrow"><span /> الفصل الأول · من نحن</span>
            <span className="cinematic-identity-word">JOELLE</span>
            <h2>{siteContent.name}</h2>
            <p>{siteContent.servicesIntro.description}</p>
            <div className="cinematic-identity-foot">
              <span>رعاية متخصصة</span>
              <span className="cinematic-foot-dot" />
              <span>ابتسامة تستحق الأفضل</span>
            </div>
          </div>
          <div className="cinematic-identity-visual">
            <motion.div
              className="identity-image identity-image-main"
              style={reduceMotion ? { scale: 1 } : { scale: identityImageScale }}
            >
              <img
                src={services[0].image}
                alt="صورة لخدمة زراعة الأسنان من موقع جويل"
                loading="eager"
              />
            </motion.div>
            <motion.div
              className="identity-image identity-image-secondary"
              style={reduceMotion ? { y: 0 } : { y: identitySecondaryY }}
            >
              <img
                src={services[3].image}
                alt="صورة لخدمة تجميل الأسنان من موقع جويل"
                loading="eager"
              />
            </motion.div>
            <div className="identity-image-label">
              <Sparkles size={15} />
              <span>JOELLE · DENTAL CARE</span>
            </div>
          </div>
          {!reduceMotion && <NoqtaThread progress={scrollYProgress} />}
          <div className="cinematic-scene-index cinematic-index-dark">
            <strong>02</strong><span />06
          </div>
        </motion.article>

        <motion.article
          className={activeScene === 3 ? "cinematic-scene scene-achievements is-active" : "cinematic-scene scene-achievements"}
          style={reduceMotion ? { opacity: 1, y: 0 } : { opacity: achievementOpacity, y: achievementY }}
          aria-hidden={activeScene !== 3 && !reduceMotion}
        >
          <motion.div
            className="achievement-image-wash"
            style={reduceMotion ? { scale: 1 } : { scale: achievementImageScale }}
          >
            <img src={services[1].image} alt="" aria-hidden="true" />
          </motion.div>
          <div className="achievement-overlay" />
          {!reduceMotion && <NoqtaThread progress={scrollYProgress} />}
          <div className="achievement-content">
            <span className="cinematic-eyebrow cinematic-eyebrow-light"><span /> الفصل الثاني · إنجازاتنا</span>
            <h2>إنجازات تتحدث <em>عن نفسها</em></h2>
            <p className="achievement-intro">كل رقم يحمل حكاية من الرعاية والعمل والثقة.</p>
            <div className="achievement-metrics">
              <div className="achievement-metric">
                <strong>{reduceMotion ? 100 : satisfaction}<small>%</small></strong>
                <span>{firstStat.label}</span>
              </div>
              <div className="achievement-metric">
                <strong>{reduceMotion ? 5000 : caseCount.toLocaleString("en-US")}<small>+</small></strong>
                <span>عملية تحويل ابتسامة موثقة</span>
              </div>
              <div className="achievement-metric">
                <strong>{reduceMotion ? 100 : guarantee}<small>%</small></strong>
                <span>{finalStat.label}</span>
              </div>
            </div>
            <div className="achievement-footnote">
              الأرقام والضمانات وفق المحتوى المنشور حالياً في الموقع الأصلي، وتحتاج اعتماد إدارة المركز قبل النشر النهائي.
            </div>
            <a className="achievement-next" href="#services">
              اكتشف خدمات JOELLE <ArrowDownLeft size={18} />
            </a>
          </div>
          <div className="cinematic-scene-index">
            <strong>03</strong><span />06
          </div>
          <div className="achievement-scroll-progress">
            <motion.span style={reduceMotion ? { width: "100%" } : { width: achievementProgress }} />
          </div>
        </motion.article>
        <div className="cinematic-scroll-track" aria-hidden="true">
          <span className="scroll-track-label">SCROLL TO DISCOVER</span>
          <span className="scroll-track-line" />
          <span className="scroll-track-end">JOELLE</span>
        </div>
      </div>

    </section>
  );
}
