"use client";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpLeft, MapPin, Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { getHomePath, getServicePath, localeCopy, type Locale } from "@/lib/joelle-locales";
import { buildJoelleWhatsAppUrl, trackJoelleEvent } from "@/lib/joelle-analytics";

const media = "https://joellesc.iq/wp-content/uploads/2024/08/";
const phone = "+9647864489988";
const phoneText = "0786 448 9988";
const email = "dr-zain.jamal@joellesc.iq";
const map = "https://maps.app.goo.gl/YuN22yhGQP3rZBz88";
const cases = [
  { before: media+"sss1.webp", after: media+"sss2.webp" },
  { before: media+"gg1.webp", after: media+"gg2.webp" },
  { before: media+"aaaa1.webp", after: media+"aaaa2.webp" },
  { before: media+"qq1.webp", after: media+"qq2.webp" },
  { before: media+"221.webp", after: media+"ee2.webp" },
  { before: media+"dd1.webp", after: media+"dd2.webp" }
];

const guideCopy = {
  ar: { eyebrow:"THE POINT OF CARE", title:"كل ابتسامة لها", highlight:"نقطة بداية.", description:"اختر الجانب الذي ترغب بمناقشته، وسنوصلك إلى المعلومات المرتبطة به.", select:"اختر نقطة البداية", nav:"ابدأ من هنا", focus:"مسارك يبدأ من هنا", explore:"اكتشف تفاصيل الخدمة", consult:"ناقش احتياجك مع الطبيب", note:"هذا الدليل للتوجيه إلى المعلومات فقط؛ ويُحدَّد الخيار الطبي بعد الفحص والاستشارة." },
  en: { eyebrow:"THE POINT OF CARE", title:"Every smile has", highlight:"a place to begin.", description:"Choose what you would like to explore and find the information related to it.", select:"CHOOSE YOUR STARTING POINT", nav:"START HERE", focus:"YOUR NEXT STEP", explore:"Explore this service", consult:"Discuss it with a specialist", note:"This guide helps you explore information. Clinical suitability is determined after examination and consultation." },
  ku: { eyebrow:"THE POINT OF CARE", title:"هەر پێکەنینێک", highlight:"خاڵێکی دەستپێکی هەیە.", description:"ئەو بابەتە هەڵبژێرە کە دەتەوێت زیاتر لەبارەیەوە بزانیت.", select:"خاڵی دەستپێک هەڵبژێرە", nav:"لێرەوە دەست پێبکە", focus:"ڕێگاکەت لێرەوە دەست پێدەکات", explore:"زیاتر لەبارەی خزمەتگوزارییەکە", consult:"لەگەڵ پزیشک گفتوگۆ بکە", note:"ئەم ڕێنماییە تەنها بۆ زانیارییە؛ گونجاوی چارەسەر دوای پشکنین و ڕاوێژی پزیشکی دیاری دەکرێت." }
} as const;


const caseCopy = {
  ar: { archive:"أرشيف الحالات", selected:"الحالة المختارة", caseLabel:"دراسة بصرية", previous:"الحالة السابقة", next:"الحالة التالية", open:"اختر الحالة" },
  en: { archive:"THE CASE ARCHIVE", selected:"SELECTED CASE", caseLabel:"VISUAL STUDY", previous:"PREVIOUS CASE", next:"NEXT CASE", open:"EXPLORE CASE" },
  ku: { archive:"ئەرشیفی کەیسەکان", selected:"کەیسی هەڵبژێردراو", caseLabel:"تۆماری وێنەیی", previous:"کەیسی پێشوو", next:"کەیسی داهاتوو", open:"کەیسەکە ببینە" }
} as const;

const markA = "M53.25 0 C69 0 79.5 11.25 79.5 27.75 L79.5 59.25 C79.5 75.75 69.75 89.25 54.75 96.75 C60.75 87 63.75 76.5 63.75 62.25 L63.75 28.5 C63.75 19.5 58.5 13.5 49.5 13.5 Z";
const markB = "M2.25 62.25 C12.75 51.75 26.25 46.5 41.25 46.5 L54.75 46.5 C51.75 60.75 41.25 72.75 26.25 77.25 C14.25 80.25 4.5 75.75 .75 68.25 C0 66 .75 63.75 2.25 62.25 Z";

