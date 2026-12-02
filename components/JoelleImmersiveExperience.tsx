"use client";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpLeft, Check, MapPin, Menu, Phone, ScanFace, ShieldCheck, Sparkles, Stethoscope, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

const media = "https://joellesc.iq/wp-content/uploads/2024/08/";
const contact = { phone: "07864489988", phoneDisplay: "0786 448 9988", email: "dr-zain.jamal@joellesc.iq", address: "بغداد · المنصور · مقابل مول المنصور · مجاور فرع جبار أبو الشربت", map: "https://maps.app.goo.gl/YuN22yhGQP3rZBz88" };
const navigation = [
  { label: "عن جويل", href: "#about" }, { label: "دليل البداية", href: "#pathfinder" }, { label: "الخدمات", href: "#services" },
  { label: "الخبرة الطبية", href: "#specialist" }, { label: "التقنيات", href: "#digital" },
  { label: "النتائج", href: "#cases" }, { label: "المعرفة", href: "#journal" }
];
const journey = [
  { number: "01", title: "نستمع", en: "LISTEN", copy: "نفهم ما يقلقك، وما تتطلع إليه من صحة وجمال." },
  { number: "02", title: "نقيّم", en: "UNDERSTAND", copy: "نبدأ من حالة الأسنان واللثة والاحتياج الفعلي." },
  { number: "03", title: "نخطّط", en: "PLAN", copy: "تتضح الخيارات المناسبة قبل اتخاذ قرار العلاج." },
  { number: "04", title: "نعتني", en: "CARE", copy: "تبدأ رحلة العلاج بمتابعة الطبيب المختص." }
];
const services = [
  { slug: "implants", number: "01", title: "زراعة الأسنان", en: "DENTAL IMPLANTS", description: "تعويض الأسنان المفقودة بخطة تراعي صحة الفم وعظم الفك واحتياجات كل حالة.", image: media + "qq2.webp", note: "تبدأ الخطة بتقييم الحالة" },
  { slug: "smile-design", number: "02", title: "ابتسامة هوليود", en: "SMILE AESTHETICS", description: "تحسين مظهر الابتسامة مع مراعاة التناسق الطبيعي وشكل الأسنان والوجه.", image: media + "gg2.webp", note: "الجمال يبدأ من التوازن" },
  { slug: "orthodontics", number: "03", title: "تقويم الأسنان", en: "ORTHODONTICS", description: "تنظيم اصطفاف الأسنان وتحسين الإطباق بما يناسب الاحتياج الطبي لكل مراجع.", image: media + "sss2.webp", note: "كل حالة لها مسارها" },
  { slug: "cosmetic-dentistry", number: "04", title: "تجميل الأسنان", en: "COSMETIC DENTISTRY", description: "عناية تجميلية تهتم بالتفاصيل الصغيرة التي تصنع فرقاً في مظهر الابتسامة.", image: media + "ee2.webp", note: "تفاصيل تصنع الفرق" }
];
const patientNeeds = [
  { number: "01", title: "أفتقد سناً أو أكثر", en: "MISSING TOOTH", headline: "ابدأ من فهم خيارات التعويض.", description: "تعرّف على زراعة الأسنان، ثم ناقش مع الطبيب ملاءمتها لحالتك بعد تقييم اللثة والعظم وصحة الفم.", service: 0 },
  { number: "02", title: "أرغب بترتيب أسناني", en: "ALIGN MY TEETH", headline: "التناسق يبدأ بخطة واضحة.", description: "اكتشف خدمة تقويم الأسنان، واسأل الطبيب عن الخيارات المتاحة والمدة المتوقعة بعد الفحص.", service: 2 },
  { number: "03", title: "أريد تحسين ابتسامتي", en: "SMILE AESTHETICS", headline: "الجمال قرار يبدأ بالتوازن.", description: "تعرّف على خيارات تحسين مظهر الابتسامة، مع مراعاة شكل الأسنان واللثة والنتيجة الطبيعية المناسبة لك.", service: 1 },
  { number: "04", title: "أهتم بتفاصيل أسناني", en: "DENTAL DETAILS", headline: "التفاصيل الصغيرة تستحق عناية.", description: "استكشف خدمات تجميل الأسنان، وناقش احتياجك مع الطبيب قبل اختيار أي إجراء.", service: 3 }
];
const chapterNavigation = [
  { id: "home", label: "البداية" }, { id: "journey", label: "الرحلة" }, { id: "pathfinder", label: "دليل البداية" },
  { id: "about", label: "عن المركز" }, { id: "services", label: "الخدمات" }, { id: "specialist", label: "الخبرة" },
  { id: "digital", label: "التقنية" }, { id: "cases", label: "النتائج" }, { id: "journal", label: "المعرفة" },
  { id: "faq", label: "الأسئلة" }, { id: "contact", label: "التواصل" }
];
const cases = [
  { number: "01", before: media + "sss1.webp", after: media + "sss2.webp", title: "تناسق الابتسامة" },
  { number: "02", before: media + "gg1.webp", after: media + "gg2.webp", title: "تفاصيل الابتسامة" },
  { number: "03", before: media + "aaaa1.webp", after: media + "aaaa2.webp", title: "إعادة بناء المظهر" },
  { number: "04", before: media + "qq1.webp", after: media + "qq2.webp", title: "نتيجة علاج منشورة" },
  { number: "05", before: media + "221.webp", after: media + "ee2.webp", title: "ابتسامة أكثر انسجاماً" },
  { number: "06", before: media + "dd1.webp", after: media + "dd2.webp", title: "حالة من أعمال المركز" }
];
const articles = [
  { category: "ENAMEL & DIET", date: "21 AUG 2024", title: "الفواكه الحمضية وتآكل مينا الأسنان", excerpt: "مادة منشورة تتناول نصيحة د. زيد جمال الكناني بشأن الإفراط في الفواكه والعصائر الحمضية وتأثيرها في المينا.", href: "https://joellesc.iq/%D8%B2%D9%8A%D8%AF-%D8%AC%D9%85%D8%A7%D9%84-%D9%8A%D9%86%D8%B5%D8%AD-%D8%A8%D8%B9%D8%AF%D9%85-%D8%A7%D9%84%D8%A5%D9%81%D8%B1%D8%A7%D8%B7-%D9%81%D9%8A-%D8%AA%D9%86%D8%A7%D9%88%D9%84-%D9%81%D9%88%D8%A7/" },
  { category: "ORAL HEALTH", date: "21 AUG 2024", title: "التدخين ومخاطر صحة الفم", excerpt: "تتناول المادة تصريحات د. زيد جمال الكناني حول آثار التدخين على الأسنان واللثة ومخاطر سرطان الفم.", href: "https://joellesc.iq/%D8%A7%D9%84%D8%AA%D8%AF%D8%AE%D9%8A%D9%86-%D9%8A%D8%B9%D8%AF-%D8%A3%D9%87%D9%85-%D8%A3%D8%B3%D8%A8%D8%A7%D8%A8-%D8%A7%D9%84%D8%A5%D8%B5%D8%A7%D8%A8%D8%A9-%D8%A8%D8%B3%D8%B1%D8%B7%D8%A7%D9%86-%D8%A7/" },
  { category: "DENTAL MYTHS", date: "21 AUG 2024", title: "الفرق بين الكلور المنزلي ومواد علاج العصب", excerpt: "توضيح منشور يفرّق بين مواد الاستخدام المنزلي والمواد الطبية المستخدمة ضمن علاج العصب.", href: "https://joellesc.iq/%D8%AD%D9%82%D9%8A%D9%82%D8%A9-%D8%B9%D9%84%D8%A7%D8%AC-%D8%B9%D8%B5%D8%A8-%D8%A7%D9%84%D8%A3%D8%B3%D9%86%D8%A7%D9%86-%D8%A8%D8%A7%D9%84%D9%83%D9%84%D9%88%D8%B1/" }
];
const faqs = [
  { question: "كيف أختار العلاج المناسب لحالتي؟", answer: "يبدأ الاختيار بتقييم الطبيب لحالة الأسنان واللثة واحتياجاتك. بعد ذلك تُشرح الخيارات المناسبة لك قبل اتخاذ قرار العلاج." },
  { question: "هل يمكنني حجز موعد مسبق؟", answer: "نعم. يمكنك الاتصال بالمركز على الرقم 07864489988 للاستفسار وتنسيق موعد الزيارة." },
  { question: "هل تقييم الابتسامة بالذكاء الاصطناعي يُعد تشخيصاً طبياً؟", answer: "لا. الأداة تقدم مراجعة بصرية أولية وفق الصور المرسلة، ولا تغني عن الفحص السريري أو تشخيص الطبيب المختص." },
  { question: "أين يقع مركز جويل؟", answer: "يقع المركز في بغداد، المنصور، مقابل مول المنصور، مجاور فرع جبار أبو الشربت." }
];

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 28, filter: "blur(7px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: reduced ? 0 : 0.85, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
function SectionHeading({ number, eyebrow, title, description, light = false }: { number: string; eyebrow: string; title: ReactNode; description?: string; light?: boolean }) {
  return <div className={"jx-section-heading" + (light ? " is-light" : "")}><div className="jx-section-number"><span>{number}</span><i /></div><div className="jx-section-heading-main"><span className="jx-eyebrow"><b />{eyebrow}</span><h2>{title}</h2></div>{description && <p className="jx-section-description">{description}</p>}</div>;
}
function AppointmentDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", closeOnEscape);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", closeOnEscape); };
  }, [open, onClose]);
  const submitRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const phone = String(form.get("phone") || "");
    const treatment = String(form.get("treatment") || "استشارة عامة");
    const message = encodeURIComponent("مرحباً مركز جويل، أرغب بتنسيق موعد استشارة.\n\nالاسم: " + name + "\nرقم الهاتف: " + phone + "\nالخدمة التي تهمني: " + treatment + "\n\nيرجى التواصل معي لتحديد الموعد المناسب.");
    window.location.href = "https://wa.me/9647864489988?text=" + message;
  };
  return <AnimatePresence>{open && <motion.div className="jx-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <motion.div className="jx-modal" role="dialog" aria-modal="true" aria-labelledby="jx-modal-title" initial={reduced ? false : { opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.985 }} transition={{ duration: reduced ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}>
      <button className="jx-modal-close" onClick={onClose} aria-label="إغلاق نافذة الحجز"><X size={20} /></button>
      <span className="jx-eyebrow"><b /> JOELLE / APPOINTMENT</span><h2 id="jx-modal-title">لنبدأ من استشارتك.</h2>
      <p>أدخل بياناتك، وسنجهّز رسالة واتساب إلى المركز لتراجعها وتؤكد إرسالها بنفسك.</p>
      <form onSubmit={submitRequest}>
        <label>الاسم الكامل<input name="name" type="text" autoComplete="name" placeholder="اكتب اسمك" required /></label>
        <label>رقم الهاتف<input name="phone" type="tel" autoComplete="tel" placeholder="07XXXXXXXXX" required /></label>
        <label>الخدمة التي تهمك<select name="treatment" defaultValue="استشارة عامة"><option>استشارة عامة</option><option>زراعة الأسنان</option><option>ابتسامة هوليود</option><option>تقويم الأسنان</option><option>تجميل الأسنان</option></select></label>
        <button className="jx-button jx-button-dark jx-button-wide" type="submit">المتابعة إلى واتساب <ArrowUpLeft size={18} /></button>
      </form>
      <a className="jx-modal-phone" href="tel:+9647864489988"><Phone size={16} /> أو اتصل مباشرة: {contact.phoneDisplay}</a>
      <small>لن تُرسل الرسالة تلقائياً؛ ستفتح واتساب لتراجع التفاصيل وتضغط إرسال بنفسك.</small>
    </motion.div>
  </motion.div>}</AnimatePresence>;
}
function PlusIcon() { return <span className="jx-plus-mark" aria-hidden="true">+</span>; }

