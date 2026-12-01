"use client";

import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpLeft,
  Mail,
  MapPin,
  Phone,
  Sparkles
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { siteContent } from "@/lib/content";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function NoqtaClosingExperience({
  onBook
}: {
  onBook: () => void;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section className="signature-close" id="contact">
        <div className="signature-grain" aria-hidden="true" />
        <div className="signature-orbit signature-orbit-one" aria-hidden="true" />
        <div className="signature-orbit signature-orbit-two" aria-hidden="true" />

        <div className="container signature-hero">
          <motion.div
            className="signature-copy"
            initial={reduceMotion ? false : { opacity: 0, y: 35, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: reduceMotion ? 0 : 0.9, ease }}
          >
            <span className="signature-kicker">
              <i />
              JOELLE · THE ART OF A SMILE
            </span>
            <h2>
              كل ابتسامة
              <span className="signature-headline-second">
                تبدأ من <em>نقطة</em>
                <b className="signature-headline-dot" />
              </span>
            </h2>
            <p>
              ابتسامتك المثالية تبدأ من هنا. خذ الخطوة الأولى، ودعنا نرسم معك
              بداية جديدة لابتسامتك.
            </p>
            <div className="signature-actions">
              <button className="signature-primary" onClick={onBook}>
                ابدأ رحلتك <ArrowUpLeft size={18} />
              </button>
              <a className="signature-call" href={"tel:" + siteContent.contact.phone}>
                <span><Phone size={16} /></span>
                <b>{siteContent.contact.phone}</b>
              </a>
            </div>
          </motion.div>

          <div className="signature-art" aria-hidden="true">
            <div className="signature-art-index">01 <span>/</span> A NEW BEGINNING</div>
            <svg viewBox="0 0 700 560" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="signature-line" x1="75" y1="430" x2="615" y2="145" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#C8A46A" />
                  <stop offset=".52" stopColor="#E6D5B3" />
                  <stop offset="1" stopColor="#287C82" />
                </linearGradient>
                <radialGradient id="signature-glow">
                  <stop stopColor="#C8A46A" stopOpacity=".32" />
                  <stop offset="1" stopColor="#C8A46A" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="94" cy="420" r="88" fill="url(#signature-glow)" />
              <motion.path
                d="M94 420 C 190 520, 356 500, 466 350 C 520 276, 558 207, 624 146"
                stroke="url(#signature-line)"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: reduceMotion ? 0 : 1.7, delay: .15, ease }}
              />
              <motion.path
                d="M94 420 C 198 484, 342 465, 452 332"
                stroke="white"
                strokeOpacity=".22"
                strokeWidth="1"
                strokeLinecap="round"
                initial={reduceMotion ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: reduceMotion ? 0 : 1.4, delay: .3, ease }}
              />
              <motion.circle
                cx="94"
                cy="420"
                r="11"
                fill="#C8A46A"
                initial={reduceMotion ? false : { scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: reduceMotion ? 0 : .45, delay: .1, ease }}
              />
              <motion.circle
                cx="94"
                cy="420"
                r="26"
                stroke="#C8A46A"
                strokeOpacity=".62"
                strokeWidth="1"
                initial={reduceMotion ? false : { scale: .35, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: reduceMotion ? 0 : .8, delay: .2, ease }}
              />
              <motion.circle
                cx="624"
                cy="146"
                r="5"
                fill="#287C82"
                initial={reduceMotion ? false : { scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: reduceMotion ? 0 : .4, delay: 1.4, ease }}
              />
              <path d="M524 116 L624 146 L594 246" stroke="white" strokeOpacity=".2" strokeWidth="1" />
              <path d="M560 116 L624 146" stroke="#C8A46A" strokeOpacity=".7" strokeWidth="1" />
            </svg>
            <div className="signature-art-caption">
              <span>THE FIRST POINT</span>
              <i />
              <span>YOUR SMILE JOURNEY</span>
            </div>
            <div className="signature-art-stamp">
              <Sparkles size={15} />
              <span>DESIGNED AROUND YOU</span>
            </div>
          </div>
        </div>

        <div className="container signature-steps">
          <div className="signature-step">
            <span>01</span>
            <b>نسمعك</b>
            <i>نفهم ما تطمح إليه</i>
          </div>
          <div className="signature-step-line" />
          <div className="signature-step">
            <span>02</span>
            <b>نخطط</b>
            <i>نختار بداية تناسبك</i>
          </div>
          <div className="signature-step-line" />
          <div className="signature-step">
            <span>03</span>
            <b>تبتسم</b>
            <i>وتبدأ حكاية جديدة</i>
          </div>
          <div className="signature-step-end">
            <ArrowDownLeft size={19} />
          </div>
        </div>
      </section>

      <footer className="signature-footer">
        <div className="container signature-footer-main">
          <div className="signature-footer-brand">
            <a className="signature-wordmark" href="#home" aria-label="JOELLE home">
              <img
                src="https://joellesc.iq/wp-content/uploads/2024/08/cropped-image_2024-08-21_122131552.png"
                alt=""
              />
              <span>joelle<b>.</b></span>
            </a>
            <p>مركز جويل التخصصي لطب وتجميل الأسنان</p>
            <span className="signature-footer-note">A BETTER SMILE. A NEW BEGINNING.</span>
          </div>

          <div className="signature-footer-contact">
            <span className="signature-footer-label">FIND YOUR WAY TO JOELLE</span>
            <a href={siteContent.contact.map} target="_blank" rel="noreferrer">
              <MapPin size={16} />
              <span>{siteContent.contact.address}</span>
              <ArrowUpLeft size={14} />
            </a>
            <a href={"mailto:" + siteContent.contact.email}>
              <Mail size={16} />
              <span>{siteContent.contact.email}</span>
              <ArrowUpLeft size={14} />
            </a>
            <a href={"tel:" + siteContent.contact.phone}>
              <Phone size={16} />
              <span>+964 {siteContent.contact.phone.replace(/^0/, "")}</span>
              <ArrowUpLeft size={14} />
            </a>
          </div>

          <div className="signature-footer-nav">
            <span className="signature-footer-label">EXPLORE</span>
            <a href="#services">الخدمات</a>
            <a href="#cases">قبل وبعد</a>
            <a href="#journal">المقالات الطبية</a>
            <button onClick={onBook}>احجز موعدك <ArrowLeft size={15} /></button>
          </div>
        </div>

        <div className="container signature-footer-bottom">
          <span>© مركز جويل التخصصي 2026 · جميع الحقوق محفوظة</span>
          <a href="https://visiono-iq.com/" target="_blank" rel="noreferrer">Power By Visiono IQ</a>
          <span className="signature-footer-coordinate">JOELLE · SMILE CARE</span>
        </div>
      </footer>
    </>
  );
}