function Mark({ draw, reduced }: { draw: MotionValue<number>; reduced: boolean }) {
  return <div className="lf-mark-orbit" aria-hidden="true">
    <motion.svg className="lf-orbit lf-orbit-a" viewBox="0 0 500 500" animate={reduced?undefined:{rotate:360}} transition={{duration:55,repeat:Infinity,ease:"linear"}}>
      <circle cx="250" cy="250" r="226"/><circle cx="250" cy="250" r="186" strokeDasharray="1 9"/><path d="M250 8V492M8 250H492"/>
    </motion.svg>
    <motion.svg className="lf-orbit lf-orbit-b" viewBox="0 0 500 500" animate={reduced?undefined:{rotate:-360}} transition={{duration:78,repeat:Infinity,ease:"linear"}}>
      <circle cx="250" cy="250" r="148"/><circle cx="250" cy="250" r="108"/><path d="M250 92V408M92 250H408"/>
    </motion.svg>
    <svg className="lf-mark-symbol" viewBox="0 0 80 98">
      <motion.path d={markA} fill="none" stroke="currentColor" strokeWidth="1.5" style={{pathLength:draw}}/>
      <motion.path d={markB} fill="none" stroke="currentColor" strokeWidth="1.5" style={{pathLength:draw}}/>
      <motion.path d={markA} fill="currentColor" style={{opacity:draw}}/>
      <motion.path d={markB} fill="currentColor" style={{opacity:draw}}/>
    </svg>
    <i/>
  </div>;
}

function Appointment({ locale, open, onClose, initialTreatment }: { locale:Locale; open:boolean; onClose:()=>void; initialTreatment:string }) {
  const t=localeCopy[locale]; const reduced=useReducedMotion();
  const modalRef=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(!open)return;
    const previousOverflow=document.body.style.overflow;
    const previousFocus=document.activeElement instanceof HTMLElement?document.activeElement:null;
    document.body.style.overflow="hidden";
    const selector="a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex=\"-1\"])";
    const focusable=()=>Array.from(modalRef.current?.querySelectorAll<HTMLElement>(selector)??[]);
    focusable()[0]?.focus();
    const key=(e:KeyboardEvent)=>{
      if(e.key==="Escape"){onClose();return;}
      if(e.key!=="Tab")return;
      const items=focusable();
      if(!items.length){e.preventDefault();return;}
      const first=items[0],last=items[items.length-1];
      if(!modalRef.current?.contains(document.activeElement)){e.preventDefault();(e.shiftKey?last:first).focus();}
      else if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
    };
    document.addEventListener("keydown",key);
    return ()=>{document.body.style.overflow=previousOverflow;document.removeEventListener("keydown",key);previousFocus?.focus();};
  },[open,onClose]);
  const submit=(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault(); const data=new FormData(e.currentTarget);
    const name=String(data.get("name")||""), mobile=String(data.get("phone")||""), treatment=String(data.get("treatment")||t.appointment.general);
    const message=locale==="en"
      ?"Hello JOELLE, I would like to arrange a consultation.\nName: "+name+"\nPhone: "+mobile+"\nService: "+treatment
      :locale==="ku"?"سڵاو ناوەندی جوێل، دەمەوێت کاتێک بۆ ڕاوێژ ڕێکبخەم.\nناو: "+name+"\nمۆبایل: "+mobile+"\nخزمەتگوزاری: "+treatment
      :"مرحباً مركز جويل، أرغب بتنسيق موعد استشارة.\nالاسم: "+name+"\nالهاتف: "+mobile+"\nالخدمة: "+treatment;
    const selectedService=t.services.find(item=>item.title===treatment);
    const sourceCode="HOME_"+locale.toUpperCase()+"_"+(selectedService?.slug??"GENERAL").toUpperCase();
    trackJoelleEvent("joelle_booking_form_submit",{locale,service_slug:selectedService?.slug??"general",cta_location:"appointment_modal"});
    const whatsappUrl=buildJoelleWhatsAppUrl(message,sourceCode,locale);
    trackJoelleEvent("joelle_whatsapp_handoff",{locale,service_slug:selectedService?.slug??"general",cta_location:"appointment_modal",source_code:sourceCode},()=>{window.location.href=whatsappUrl;});
  };
  return <AnimatePresence>{open&&<motion.div className="lf-modal-bg" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>{if(e.target===e.currentTarget)onClose();}}>
    <motion.div ref={modalRef} className="lf-modal" role="dialog" aria-modal="true" aria-labelledby="lf-modal-title" initial={reduced?false:{opacity:0,y:24,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:12}}>
      <button className="lf-modal-x" onClick={onClose} aria-label={t.appointment.close}><X size={19}/></button>
      <span className="lf-kicker">{t.appointment.eyebrow}</span><h2 id="lf-modal-title">{t.appointment.title}</h2><p>{t.appointment.description}</p>
      <form onSubmit={submit}>
        <label>{t.appointment.name}<input name="name" autoComplete="name" placeholder={t.appointment.namePlaceholder} required/></label>
        <label>{t.appointment.phone}<input name="phone" type="tel" autoComplete="tel" placeholder={t.appointment.phonePlaceholder} required/></label>
        <label>{t.appointment.treatment}<select name="treatment" defaultValue={initialTreatment}><option>{t.appointment.general}</option>{t.services.map(s=><option key={s.slug}>{s.title}</option>)}</select></label>
        <button className="lf-button lf-dark-button" type="submit">{t.appointment.submit} <ArrowUpLeft size={16}/></button>
      </form><small>{t.appointment.privacy}</small><a className="lf-modal-phone" href={"tel:"+phone} onClick={()=>trackJoelleEvent("joelle_phone_click",{locale,cta_location:"appointment_modal"})}><Phone size={15}/>{phoneText}</a>
    </motion.div>
  </motion.div>}</AnimatePresence>;
}

