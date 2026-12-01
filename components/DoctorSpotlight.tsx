"use client";

import { useRef, useState } from "react";
import {
  ArrowUpLeft,
  ScanLine,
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

const doctorThemes = [
  {
    id: "diagnosis",
    number: "01",
    label: "التشخيص والتخطيط",
    kicker: "CLINICAL THINKING",
    title: "كل قرار علاجي يبدأ بفهم الحالة",
    description:
      "تُبنى الرعاية الجيدة على تقييم الحالة وشرح الخيارات العلاجية بوضوح، حتى يكون المريض شريكاً واعياً في قراره."
  },
  {
    id: "balance",
    number: "02",
    label: "الصحة والجمال",
    kicker: "FUNCTION & AESTHETICS",
    title: "ابتسامة جميلة تحافظ على طبيعتها",
    description:
      "لا ينفصل الجانب التجميلي عن صحة الأسنان واللثة؛ فالتوازن بين الوظيفة والمظهر الطبيعي هو أساس الابتسامة المريحة."
  },
  {
    id: "awareness",
    number: "03",
    label: "التوعية والوقاية",
    kicker: "PATIENT EDUCATION",
    title: "المعرفة جزء من رحلة العلاج",
    description:
      "من العناية اليومية إلى فهم العادات التي تؤثر في المينا واللثة، تساعد المعلومة الطبية الواضحة على اتخاذ خطوات أفضل لصحة الفم."
  }
];

const focusAreas = [
  "طب الأسنان",
  "زراعة الأسنان",
  "تقويم الأسنان",
  "تجميل الأسنان"
];

export default function DoctorSpotlight({
  onBook
}: {
  onBook: () => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTheme, setActiveTheme] = useState(0);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [34, -34]);
  const insetY = useTransform(scrollYProgress, [0, 1], [-18, 24]);
  const theme = doctorThemes[activeTheme];

  return (
    <section
      className="section doctor-spotlight"
      id="experts"
      ref={sectionRef}
      aria-label="الطبيب المتخصص في مركز جويل"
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
              <img
                src="https://joellesc.iq/wp-content/uploads/2024/08/2432567_0_result.webp"
                alt="الدكتور زيد جمال الكناني في مركز جويل"
                loading="lazy"
              />
              <div className="doctor-portrait-shade" />
              <span className="doctor-portrait-caption">JOELLE SPECIALIZED CENTER · BAGHDAD</span>
              <span className="doctor-portrait-number">01</span>
            </motion.div>

            <motion.div
              className="doctor-portrait-inset"
              style={reduceMotion ? { y: 0 } : { y: insetY }}
            >
              <img
                src="https://joellesc.iq/wp-content/uploads/2024/08/290_result.webp"
                alt="الدكتور زيد جمال الكناني أثناء حديث توعوي في المركز"
                loading="lazy"
              />
            </motion.div>

            <div className="doctor-portrait-seal">
              <Stethoscope size={17} />
              <span>CARE WITH<br />KNOWLEDGE</span>
            </div>

            <div className="doctor-portrait-sideword" aria-hidden="true">JOELLE</div>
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
              حضور طبي يجمع بين الاهتمام بصحة الفم، والتوعية السنية، والنظر إلى العلاج بوصفه توازناً بين الوظيفة والجمال الطبيعي.
            </p>

            <div className="doctor-focus-areas" aria-label="مجالات التخصص">
              {focusAreas.map((area) => (
                <span key={area}>{area}</span>
              ))}
            </div>

            <div className="doctor-editorial">
              <div className="doctor-editorial-index">
                <span>EXPLORE THE APPROACH</span>
                <b>0{activeTheme + 1}<i> / 03</i></b>
              </div>

              <div className="doctor-theme-tabs" aria-label="محاور الرعاية">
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
          <span>SCIENCE · CARE · CONFIDENCE</span>
        </div>
      </div>
    </section>
  );
}