export default function JoelleImmersiveExperience() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [activeNeed, setActiveNeed] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeCase, setActiveCase] = useState(0);
  const [comparison, setComparison] = useState(50);
  const [openFaq, setOpenFaq] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const pageProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 28, restDelta: 0.001 });
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(heroProgress, [0, 1], reduced ? [0, 0] : [0, 48]);
  const heroScale = useTransform(heroProgress, [0, 1], reduced ? [1, 1] : [1, 1.08]);
  const service = services[activeService] || services[0];
  const caseStudy = cases[activeCase] || cases[0];
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    const updateHeader = () => setIsScrolled(window.scrollY > 64);
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("scroll", updateHeader);
    };
  }, []);
  useEffect(() => {
    const sections = chapterNavigation.map((item) => document.getElementById(item.id)).filter((element): element is HTMLElement => Boolean(element));
    if (!sections.length) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-24% 0px -58% 0px", threshold: [0, 0.12, 0.3, 0.55] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  const nextCase = () => { setActiveCase((current) => (current + 1) % cases.length); setComparison(50); };
  const previousCase = () => { setActiveCase((current) => (current - 1 + cases.length) % cases.length); setComparison(50); };

  return <main className="joelle-experience" dir="rtl" id="main-content">
    <a className="jx-skip-link" href="#journey">تجاوز إلى المحتوى</a>
    <motion.div className="jx-progress" style={{ scaleX: pageProgress }} aria-hidden="true" />
    <div className="jx-grain" aria-hidden="true" />
    <header className={"jx-header" + (menuOpen ? " menu-is-open" : "") + (isScrolled ? " is-scrolled" : "")}>
      <div className="jx-header-inner">
        <a className="jx-brand" href="#home" aria-label="JOELLE — الصفحة الرئيسية"><span className="jx-brand-symbol"><img src="/joelle/brand/joelle-mark.svg" alt="" /></span><span className="jx-brand-type"><strong>JOELLE</strong><small>AESTHETIC DENTISTRY</small></span></a>
        <nav className={"jx-nav" + (menuOpen ? " is-open" : "")} aria-label="التنقل الرئيسي">
          {navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
          <div className="jx-language"><a href="/joelle/" aria-current="page">AR</a><span /><a href="/joelle/en/">EN</a><span /><a href="/joelle/ku/" lang="ckb">KU</a></div>
        </nav>
        <div className="jx-header-actions">
          <a className="jx-header-call" href="tel:+9647864489988" aria-label="اتصل بمركز جويل"><Phone size={16} /></a>
          <button className="jx-button jx-button-light jx-header-book" onClick={() => setBookingOpen(true)}>احجز استشارة <ArrowUpLeft size={17} /></button>
          <button className="jx-menu-toggle" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={menuOpen}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
    </header>

    <nav className="jx-chapter-rail" aria-label="فصول تجربة جويل">
      <span className="jx-chapter-rail-title">JOURNEY</span>
      {chapterNavigation.map((item, index) => <a key={item.id} href={"#" + item.id} className={activeSection === item.id ? "is-active" : ""} aria-label={item.label} aria-current={activeSection === item.id ? "location" : undefined}>
        <i /><span>{String(index + 1).padStart(2, "0")} / {item.label}</span>
      </a>)}
    </nav>

    <section className="jx-hero" id="home" ref={heroRef}>
      <div className="jx-hero-backdrop" aria-hidden="true"><span className="jx-hero-orbit jx-hero-orbit-one" /><span className="jx-hero-orbit jx-hero-orbit-two" /><span className="jx-hero-point" /></div>
      <div className="jx-hero-layout">
        <div className="jx-hero-copy">
          <Reveal>
            <span className="jx-eyebrow jx-eyebrow-light"><b /> BAGHDAD / JOELLE SPECIALIZED CENTER</span>
            <h1>العناية التي<br /><em>تُرى في التفاصيل.</em></h1>
            <p>ابتسامتك ليست تفصيلاً عابراً. في مركز جويل، تبدأ الرعاية بفهم احتياجك، وتستمر بخيارات علاجية يحددها الطبيب المختص.</p>
            <div className="jx-hero-actions"><button className="jx-button jx-button-sand" onClick={() => setBookingOpen(true)}>ابدأ رحلتك <ArrowUpLeft size={18} /></button><a className="jx-text-link jx-text-link-light" href="#journey">اكتشف تجربة جويل <ArrowDown size={17} /></a></div>
          </Reveal>
          <div className="jx-hero-meta"><span>01 <i /> A MORE PERSONAL APPROACH</span><span>مركز جويل التخصصي لطب وتجميل الأسنان</span></div>
        </div>
        <div className="jx-hero-visual">
          <motion.div className="jx-hero-photo-frame" style={{ y: heroY, scale: heroScale }}>
            <motion.img src={media + "ee2.webp"} alt="صورة ابتسامة من نتائج منشورة لمركز جويل" initial={reduced ? false : { clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} transition={{ duration: reduced ? 0 : 1.35, delay: 0.25, ease: [0.77, 0, 0.175, 1] }} fetchPriority="high" />
          </motion.div>
          <div className="jx-hero-image-index"><span>THE ART OF CARE</span><strong>J.</strong></div><div className="jx-hero-vertical-note">PRECISION · BALANCE · CONTINUITY</div>
        </div>
      </div>
      <div className="jx-hero-bottom"><span>SCROLL TO EXPLORE</span><span className="jx-scroll-cue"><i /><i /><i /></span><a href="#journey">رحلتك تبدأ من هنا <ArrowDown size={15} /></a></div>
    </section>

    <section className="jx-intro jx-section" id="journey"><div className="jx-container">
      <Reveal><SectionHeading number="01" eyebrow="THE JOELLE JOURNEY" title={<>كل رحلة عناية<br /><em>تبدأ بنقطة.</em></>} description="لا نختصر تجربتك في موعد أو إجراء. نرتّبها كرحلة واضحة، من أول سؤال إلى متابعة العناية." /></Reveal>
      <div className="jx-journey-map">
        <svg className="jx-journey-path" viewBox="0 0 1200 180" preserveAspectRatio="none" aria-hidden="true">
          <motion.path d="M20 100 C160 100 160 30 300 30 S450 150 600 100 S800 30 900 70 S1080 140 1180 60" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 8" initial={{ pathLength: 0, opacity: 0.2 }} whileInView={{ pathLength: 1, opacity: 0.55 }} viewport={{ once: true }} transition={{ duration: 1.8, ease: "easeInOut" }} />
          <motion.circle cx="20" cy="100" r="5" fill="#123A31" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} />
          <motion.circle cx="1180" cy="60" r="7" fill="#D8C8B5" stroke="#123A31" strokeWidth="1" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.3 }} />
        </svg>
        <div className="jx-journey-steps">{journey.map((step, index) => <Reveal key={step.number} delay={index * 0.08} className="jx-journey-step"><span className="jx-step-number">{step.number}</span><span className="jx-step-en">{step.en}</span><h3>{step.title}</h3><p>{step.copy}</p><i className="jx-step-dot" /></Reveal>)}</div>
      </div>
      <div className="jx-intro-foot"><span>CARE, IN BALANCE.</span><p>وضوح في القرار. عناية في التنفيذ. واهتمام يستمر.</p></div>
    </div></section>

    <section className="jx-pathfinder jx-section" id="pathfinder"><div className="jx-container">
      <Reveal><SectionHeading number="02A" eyebrow="FIND YOUR STARTING POINT" title={<>لنحدد نقطة<br /><em>البداية المناسبة.</em></>} description="اختر ما يشغلك الآن. سنوجّهك إلى الخدمة الأقرب لاهتمامك لتتعرف عليها، ثم تناقش التفاصيل مع الطبيب المختص." /></Reveal>
      <div className="jx-pathfinder-layout">
        <div className="jx-path-options" role="group" aria-label="اختر ما تريد البدء به">
          {patientNeeds.map((need, index) => <button key={need.number} className={"jx-path-option" + (activeNeed === index ? " is-active" : "")} onClick={() => setActiveNeed(index)} aria-pressed={activeNeed === index}>
            <span>{need.number}</span><strong>{need.title}</strong><small>{need.en}</small><i><ArrowUpLeft size={17} /></i>
          </button>)}
        </div>
        <AnimatePresence mode="wait" initial={false}>
        <motion.div key={patientNeeds[activeNeed].number} className="jx-path-result" aria-live="polite"
          initial={reduced ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
          transition={{ duration: reduced ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}>
          <div className="jx-path-result-top"><span>YOUR STARTING POINT</span><strong>{patientNeeds[activeNeed].number}</strong></div>
          <h3>{patientNeeds[activeNeed].headline}</h3>
          <p>{patientNeeds[activeNeed].description}</p>
          <div className="jx-path-result-bottom"><span>RELATED SERVICE / {services[patientNeeds[activeNeed].service].en}</span>
            <button onClick={() => { setActiveService(patientNeeds[activeNeed].service); document.getElementById("services")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>استكشف الخدمة <ArrowUpLeft size={17} /></button>
          </div>
        </motion.div>
        </AnimatePresence>
      </div>
      <p className="jx-pathfinder-note">هذا الدليل يساعدك على استكشاف الخدمات فقط، ولا يُعد تشخيصاً أو توصية علاجية. يحدد الطبيب الخيار المناسب بعد الفحص.</p>
    </div></section>

    <section className="jx-about jx-section" id="about"><div className="jx-container jx-about-layout">
      <Reveal className="jx-about-visual"><div className="jx-about-photo"><img src={media + "2432567_0_result.webp"} alt="د. زيد جمال الكناني في بيئة العمل الطبية" loading="lazy" /></div><div className="jx-about-photo-caption"><span>JOELLE / CLINICAL CARE</span><i /></div><div className="jx-about-index">02<span> / THE PEOPLE BEHIND THE CARE</span></div></Reveal>
      <div className="jx-about-copy"><Reveal>
        <SectionHeading number="02" eyebrow="ABOUT JOELLE" title={<>رعاية متخصصة،<br /><em>بفهم إنساني.</em></>} description="مركز جويل التخصصي لطب وتجميل الأسنان يقدم خدمات العناية بالأسنان والتجميل من خلال فريق طبي متخصص وتقنيات وأجهزة طبية." />
        <p className="jx-about-note">نؤمن أن القرار الطبي الجيد يبدأ بالاستماع، وأن النتيجة الأجمل هي التي تحترم صحة الفم وتفاصيل كل ابتسامة.</p>
        <a className="jx-text-link" href="#specialist">تعرّف على الخبرة الطبية <ArrowUpLeft size={17} /></a>
      </Reveal>
      <div className="jx-about-principles"><div><span>01</span><strong>Alignment</strong><small>التناسق</small></div><div><span>02</span><strong>Balance</strong><small>التوازن</small></div><div><span>03</span><strong>Continuity</strong><small>الاستمرارية</small></div></div></div>
    </div></section>

    <section className="jx-services jx-section" id="services"><div className="jx-container">
      <Reveal><SectionHeading number="03" eyebrow="SPECIALIZED SERVICES" title={<>خدمات تبدأ من<br /><em>احتياجك الحقيقي.</em></>} description="لكل حالة تفاصيلها. تعرّف على أبرز خدمات مركز جويل، ثم ناقش الخيار الأنسب مع الطبيب المختص." light /></Reveal>
      <div className="jx-services-layout">
        <div className="jx-service-list" role="tablist" aria-orientation="vertical" aria-label="خدمات مركز جويل">
          {services.map((item, index) => <button key={item.number} className={"jx-service-tab" + (activeService === index ? " is-active" : "")} onClick={() => setActiveService(index)}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                const next = (index + (event.key === "ArrowDown" ? 1 : -1) + services.length) % services.length;
                setActiveService(next);
                document.getElementById("jx-service-tab-" + services[next].number)?.focus();
              }
            }}
            tabIndex={activeService === index ? 0 : -1}
            role="tab" aria-selected={activeService === index} aria-controls="jx-service-panel" id={"jx-service-tab-" + item.number}>
            <span className="jx-service-tab-number">{item.number}</span><span className="jx-service-tab-title"><small>{item.en}</small><strong>{item.title}</strong></span><span className="jx-service-tab-icon">{activeService === index ? <ArrowUpLeft size={19} /> : <PlusIcon />}</span>
          </button>)}
          <p className="jx-service-disclaimer">تُحدّد ملاءمة كل إجراء بعد فحص الحالة وتقييم الطبيب المختص.</p>
        </div>
        <div className="jx-service-panel" id="jx-service-panel" role="tabpanel" aria-labelledby={"jx-service-tab-" + service.number}>
          <AnimatePresence mode="wait"><motion.div className="jx-service-image" key={service.number} initial={reduced ? false : { opacity: 0, clipPath: "inset(0 0 0 16%)", scale: 1.04 }} animate={{ opacity: 1, clipPath: "inset(0 0 0 0)", scale: 1 }} exit={{ opacity: 0, clipPath: "inset(0 84% 0 0)", scale: 0.99 }} transition={{ duration: reduced ? 0 : 0.72, ease: [0.22, 1, 0.36, 1] }}><img src={service.image} alt={service.title} loading="lazy" /></motion.div></AnimatePresence>
          <div className="jx-service-panel-copy"><span>{service.number} / {service.en}</span><h3>{service.title}</h3><p>{service.description}</p><div className="jx-service-panel-bottom"><small>{service.note}</small><a className="jx-service-detail-link" href={"/joelle/services/" + service.slug + "/"}>تفاصيل الخدمة <ArrowUpLeft size={15} /></a><button onClick={() => setBookingOpen(true)} aria-label={"احجز استشارة حول " + service.title}><ArrowUpLeft size={20} /></button></div></div>
        </div>
      </div>
    </div></section>

    <section className="jx-specialist jx-section" id="specialist"><div className="jx-container jx-specialist-layout">
      <div className="jx-specialist-copy"><Reveal>
        <SectionHeading number="04" eyebrow="THE SPECIALIST" title={<>الخبرة الطبية<br /><em>تصنع الثقة.</em></>} description="التعرّف على الطبيب وفهم نهجه جزء من شعورك بالاطمئنان قبل بدء العلاج." />
        <div className="jx-doctor-name"><span>JOELLE / DENTAL SPECIALIST</span><h3>د. زيد جمال الكناني</h3><p>أخصائي طب أسنان</p></div>
        <a className="jx-text-link" href="https://joellesc.iq/" target="_blank" rel="noreferrer">الموقع الرسمي لمركز جويل <ArrowUpLeft size={17} /></a>
      </Reveal></div>
      <Reveal className="jx-specialist-visual"><img src={media + "290_result.webp"} alt="د. زيد جمال الكناني" loading="lazy" /><span className="jx-specialist-stamp">THE HUMAN<br />SIDE OF CARE</span><div className="jx-specialist-vertical">EXPERTISE / TRUST / CARE</div></Reveal>
    </div></section>

    <section className="jx-digital jx-section" id="digital"><div className="jx-container jx-digital-layout">
      <Reveal className="jx-digital-visual">
        <div className="jx-digital-workflow">
          <div className="jx-digital-workflow-head"><span>JOELLE / DIGITAL SMILE</span><span className="jx-digital-live"><i /> OFFICIAL FLOW</span></div>
          <div className="jx-digital-workflow-title"><span>01 — 04</span><strong>رحلة التقييم الأولي</strong><small>كما تظهر في الأداة المنشورة للمركز</small></div>
          <div className="jx-digital-step-grid">
            <div className="jx-digital-step"><span>01</span><ScanFace size={22} /><strong>رفع الصور</strong><small>ابتسامة أمامية وصورة مقربة</small></div>
            <div className="jx-digital-step"><span>02</span><ShieldCheck size={22} /><strong>الموافقة والبيانات</strong><small>معلومات التواصل والموافقة على استخدام الصور</small></div>
            <div className="jx-digital-step"><span>03</span><Check size={22} /><strong>رمز التحقق</strong><small>إدخال الرمز المرسل عبر واتساب</small></div>
            <div className="jx-digital-step"><span>04</span><ArrowUpLeft size={22} /><strong>النتيجة الأولية</strong><small>تظهر بعد إكمال الخطوات المطلوبة</small></div>
          </div>
          <div className="jx-digital-workflow-foot"><span>VISUAL REVIEW</span><span>NOT A CLINICAL DIAGNOSIS</span></div>
          <div className="jx-digital-orbit" aria-hidden="true" />
        </div>
      </Reveal>
      <Reveal className="jx-digital-copy"><span className="jx-eyebrow"><b /> DIGITAL SMILE EXPERIENCE</span><h2>التقنية تمنحك<br /><em>نظرة أوضح.</em></h2>
        <p>يوفر مركز جويل أداة تقييم بصري أولي للابتسامة تبدأ برفع صورتين واضحتين، ثم استكمال بيانات التواصل والتحقق من الرمز المرسل عبر واتساب.</p>
        <ul><li><Check size={16} /> صورة أمامية للابتسامة وصورة مقربة</li><li><Check size={16} /> موافقة صريحة قبل استخدام الصور</li><li><Check size={16} /> نتيجة أولية بعد إكمال التحقق</li></ul>
        <a className="jx-button jx-button-dark" href="https://joellesc.iq/ai-smile-assistance-ar/" target="_blank" rel="noreferrer">انتقل إلى أداة التقييم <ScanFace size={18} /></a>
        <small>راجع سياسة الخصوصية قبل رفع الصور. التقييم البصري لا يُعد تشخيصاً طبياً ولا يغني عن الفحص السريري.</small>
      </Reveal>
    </div></section>

    <section className="jx-cases jx-section" id="cases"><div className="jx-container">
      <Reveal><SectionHeading number="05" eyebrow="REAL PATIENT RESULTS" title={<>النتائج لا تحتاج<br /><em>إلى مبالغة.</em></>} description="شاهد مجموعة من الحالات المنشورة من مركز جويل، وقارن الصور قبل العلاج وبعده بنفسك." /></Reveal>
      <div className="jx-case-stage">
        <div className="jx-case-stage-top"><div><span>CASE STUDY / {caseStudy.number}</span><h3>{caseStudy.title}</h3></div><div className="jx-case-count"><strong>{caseStudy.number}</strong><span> / 0{cases.length}</span></div></div>
        <div className="jx-comparison" dir="ltr">
          <motion.img key={caseStudy.number + "-before"} className="jx-comparison-before" src={caseStudy.before} alt={"قبل العلاج — الحالة " + caseStudy.number} initial={reduced ? false : { opacity: 0, scale: 1.025 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduced ? 0 : 0.5 }} />
          <div className="jx-comparison-after" style={{ clipPath: "inset(0 0 0 " + comparison + "%)" }}><motion.img key={caseStudy.number + "-after"} src={caseStudy.after} alt={"بعد العلاج — الحالة " + caseStudy.number} initial={reduced ? false : { opacity: 0, scale: 1.025 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduced ? 0 : 0.5 }} /></div>
          <div className="jx-comparison-line" style={{ left: comparison + "%" }}><span><ArrowLeft size={13} /><ArrowRight size={13} /></span></div>
          <span className="jx-comparison-label jx-label-before">BEFORE</span><span className="jx-comparison-label jx-label-after">AFTER</span>
          <input type="range" min="0" max="100" value={comparison} onChange={(event) => setComparison(Number(event.target.value))} aria-label="اسحب لمقارنة الصورة قبل العلاج وبعده" />
        </div>
        <div className="jx-case-stage-bottom"><span>اسحب المؤشر للمقارنة</span><div className="jx-case-controls"><button onClick={previousCase} aria-label="الحالة السابقة"><ArrowRight size={18} /></button><button onClick={nextCase} aria-label="الحالة التالية"><ArrowLeft size={18} /></button></div><span>صور منشورة من المركز</span></div>
      </div>
      <div className="jx-case-thumbnails" aria-label="اختر حالة للمقارنة">
        {cases.map((item, index) => <button key={item.number} className={activeCase === index ? "is-active" : ""} onClick={() => { setActiveCase(index); setComparison(50); }} aria-pressed={activeCase === index} aria-label={"عرض الحالة " + item.number}>
          <img src={item.after} alt="" loading="lazy" /><span>{item.number}</span>
        </button>)}
      </div>
      <p className="jx-case-note">النتائج تختلف من شخص إلى آخر بحسب الحالة وخطة العلاج. الصور المعروضة لأغراض التعريف بأعمال المركز.</p>
    </div></section>

    <section className="jx-principles jx-section"><div className="jx-container">
      <Reveal><span className="jx-eyebrow jx-eyebrow-light"><b /> THE JOELLE STANDARD</span><h2>العناية الجيدة<br /><em>تُبنى على التوازن.</em></h2></Reveal>
      <div className="jx-principle-grid">
        <Reveal><span>01</span><ShieldCheck size={25} /><h3>دقة في القرار</h3><p>فهم الحالة قبل اختيار الإجراء المناسب.</p></Reveal>
        <Reveal delay={0.1}><span>02</span><Stethoscope size={25} /><h3>اهتمام بالتفاصيل</h3><p>النظر إلى صحة الفم والابتسامة كجزء واحد.</p></Reveal>
        <Reveal delay={0.2}><span>03</span><Sparkles size={25} /><h3>استمرارية العناية</h3><p>تجربة واضحة تبدأ بالاستشارة وتمتد إلى المتابعة.</p></Reveal>
      </div>
      <div className="jx-principles-signature"><span>JOELLE</span><i /> CARE, IN BALANCE.</div>
    </div></section>

    <section className="jx-journal jx-section" id="journal"><div className="jx-container">
      <Reveal><SectionHeading number="06" eyebrow="THE DENTAL JOURNAL" title={<>المعرفة جزء<br /><em>من العناية.</em></>} description="مختارات من أرشيف مركز جويل المنشور. تتضمن هذه المواد تصريحات طبية للدكتور زيد جمال الكناني، أخصائي طب الأسنان." /></Reveal>
      <div className="jx-journal-grid">{articles.map((article, index) => <Reveal key={article.href} delay={index * 0.08} className="jx-article">
        <a href={article.href} target="_blank" rel="noreferrer" className="jx-article-art" aria-label={"قراءة: " + article.title}>
          <span className="jx-article-art-index">0{index + 1}</span><i aria-hidden="true" /><small>JOELLE / MEDICAL JOURNAL</small><strong>{article.category}</strong>
        </a>
        <div className="jx-article-copy"><span>{article.date} / JOELLE ARCHIVE</span><h3>{article.title}</h3><p>{article.excerpt}</p><a href={article.href} target="_blank" rel="noreferrer">اقرأ المادة الأصلية <ArrowUpLeft size={16} /></a></div>
      </Reveal>)}</div>
    </div></section>

    <section className="jx-faq jx-section" id="faq"><div className="jx-container jx-faq-layout">
      <Reveal><SectionHeading number="07" eyebrow="GOOD TO KNOW" title={<>قبل زيارتك،<br /><em>إليك ما يفيدك.</em></>} description="إجابات موجزة تساعدك على معرفة الخطوة التالية." /><a className="jx-text-link" href="tel:+9647864489988">تواصل مع المركز <ArrowUpLeft size={17} /></a></Reveal>
      <div className="jx-faq-list">{faqs.map((faq, index) => <div className={"jx-faq-item" + (openFaq === index ? " is-open" : "")} key={faq.question}>
        <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}><span>0{index + 1}</span><strong>{faq.question}</strong><i>{openFaq === index ? "−" : "+"}</i></button>
        <AnimatePresence initial={false}>{openFaq === index && <motion.div className="jx-faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : 0.28 }}><p>{faq.answer}</p></motion.div>}</AnimatePresence>
      </div>)}</div>
    </div></section>

    <section className="jx-contact" id="contact"><div className="jx-contact-orbit" aria-hidden="true"><span /><i /></div><div className="jx-container jx-contact-inner">
      <Reveal><span className="jx-eyebrow jx-eyebrow-light"><b /> YOUR NEXT STEP</span><h2>ابتسامتك القادمة<br /><em>تبدأ بمحادثة.</em></h2><p>تواصل مع مركز جويل للاستفسار وتنسيق موعدك مع الفريق المختص.</p>
        <div className="jx-contact-actions"><button className="jx-button jx-button-sand" onClick={() => setBookingOpen(true)}>اطلب موعداً <ArrowUpLeft size={18} /></button><a className="jx-text-link jx-text-link-light" href="tel:+9647864489988"><Phone size={16} /> {contact.phoneDisplay}</a></div>
      </Reveal>
      <div className="jx-contact-details">
        <div><span>VISIT</span><p><MapPin size={16} />{contact.address}</p><a href={contact.map} target="_blank" rel="noreferrer">افتح الموقع على الخريطة <ArrowUpLeft size={15} /></a></div>
        <div><span>CALL</span><a href="tel:+9647864489988">{contact.phoneDisplay}</a></div>
        <div><span>EMAIL</span><a href={"mailto:" + contact.email}>{contact.email}</a></div>
      </div>
    </div></section>

    <footer className="jx-footer"><div className="jx-container jx-footer-inner">
      <a className="jx-brand jx-footer-brand" href="#home"><span className="jx-brand-symbol"><img src="/joelle/brand/joelle-mark.svg" alt="" /></span><span className="jx-brand-type"><strong>JOELLE</strong><small>AESTHETIC DENTISTRY</small></span></a>
      <p>مركز جويل التخصصي لطب وتجميل الأسنان</p>
      <div className="jx-footer-links"><a href="#about">عن المركز</a><a href="#services">الخدمات</a><a href="#cases">النتائج</a><a href="#contact">تواصل معنا</a></div>
      <span className="jx-copyright">© JOELLE · BAGHDAD · 2026</span>
    </div></footer>
    <div className="jx-mobile-dock" role="group" aria-label="إجراءات التواصل السريعة">
      <a href="tel:+9647864489988"><Phone size={17} /> اتصال مباشر</a>
      <button onClick={() => setBookingOpen(true)}>احجز استشارة <ArrowUpLeft size={17} /></button>
    </div>
    <AppointmentDialog open={bookingOpen} onClose={() => setBookingOpen(false)} />
  </main>;
}
