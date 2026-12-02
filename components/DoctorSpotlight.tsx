"use client";

import { useRef, useState } from "react";
import {
  ArrowUpLeft,
  ShieldCheck,
  Sparkles,
  Stethoscope
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform
} from "framer-motion";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const doctorPortraits = [
  {
    src: "https://joellesc.iq/wp-content/uploads/2024/08/290_result.webp",
    alt: "صورة منشورة للدكتور زيد جمال الكناني في المركز",
    label: "IN CLINIC"
  },
  {
    src: "https://joellesc.iq/wp-content/uploads/2024/08/2432567_0_result.webp",
    alt: "صورة منشورة للدكتور زيد جمال الكناني بملابس طبية",
    label: "AT WORK"
  },
  {
    src: "https://joellesc.iq/wp-content/uploads/2024/08/19_2024-638559030538666953-866_result.webp",
    alt: "صورة منشورة للدكتور زيد جمال الكناني في المركز",
    label: "PROFILE"
  }
];

const doctorThemes = [
  {
    id: "enamel",
    number: "01",
    label: "مينا الأسنان",
    kicker: "PUBLISHED ARTICLE / ENAMEL",
    title: "حماية مينا الأسنان",
    description:
      "تناولت إحدى مقالات المركز حديث الدكتور زيد جمال الكناني عن تأثير الإفراط في بعض الفواكه والعصائر الحمضية على مينا الأسنان."
  },
  {
    id: "oral-health",
    number: "02",
    label: "صحة الفم",
    kicker: "PUBLISHED ARTICLE / ORAL HEALTH",
    title: "التدخين وصحة الفم",
    description:
      "في مقال آخر منشور على الموقع، حذّر الدكتور من آثار التدخين على الأسنان واللثة وصحة الفم."
  },
  {
    id: "root-canal",
    number: "03",
    label: "علاج العصب",
    kicker: "PUBLISHED ARTICLE / ROOT CANAL",
    title: "حقيقة علاج عصب الأسنان",
    description:
      "يتناول أرشيف المركز أيضاً مقالاً عن حقيقة علاج عصب الأسنان بالكلور، ضمن موضوعات التوعية الطبية المنشورة."
  }
];

const articleTopics = [
  "مينا الأسنان",
  "التدخين وصحة الفم",
  "علاج عصب الأسنان"
];

