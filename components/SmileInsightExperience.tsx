"use client";

import { useState } from "react";
import {
  ArrowUpLeft,
  Check,
  Eye,
  ScanLine,
  Sparkles
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteContent } from "@/lib/content";

const focuses = [
  {
    label: "استقامة الأسنان",
    tag: "ALIGNMENT",
    description: "تستكشف هذه النقطة مفهوم قراءة استقامة الأسنان ومحاذاتها، كما ورد في وصف تجربة التقييم المنشور."
  },
  {
    label: "البياض واللون",
    tag: "SHADE & TONE",
    description: "تسلّط هذه النقطة الضوء على تقييم بياض الأسنان وتدرجات اللون ضمن عناصر تجربة الابتسامة."
  },
  {
    label: "لمعان المينا",
    tag: "ENAMEL APPEARANCE",
    description: "تُظهر هذه النقطة جانب المظهر البصري للمينا ولمعان الأسنان، وهو أحد العناصر المذكورة في وصف الخدمة."
  },
  {
    label: "توصيات العناية",
    tag: "CARE GUIDANCE",
    description: "توضح هذه النقطة كيف يمكن أن تُعرض إرشادات العناية بالأسنان بصورة مفهومة ومخصصة بعد مراجعة المختص."
  }
];

const markerPositions = [
  { left: "61%", top: "33%" },
  { left: "43%", top: "57%" },
  { left: "72%", top: "66%" },
  { left: "28%", top: "42%" }
];

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function SmileInsightExperience() {
  const [activeFocus, setActiveFocus] = useState(0);
  const reduceMotion = useReducedMotion();
  const focus = focuses[activeFocus];

  return (
    <section className="section section-ai ai-experience-section" id="ai">
      <div className="container ai-experience-shell">
        <div className="ai-experience-heading">
          <span className="eyebrow"><Sparkles size={15} /> {siteContent.ai.eyebrow}</span>
          <div className="ai-heading-row">
            <h2>{siteContent.ai.title}</h2>
            <span className="ai-heading-index">01 <i /> AI / JOELLE</span>
          </div>
          <p>{siteContent.ai.description}</p>
        </div>

        <div className="ai-experience-grid">
          <div className="ai-canvas" aria-label="معاينة تفاعلية لعناصر تقييم الابتسامة">
            <img
              className="ai-canvas-image"
              src="https://joellesc.iq/wp-content/uploads/2024/08/ChatGPT-Image-Aug-10-2026-07_59_35-PM-1024x690.webp"
              alt="صورة توضيحية لتقنية الأسنان من موقع جويل"
              loading="lazy"
            />
            <div className="ai-canvas-shade" />
            <div className="ai-canvas-grid" />
            {!reduceMotion && <motion.div className="ai-scan-beam" animate={{ y: ["-10%", "110%"] }} transition={{ duration: 5.5, repeat: Infinity, ease: "linear" }} />}
            <div className="ai-canvas-meta">
              <span><i /> JOELLE / AI EXPERIENCE</span>
              <span>INTERACTIVE PREVIEW · 04</span>
            </div>

            {focuses.map((item, index) => (
              <button
                key={item.tag}
                type="button"
                className={activeFocus === index ? "ai-focus-marker active" : "ai-focus-marker"}
                style={markerPositions[index]}
                onClick={() => setActiveFocus(index)}
                aria-label={item.label}
                aria-pressed={activeFocus === index}
              >
                <span className="ai-marker-core">{String(index + 1).padStart(2, "0")}</span>
                <span className="ai-marker-label">{item.label}</span>
              </button>
            ))}

            <div className="ai-canvas-bottom">
              <span>FOCUS / {focus.tag}</span>
              <span>VISUAL CONCEPT ONLY</span>
            </div>
          </div>

          <div className="ai-focus-panel">
            <div className="ai-focus-panel-top">
              <span>EXPLORE THE DETAILS</span>
              <span className="ai-focus-count">0{activeFocus + 1}<i>/04</i></span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                className="ai-focus-detail"
                key={focus.tag}
                initial={reduceMotion ? false : { opacity: 0, y: 18, filter: "blur(5px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -12, filter: "blur(4px)" }}
                transition={{ duration: reduceMotion ? 0 : 0.45, ease }}
              >
                <span className="ai-focus-icon"><ScanLine size={19} /></span>
                <span className="ai-focus-tag">{focus.tag}</span>
                <h3>{focus.label}</h3>
                <p>{focus.description}</p>
              </motion.div>
            </AnimatePresence>

            <div className="ai-focus-navigation" aria-label="اختيار عنصر التقييم">
              {focuses.map((item, index) => (
                <button
                  key={item.tag}
                  type="button"
                  className={activeFocus === index ? "active" : ""}
                  onClick={() => setActiveFocus(index)}
                  aria-pressed={activeFocus === index}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <b>{item.label}</b>
                  <ArrowUpLeft size={15} />
                </button>
              ))}
            </div>

            <div className="ai-original-points">
              {siteContent.ai.points.map((point) => (
                <span key={point}><Check size={14} /> {point}</span>
              ))}
            </div>

            <div className="ai-preview-disclaimer">
              <Eye size={15} />
              <p>هذه معاينة تفاعلية لطريقة عرض التجربة فقط؛ لا يتم رفع الصور أو تحليلها أو إصدار تشخيص طبي في هذه النسخة.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
