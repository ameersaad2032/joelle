"use client";

import { useEffect } from "react";
import { ArrowUpRight, Check, MapPin, Phone, ShieldCheck, Stethoscope } from "lucide-react";
import { getHomePath, getServicePath, localeCopy, type Locale, type ServiceSlug, serviceSlugs } from "@/lib/joelle-locales";

const phone = "+9647864489988";
const phoneDisplay = "0786 448 9988";
const email = "dr-zain.jamal@joellesc.iq";
const map = "https://maps.app.goo.gl/YuN22yhGQP3rZBz88";

export default function ServiceDetailPage({ locale, slug }: { locale: Locale; slug: ServiceSlug }) {
  const t = localeCopy[locale];
  useEffect(() => {
    document.documentElement.lang = locale === "ku" ? "ckb" : locale;
    document.documentElement.dir = localeCopy[locale].dir;
    return () => { document.documentElement.lang = "ar"; document.documentElement.dir = "rtl"; };
  }, [locale]);
  const service = t.services.find((item) => item.slug === slug);
  if (!service) return null;
  const otherServices = t.services.filter((item) => item.slug !== slug);
  const message = locale === "en"
    ? "Hello JOELLE, I would like to ask about " + service.title + " and arrange a consultation."
    : locale === "ku"
      ? "سڵاو ناوەندی جوێل، دەمەوێت دەربارەی " + service.title + " پرسیار بکەم و کاتێک بۆ ڕاوێژ ڕێکبخەم."
      : "مرحباً مركز جويل، أرغب بالاستفسار عن " + service.title + " وتنسيق موعد استشارة.";
  const waLink = "https://wa.me/9647864489988?text=" + encodeURIComponent(message);

  return <main className={"joelle-experience jl-site jl-service-page jl-" + locale} dir={t.dir} lang={locale === "ku" ? "ckb" : locale}>
    <header className="jl-header jl-service-header">
      <div className="jl-header-inner">
        <a className="jl-brand" href={getHomePath(locale)} aria-label="JOELLE home"><img src="/joelle/brand/joelle-mark.svg" alt="" /><span><strong>JOELLE</strong><small>AESTHETIC DENTISTRY</small></span></a>
        <nav className="jl-service-nav">
          <a href={getHomePath(locale) + "#services"}>{t.serviceDetail.breadcrumbServices}</a>
          <div className="jl-languages">
            {(["ar", "en", "ku"] as Locale[]).map((code) => <a lang={code === "ku" ? "ckb" : code} key={code} href={getServicePath(code, slug)} className={locale === code ? "is-current" : ""}>{code === "ar" ? "عربي" : code === "en" ? "EN" : "کوردی"}</a>)}
          </div>
        </nav>
        <a className="jl-button jl-button-outline" href={waLink}>{t.serviceDetail.book} <ArrowUpRight size={16} /></a>
      </div>
    </header>

    <section className="jl-service-hero">
      <div className="jl-container">
        <div className="jl-breadcrumb"><a href={getHomePath(locale)}>{t.serviceDetail.breadcrumbHome}</a><span>/</span><a href={getHomePath(locale) + "#services"}>{t.serviceDetail.breadcrumbServices}</a><span>/</span><strong>{service.title}</strong></div>
        <div className="jl-service-hero-grid">
          <div className="jl-service-hero-copy">
            <span className="jl-eyebrow">{t.serviceDetail.eyebrow} / {service.en}</span>
            <span className="jl-service-number">{service.number}</span>
            <h1>{service.title}</h1>
            <p>{service.overview}</p>
            <a className="jl-button jl-button-dark" href={waLink}>{t.serviceDetail.book} <ArrowUpRight size={17} /></a>
            <small>{t.serviceDetail.note}</small>
          </div>
          <div className="jl-service-hero-image"><img src={service.image} alt={service.title} /><span>JOELLE / SPECIALIZED CARE</span></div>
        </div>
      </div>
    </section>

    <section className="jl-section jl-service-understanding">
      <div className="jl-container">
        <div className="jl-section-intro"><span className="jl-section-number">01</span><div><span className="jl-eyebrow">THE CONSULTATION</span><h2>{t.serviceDetail.pointsTitle}</h2></div></div>
        <div className="jl-detail-points">{t.serviceDetail.points.map((point, index) => <article key={point.title}><span>0{index + 1}</span>{index === 0 ? <Stethoscope /> : index === 1 ? <ShieldCheck /> : <Check />}<h3>{point.title}</h3><p>{service.focus[index] || point.description}</p></article>)}</div>
      </div>
    </section>

    <section className="jl-section jl-service-journey">
      <div className="jl-container">
        <div className="jl-section-intro"><span className="jl-section-number">02</span><div><span className="jl-eyebrow">YOUR NEXT STEPS</span><h2>{t.serviceDetail.stepsTitle}</h2></div></div>
        <div className="jl-service-steps">{t.serviceDetail.steps.map((step, index) => <article key={step.title}><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.description}</p></article>)}</div>
        <p className="jl-service-note"><ShieldCheck size={18} />{t.serviceDetail.note}</p>
      </div>
    </section>

    <section className="jl-section jl-service-faq">
      <div className="jl-container">
        <div className="jl-section-intro"><span className="jl-section-number">03</span><div><span className="jl-eyebrow">GOOD TO KNOW</span><h2>{t.serviceDetail.faqTitle}</h2></div></div>
        <div className="jl-service-faq-grid">{t.serviceDetail.faq.map((item, index) => <article key={item.question}><span>0{index + 1}</span><h3>{item.question}</h3><p>{item.answer}</p></article>)}</div>
      </div>
    </section>

    <section className="jl-section jl-other-services">
      <div className="jl-container">
        <div className="jl-section-intro"><span className="jl-section-number">04</span><div><span className="jl-eyebrow">EXPLORE JOELLE</span><h2>{t.serviceDetail.otherServices}</h2></div></div>
        <div className="jl-other-grid">{otherServices.map((item) => <a href={getServicePath(locale, item.slug)} key={item.slug}><span>{item.number}</span><strong>{item.title}</strong><small>{item.en}</small><ArrowUpRight size={17} /></a>)}</div>
      </div>
    </section>

    <section className="jl-contact jl-service-contact">
      <div className="jl-container jl-contact-grid">
        <div><span className="jl-eyebrow jl-eyebrow-light">{t.contact.eyebrow}</span><h2>{t.contact.title}<br /><em>{t.contact.highlight}</em></h2><p>{t.contact.description}</p><div className="jl-contact-actions"><a className="jl-button jl-button-sand" href={waLink}>{t.serviceDetail.book} <ArrowUpRight size={17} /></a><a href={"tel:" + phone}><Phone size={16} /> {phoneDisplay}</a></div></div>
        <div className="jl-contact-details"><div><span>{t.contact.visit}</span><p><MapPin size={16} />{t.contact.address}</p><a href={map} target="_blank" rel="noreferrer">{t.contact.map} <ArrowUpRight size={15} /></a></div><div><span>{t.contact.call}</span><a href={"tel:" + phone}>{phoneDisplay}</a></div><div><span>{t.contact.email}</span><a href={"mailto:" + email}>{email}</a></div></div>
      </div>
    </section>

    <footer className="jl-footer"><div className="jl-container jl-footer-inner"><a className="jl-brand" href={getHomePath(locale)}><img src="/joelle/brand/joelle-mark.svg" alt="" /><span><strong>JOELLE</strong><small>AESTHETIC DENTISTRY</small></span></a><a href={getHomePath(locale)}>{t.serviceDetail.back} <ArrowUpRight size={15} /></a><small>© JOELLE · BAGHDAD · 2026</small></div></footer>
  </main>;
}

export function serviceStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}