export default function JoelleLivingFilmExperience({locale}:{locale:Locale}) {
  const t=localeCopy[locale], dir=t.dir, reduced=!!useReducedMotion(), guide=guideCopy[locale], caseUi=caseCopy[locale];
  const filmRef=useRef<HTMLElement>(null);
  const casePointerXValue=useMotionValue(0), casePointerYValue=useMotionValue(0);
  const casePointerX=useSpring(casePointerXValue,{stiffness:155,damping:26,mass:.18});
  const casePointerY=useSpring(casePointerYValue,{stiffness:155,damping:26,mass:.18});
  const [scene,setScene]=useState(0),[step,setStep]=useState(0),[caseIndex,setCaseIndex]=useState(0),[split,setSplit]=useState(52);
  const [booking,setBooking]=useState(false),[menu,setMenu]=useState(false),[activeGuide,setActiveGuide]=useState(0),[bookingService,setBookingService]=useState(t.appointment.general);
  const closeBooking=useCallback(()=>setBooking(false),[]);
  const openBooking=useCallback((treatment:string=t.appointment.general,ctaLocation="home_cta")=>{
    const selectedService=t.services.find(item=>item.title===treatment);
    trackJoelleEvent("joelle_booking_form_open",{locale,service_slug:selectedService?.slug??"general",cta_location:ctaLocation});
    setBookingService(treatment);setBooking(true);
  },[locale,t.appointment.general,t.services]);
  const {scrollYProgress}=useScroll({target:filmRef,offset:["start start","end end"]});
  const p=useSpring(scrollYProgress,{stiffness:95,damping:27,mass:.25});
  const op0=useTransform(p,[0,.09,.13,.17],[1,1,0,0]);
  const op1=useTransform(p,[.12,.18,.27,.33],[0,1,1,0]);
  const op2=useTransform(p,[.28,.34,.39,.45],[0,1,1,0]);
  const op3=useTransform(p,[.40,.47,.63,.70],[0,1,1,0]);
  const op4=useTransform(p,[.66,.72,.77,.83],[0,1,1,0]);
  const op5=useTransform(p,[.79,.85,.90,.95],[0,1,1,0]);
  const op6=useTransform(p,[.91,.96,1],[0,1,1]);
  const heroY=useTransform(p,[0,.20],["0%","-9%"]), heroScale=useTransform(p,[0,.20],[1.02,1.16]);
  const heroMask=useTransform(p,[0,.085,.17],["inset(0 50% 0 50%)","inset(0 0% 0 0%)","inset(0 0% 0 0%)"]);
  const draw=useTransform(p,[0,.095],[0,1]);
  const journeyY=useTransform(p,[.14,.34],["5%","-5%"]);
  const portraitScale=useTransform(p,[.28,.45],[1.12,1]);
  const serviceX=useTransform(p,[.455,.69],["0vw","-"+((t.services.length-1)*100)+"vw"]);
  const progress=useTransform(p,[0,1],[0,100]);
  const captionOpacity=useTransform(p,[0,.02,.96,1],[1,1,1,0]);
  const labels=[locale==="en"?"ARRIVAL":locale==="ku"?"گەیشتن":"الوصول",t.journey.eyebrow,t.specialist.eyebrow,t.servicesIntro.eyebrow,guide.eyebrow,t.cases.eyebrow,t.contact.eyebrow];
  const stops=[0,.23,.37,.46,.72,.86,.97];
  useMotionValueEvent(p,"change",v=>{
    const next=v<.17?0:v<.33?1:v<.45?2:v<.69?3:v<.82?4:v<.95?5:6;
    setScene(old=>old===next?old:next);
    if(v>=.18&&v<=.32){
      const nextStep=Math.min(3,Math.max(0,Math.floor((v-.18)/.035)));
      setStep(old=>old===nextStep?old:nextStep);
    }
  });
  useEffect(()=>{
    document.documentElement.lang=locale==="ku"?"ckb":locale; document.documentElement.dir=dir;
    return()=>{document.documentElement.lang="ar";document.documentElement.dir="rtl";};
  },[locale,dir]);
  useEffect(()=>{
    if(scene!==5)return;
    const next=cases[(caseIndex+1)%cases.length];
    const beforeImage=new window.Image(),afterImage=new window.Image();
    beforeImage.decoding="async";afterImage.decoding="async";
    beforeImage.src=next.before;afterImage.src=next.after;
  },[scene,caseIndex]);
  const jump=(value:number)=>{
    const node=filmRef.current;if(!node)return;
    const top=node.getBoundingClientRect().top+window.scrollY,travel=node.offsetHeight-window.innerHeight;
    window.scrollTo({top:top+Math.max(0,travel)*value,behavior:reduced?"auto":"smooth"});setMenu(false);
  };
  useEffect(()=>{
    if(window.location.hash!=="#services")return;
    const node=filmRef.current;if(!node)return;
    const top=node.getBoundingClientRect().top+window.scrollY,travel=node.offsetHeight-window.innerHeight;
    window.scrollTo({top:top+Math.max(0,travel)*.46,behavior:reduced?"auto":"smooth"});
  },[locale,reduced]);
  const nextCase=()=>{setCaseIndex(v=>(v+1)%cases.length);setSplit(52);};
  const prevCase=()=>{setCaseIndex(v=>(v-1+cases.length)%cases.length);setSplit(52);};
  const currentCase=cases[caseIndex];

  return <main className={"joelle-living-film lf-"+locale} dir={dir} lang={locale==="ku"?"ckb":locale}>
    <motion.div className="lf-progress" style={{scaleX:progress}} aria-hidden="true"/>
    <header className={"lf-header "+([1,2,4,5].includes(scene)?"light":"dark")}>
      <a className="lf-brand" href={getHomePath(locale)} aria-label="JOELLE home"><img src="/joelle/brand/joelle-mark.svg" alt=""/><span><b>JOELLE</b><small>AESTHETIC DENTISTRY</small></span></a>
      <nav id="lf-navigation" className={menu?"open":""} aria-label={locale==="en"?"Main navigation":locale==="ku"?"سەرەکی":"التنقل الرئيسي"}>
        <button onClick={()=>jump(.23)}>{t.nav.about}</button><button onClick={()=>jump(.46)}>{t.nav.services}</button><button onClick={()=>jump(.37)}>{t.nav.specialist}</button><button onClick={()=>jump(.72)}>{guide.nav}</button><button onClick={()=>jump(.86)}>{t.nav.results}</button><button onClick={()=>jump(.97)}>{t.nav.contact}</button>
        <div className="lf-languages">{(["ar","en","ku"] as Locale[]).map(code=><a key={code} href={getHomePath(code)} lang={code==="ku"?"ckb":code} aria-current={locale===code?"page":undefined}>{code==="ar"?"عربي":code==="en"?"EN":"کوردی"}</a>)}</div>
      </nav>
      <div className="lf-header-actions"><a href={"tel:"+phone} aria-label={t.contact.call} onClick={()=>trackJoelleEvent("joelle_phone_click",{locale,cta_location:"home_header"})}><Phone size={16}/></a><button className="lf-book" onClick={()=>openBooking(t.appointment.general,"home_header")}>{t.contact.primary} <ArrowUpLeft size={15}/></button><button className="lf-menu" onClick={()=>setMenu(v=>!v)} aria-expanded={menu} aria-controls="lf-navigation" aria-label={menu?(locale==="en"?"Close menu":locale==="ku"?"داخستن":"إغلاق القائمة"):(locale==="en"?"Open menu":locale==="ku"?"کردنەوەی لیست":"فتح القائمة")}>{menu?<X size={20}/>:<Menu size={20}/>}</button></div>
    </header>

    <aside className="lf-rail" aria-label={locale==="en"?"Film chapters":"فصول الرحلة"}><span>JOELLE / FILM</span>{labels.map((label,i)=><button key={label} className={scene===i?"active":""} onClick={()=>jump(stops[i])} aria-label={label} aria-current={scene===i?"step":undefined}><i/><small>0{i+1}</small></button>)}</aside>

    <section className={"lf-film "+(reduced?"reduced":"")} ref={filmRef} aria-label={locale==="en"?"The JOELLE care film":"رحلة العناية في جويل"}>
      <div className="lf-stage">
        <motion.section className={"lf-scene lf-opening "+(scene===0?"active":"")} style={{opacity:op0}}>
          <motion.div className="lf-opening-image" style={{y:heroY,scale:heroScale,clipPath:heroMask}}><img src={media+"ee2.webp"} alt={locale==="en"?"A smile from JOELLE's published clinical work":"ابتسامة من الحالات المنشورة لمركز جويل"} fetchPriority="high"/></motion.div>
          <div className="lf-opening-shade"/><div className="lf-grid" aria-hidden="true"><i/><i/><i/><i/><i/></div>
          <div className="lf-opening-inner"><div className="lf-opening-copy">
            <span className="lf-kicker"><i/>{t.hero.eyebrow}</span>
            <motion.h1 initial={reduced?false:{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:1,delay:.2,ease:[.22,1,.36,1]}}>{t.hero.title}<br/><em>{t.hero.highlight}</em></motion.h1>
            <motion.p initial={reduced?false:{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.8,delay:.55}}>{t.hero.description}</motion.p>
            <div className="lf-actions"><button className="lf-button lf-sand-button" onClick={()=>openBooking(t.appointment.general,"home_hero")}>{t.hero.primary} <ArrowUpLeft size={17}/></button><button className="lf-link" onClick={()=>jump(.23)}>{t.hero.secondary} <ArrowDown size={15}/></button></div>
          </div><div className="lf-emblem"><Mark draw={draw} reduced={reduced}/><span>CARE / IN BALANCE</span><small>33°18' N — 44°21' E</small></div></div>
          <div className="lf-opening-footer"><span>01 / BAGHDAD</span><i/><span>{t.hero.note}</span><small>SCROLL TO ENTER ↓</small></div>
        </motion.section>

        <motion.section className={"lf-scene lf-journey "+(scene===1?"active":"")} style={{opacity:op1}}>
          <div className="lf-journey-photo"><motion.img src={media+"290_result.webp"} alt={t.specialist.name} style={{y:journeyY}} loading="lazy"/><span>JOELLE / THE FIRST MOMENT</span></div>
          <div className="lf-journey-copy"><span className="lf-kicker dark-kicker"><i/>{t.journey.eyebrow}</span><small className="lf-step-count">0{step+1} / 04</small>
            <h2>{t.journey.title}<br/><em>{t.journey.highlight}</em></h2><p>{t.journey.description}</p>
            <div className="lf-step-stage"><span>{t.journey.steps[step].kicker}</span><AnimatePresence mode="wait" initial={false}><motion.div key={step} initial={reduced?false:{opacity:0,y:18,filter:"blur(7px)"}} animate={{opacity:1,y:0,filter:"blur(0px)"}} exit={{opacity:0,y:-12}} transition={{duration:reduced?0:.45}}><h3>{t.journey.steps[step].title}</h3><p>{t.journey.steps[step].description}</p></motion.div></AnimatePresence></div>
            <div className="lf-step-dots">{t.journey.steps.map((s,i)=><button key={s.kicker} className={step===i?"active":""} onClick={()=>jump(.18+i*.035)} aria-label={s.title}><i/><small>0{i+1}</small></button>)}</div>
          </div>
        </motion.section>

        <motion.section className={"lf-scene lf-specialist "+(scene===2?"active":"")} style={{opacity:op2}}>
          <motion.img className="lf-specialist-photo" src={media+"290_result.webp"} alt={t.specialist.name} style={{scale:portraitScale}} loading="lazy"/><div className="lf-specialist-shade"/>
          <div className="lf-specialist-inner"><span className="lf-kicker"><i/>{t.specialist.eyebrow}</span><small>02 / THE HUMAN SIDE</small>
            <h2>{t.specialist.title}<br/><em>{t.specialist.highlight}</em></h2><p>{t.specialist.description}</p>
            <div className="lf-signature"><b>{t.specialist.name}</b><small>{t.specialist.role}</small></div><p className="lf-belief">{t.about.note}</p><a href="https://joellesc.iq/" target="_blank" rel="noreferrer">{t.specialist.link} <ArrowUpLeft size={16}/></a>
          </div><div className="lf-seal" aria-hidden="true"><b>JOELLE</b><i/><small>CARE / IN BALANCE</small></div>
        </motion.section>

        <motion.section id="services" className={"lf-scene lf-services "+(scene===3?"active":"")} style={{opacity:op3}}>
          <div className="lf-services-top"><span className="lf-kicker"><i/>{t.servicesIntro.eyebrow}</span><small>{t.servicesIntro.disclaimer}</small></div>
          <motion.div className="lf-service-track" style={reduced?undefined:{x:serviceX}}>
            {t.services.map((s,i)=><article className="lf-service-panel" key={s.slug} dir={dir}>
              <div className="lf-service-copy"><small>0{i+1} / CHAPTER</small><span>{s.en}</span><h2>{s.title}</h2><p>{s.description}</p><a href={getServicePath(locale,s.slug)}>{t.servicesIntro.open} <ArrowUpLeft size={16}/></a></div>
              <div className="lf-service-image"><img src={s.image} alt={s.title} loading="lazy" decoding="async"/><b>J / 0{i+1}</b></div><strong className="lf-ghost-number">0{i+1}</strong>
            </article>)}
          </motion.div>
          <div className="lf-services-bottom"><span>THE JOELLE PATHWAYS</span><span>SCROLL TO MOVE THROUGH THE CHAPTERS <i/></span></div>
        </motion.section>

        <motion.section className={"lf-scene lf-guide "+(scene===4?"active":"")} style={{opacity:op4}}>
          <div className="lf-guide-inner">
            <div className="lf-guide-heading">
              <span className="lf-kicker dark-kicker"><i/>{guide.eyebrow}</span>
              <h2>{guide.title}<br/><em>{guide.highlight}</em></h2>
              <p>{guide.description}</p>
            </div>
            <div className="lf-guide-workbench" dir={dir}>
              <div className="lf-guide-options" role="group" aria-label={guide.select}>
                <small className="lf-guide-options-label">{guide.select}</small>
                {t.services.map((s,i)=><button key={s.slug} type="button" className={"lf-guide-option "+(activeGuide===i?"active":"")} aria-pressed={activeGuide===i} onClick={()=>setActiveGuide(i)}>
                  <span className="lf-guide-number">{s.number}</span>
                  <span className="lf-guide-option-copy"><small>{s.en}</small><b>{s.title}</b></span>
                  <span className="lf-guide-marker">{activeGuide===i&&<motion.i layoutId="lf-guide-dot" transition={{type:"spring",stiffness:360,damping:28}}/>}</span>
                </button>)}
              </div>
              <div className="lf-guide-focus">
                <motion.div className="lf-guide-orbit" animate={reduced?undefined:{rotate:activeGuide*90}} transition={{duration:.9,ease:[.22,1,.36,1]}}><i className="lf-guide-orbit-point"/></motion.div>
                <div className="lf-guide-orbit-inner" aria-hidden="true"/>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div className="lf-guide-focus-copy" key={activeGuide} initial={reduced?false:{opacity:0,y:18,filter:"blur(6px)"}} animate={{opacity:1,y:0,filter:"blur(0px)"}} exit={{opacity:0,y:-12,filter:"blur(4px)"}} transition={{duration:reduced?0:.42}}>
                    <small>{guide.focus} / 0{activeGuide+1}</small>
                    <h3>{t.services[activeGuide].title}</h3>
                    <p>{t.services[activeGuide].description}</p>
                    <div className="lf-guide-actions">
                      <a href={getServicePath(locale,t.services[activeGuide].slug)} onClick={()=>trackJoelleEvent("joelle_service_navigation",{locale,service_slug:t.services[activeGuide].slug,cta_location:"home_service_guide"})}>{guide.explore} <ArrowUpLeft size={15}/></a>
                      <button type="button" onClick={()=>openBooking(t.services[activeGuide].title,"home_service_guide")}>{guide.consult}</button>
                    </div>
                  </motion.div>
                </AnimatePresence>
                <span className="lf-guide-signature">A POINT / A PATH / A PLAN</span>
              </div>
            </div>
            <small className="lf-guide-note">{guide.note}</small>
          </div>
        </motion.section>

        <motion.section className={"lf-scene lf-results "+(scene===5?"active":"")} style={{opacity:op5}}>
          <div className="lf-results-inner">
            <div className="lf-results-heading">
              <span className="lf-kicker dark-kicker"><i/>{t.cases.eyebrow}</span>
              <h2>{t.cases.title}<br/><em>{t.cases.highlight}</em></h2>
              <p>{t.cases.description}</p>
            </div>
            <div className="lf-case-archive">
              <div className="lf-case-topline">
                <span>{caseUi.archive}</span>
                <span className="lf-case-top-count"><b>0{caseIndex+1}</b><i/>06</span>
              </div>
              <div className="lf-case" dir="ltr" data-case={caseIndex} onPointerMove={event=>{if(event.pointerType!=="mouse"||reduced)return;const bounds=event.currentTarget.getBoundingClientRect();casePointerXValue.set(event.clientX-bounds.left);casePointerYValue.set(event.clientY-bounds.top);}}>
                <div className="lf-case-image-grid" aria-hidden="true"/>
                <motion.div className="lf-case-spotlight" style={{left:casePointerX,top:casePointerY}} aria-hidden="true"/>
                <motion.div className="lf-case-orbit" animate={reduced?undefined:{rotate:caseIndex*60}} transition={{duration:reduced?0:.8,ease:[.22,1,.36,1]}} aria-hidden="true"><i/></motion.div>
                <AnimatePresence initial={false} mode="sync">
                  <motion.div className="lf-case-pair" key={currentCase.before} initial={reduced?false:{opacity:0,scale:1.025}} animate={{opacity:1,scale:1}} exit={reduced?undefined:{opacity:0,scale:.99}} transition={{duration:reduced?0:.52,ease:[.22,1,.36,1]}}>
                    <img className="lf-before" src={currentCase.before} alt={t.cases.before+" — "+(caseIndex+1)} draggable={false} loading="lazy" decoding="async"/>
                    <div className="lf-after" style={{clipPath:"inset(0 0 0 "+split+"%)"}}><img src={currentCase.after} alt={t.cases.after+" — "+(caseIndex+1)} draggable={false} loading="lazy" decoding="async"/></div>
                  </motion.div>
                </AnimatePresence>
                <motion.div className="lf-case-frame-stamp" key={"stamp-"+caseIndex} initial={reduced?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.4,delay:reduced?0:.12}}>
                  <small>{caseUi.selected}</small>
                  <b>{caseUi.caseLabel} / 0{caseIndex+1}</b>
                </motion.div>
                <motion.span className="lf-case-watermark" key={"number-"+caseIndex} initial={reduced?false:{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.5}} aria-hidden="true">0{caseIndex+1}</motion.span>
                <div className="lf-split" style={{left:split+"%"}}><span><ArrowLeft size={13}/><ArrowRight size={13}/></span></div>
                <small className="lf-before-label">{t.cases.before}</small>
                <small className="lf-after-label">{t.cases.after}</small>
                <input type="range" min="0" max="100" value={split} onChange={e=>setSplit(Number(e.target.value))} aria-valuetext={split+"%"} aria-label={t.cases.drag}/>
              </div>
              <div className="lf-case-controls">
                <span>{t.cases.drag}</span>
                <div className="lf-case-tabs" role="group" aria-label={caseUi.open}>
                  {cases.map((c,i)=><button type="button" key={c.after} className={caseIndex===i?"active":""} aria-pressed={caseIndex===i} onClick={()=>{setCaseIndex(i);setSplit(52);}}>
                    <span className="lf-case-thumb"><img src={c.after} alt="" loading="lazy" decoding="async"/></span>
                    <span className="lf-case-tab-copy"><small>0{i+1}</small><b>{caseUi.caseLabel}</b></span>
                    <i aria-hidden="true"/>
                  </button>)}
                </div>
                <nav aria-label={caseUi.archive}>
                  <button type="button" onClick={prevCase} aria-label={caseUi.previous}><ArrowRight size={16}/></button>
                  <button type="button" onClick={nextCase} aria-label={caseUi.next}><ArrowLeft size={16}/></button>
                </nav>
              </div>
              <small className="lf-results-note">{t.cases.note}</small>
            </div>
          </div>
        </motion.section>

        <motion.section className={"lf-scene lf-finale "+(scene===6?"active":"")} style={{opacity:op6}}>
          <div className="lf-finale-orbit" aria-hidden="true"><i/><i/><i/></div><div className="lf-finale-top"><span>JOELLE / BAGHDAD / IRAQ</span><span>THE END IS A BEGINNING</span></div>
          <div className="lf-finale-copy"><span className="lf-kicker"><i/>{t.contact.eyebrow}</span><h2>{t.contact.title}<br/><em>{t.contact.highlight}</em></h2><p>{t.contact.description}</p><button className="lf-button lf-sand-button" onClick={()=>openBooking(t.appointment.general,"home_contact")}>{t.contact.primary} <ArrowUpLeft size={18}/></button></div>
          <div className="lf-finale-details"><div><span>{t.contact.visit}</span><p><MapPin size={15}/>{t.contact.address}</p><a href={map} target="_blank" rel="noreferrer" onClick={()=>trackJoelleEvent("joelle_map_click",{locale,cta_location:"home_contact"})}>{t.contact.map} <ArrowUpLeft size={14}/></a></div><div><span>{t.contact.call}</span><a href={"tel:"+phone} onClick={()=>trackJoelleEvent("joelle_phone_click",{locale,cta_location:"home_contact"})}>{phoneText}</a></div><div><span>{t.contact.email}</span><a href={"mailto:"+email}>{email}</a></div></div>
          <footer className="lf-footer"><a className="lf-brand" href={getHomePath(locale)}><img src="/joelle/brand/joelle-mark.svg" alt=""/><span><b>JOELLE</b><small>AESTHETIC DENTISTRY</small></span></a><span>CARE, IN BALANCE.</span><small>© JOELLE · BAGHDAD · 2026</small></footer>
        </motion.section>
      </div>
      <motion.div className="lf-film-caption" style={{opacity:captionOpacity}}><span>SCENE 0{scene+1}</span><span>{labels[scene]}</span><span>JOELLE / EXPERIENCE</span></motion.div>
    </section>
    <div className="lf-mobile-dock"><a href={"tel:"+phone} onClick={()=>trackJoelleEvent("joelle_phone_click",{locale,cta_location:"home_mobile_dock"})}><Phone size={15}/>{t.contact.call}</a><button onClick={()=>openBooking(t.appointment.general,"home_mobile_dock")}>{t.contact.primary} <ArrowUpLeft size={15}/></button></div>
    <Appointment locale={locale} open={booking} onClose={closeBooking} initialTreatment={bookingService}/>
  </main>;
}