export default function DoctorSpotlight({
  onBook
}: {
  onBook: () => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTheme, setActiveTheme] = useState(0);
  const [activePortrait, setActivePortrait] = useState(0);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [34, -34]);
  const insetY = useTransform(scrollYProgress, [0, 1], [-18, 24]);
  const theme = doctorThemes[activeTheme];
  const portrait = doctorPortraits[activePortrait];
  const insetPortrait = doctorPortraits[(activePortrait + 1) % doctorPortraits.length];

  return (
    <section
      className="section doctor-spotlight"
      id="experts"
      ref={sectionRef}
      aria-label="الطبيب زيد جمال الكناني"
    >
      <div className="doctor-spotlight-orbit" aria-hidden="true" />
      <div className="container doctor-spotlight-container">
        <div className="doctor-spotlight-topline">
          <span className="eyebrow"><Sparkles size={14} /> THE PEOPLE BEHIND YOUR SMILE</span>
          <span className="doctor-spotlight-edition">JOELLE / MEDICAL SPOTLIGHT <i /> 01</span>
        </div>

        <div className="doctor-spotlight-grid">
          <div className="doctor-portrait-composition">
            <motion.div
              className="doctor-portrait-main"
              style={reduceMotion ? { y: 0 } : { y: portraitY }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={portrait.src}
                  src={portrait.src}
                  alt={portrait.alt}
                  loading="lazy"
                  initial={reduceMotion ? false : { opacity: 0, scale: 1.025 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 1.015 }}
                  transition={{ duration: reduceMotion ? 0 : 0.45, ease }}
                />
              </AnimatePresence>
              <div className="doctor-portrait-shade" />
              <span className="doctor-portrait-caption">JOELLE SPECIALIZED CENTER · BAGHDAD</span>
              <span className="doctor-portrait-number">0{activePortrait + 1}</span>
            </motion.div>

            <motion.div
              className="doctor-portrait-inset"
              style={reduceMotion ? { y: 0 } : { y: insetY }}
            >
              <img
                src={insetPortrait.src}
                alt={insetPortrait.alt}
                loading="lazy"
              />
            </motion.div>

            <div className="doctor-portrait-seal">
              <Stethoscope size={17} />
              <span>CARE WITH<br />KNOWLEDGE</span>
            </div>

            <div className="doctor-portrait-sideword" aria-hidden="true">JOELLE</div>

            <div className="doctor-photo-selector" aria-label="صور الدكتور المنشورة على الموقع الأصلي">
              {doctorPortraits.map((item, index) => (
                <button
                  type="button"
                  key={item.src}
                  className={activePortrait === index ? "active" : ""}
                  onClick={() => setActivePortrait(index)}
                  aria-label={`عرض الصورة ${index + 1} للدكتور زيد جمال الكناني`}
                  aria-pressed={activePortrait === index}
                >
                  <img src={item.src} alt="" loading="lazy" />
                  <span>0{index + 1}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="doctor-spotlight-copy">
            <span className="doctor-copy-kicker"><span /> MEDICAL PROFILE / 01</span>
            <h2>الخبرة الطبية<br /><em>خلف ابتسامتك</em></h2>

            <div className="doctor-nameplate">
              <span className="doctor-name-en">DR. ZAID JAMAL AL-KANANI</span>
              <h3>د. زيد جمال الكناني</h3>
              <p>طبيب أسنان · مركز جويل التخصصي</p>
            </div>

            <p className="doctor-intro">
              صور أصلية منشورة على موقع المركز ضمن مواده ومقالاته الطبية. نستعرض هنا الطبيب الذي يرد اسمه في المقالات المنشورة، دون نسبة صور مراجعين أو أطباء آخرين إليه.
            </p>

            <div className="doctor-focus-areas" aria-label="موضوعات المقالات المنشورة">
              {articleTopics.map((area) => (
                <span key={area}>{area}</span>
              ))}
            </div>

            <div className="doctor-editorial">
              <div className="doctor-editorial-index">
                <span>EXPLORE PUBLISHED TOPICS</span>
                <b>0{activeTheme + 1}<i> / 03</i></b>
              </div>

              <div className="doctor-theme-tabs" aria-label="موضوعات المقالات الطبية">
                {doctorThemes.map((item, index) => (
                  <button
                    type="button"
                    key={item.id}
                    className={activeTheme === index ? "active" : ""}
                    onClick={() => setActiveTheme(index)}
                    aria-pressed={activeTheme === index}
                  >
                    <span>{item.number}</span>
                    <b>{item.label}</b>
                    <i />
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  className="doctor-theme-detail"
                  key={theme.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 14, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -9, filter: "blur(3px)" }}
                  transition={{ duration: reduceMotion ? 0 : 0.42, ease }}
                >
                  <span>{theme.kicker}</span>
                  <h4>{theme.title}</h4>
                  <p>{theme.description}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="doctor-spotlight-bottom">
              <button type="button" className="button button-dark" onClick={onBook}>
                احجز استشارتك <ArrowUpLeft size={17} />
              </button>
              <span><ShieldCheck size={15} /> رعاية تبدأ بالثقة والوضوح</span>
            </div>
          </div>
        </div>

        <div className="doctor-spotlight-footer">
          <span>JOELLE SPECIALIZED CENTER</span>
          <span>OFFICIAL WEBSITE PHOTOGRAPHY</span>
        </div>
      </div>
    </section>
  );
}
