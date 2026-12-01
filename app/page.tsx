"use client";

import { useState } from "react";
import { ArrowUpLeft, Menu, X, Instagram, Facebook, Youtube, Music2, MapPin, Phone } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import JoelleAyadExperience from "@/components/JoelleAyadExperience";
import { siteContent } from "@/lib/content";

function BookingModal({
  open,
  onClose
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [notice, setNotice] = useState(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            className="booking-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.32 }}
          >
            <button className="modal-close" onClick={onClose} aria-label="إغلاق">
              <X size={19} />
            </button>
            <span className="eyebrow">JOELLE · APPOINTMENT</span>
            <h2 id="booking-title">Book Dental Appointment</h2>
            <p>Schedule your consultation with our dental specialists.</p>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setNotice(true);
              }}
            >
              <label>
                Full Name
                <input name="name" type="text" placeholder="Full Name" required />
              </label>
              <label>
                Phone Number
                <input name="phone" type="tel" placeholder="Phone Number" required />
              </label>
              <label>
                Preferred Treatment
                <select name="treatment" defaultValue="Cosmetic Dentistry">
                  <option>Cosmetic Dentistry</option>
                  <option>Teeth Whitening</option>
                  <option>Invisalign</option>
                  <option>Dental Implants</option>
                  <option>General Checkup</option>
                </select>
              </label>
              <button className="button button-primary button-full" type="submit">
                Confirm Booking Request <ArrowUpLeft size={17} />
              </button>
              {notice && (
                <p className="form-note" role="status">
                  This preview form is not connected to the booking system yet. Please call
                  {" "}{siteContent.contact.phone}{" "}to arrange an appointment.
                </p>
              )}
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "عن جويل", href: "#about" },
    { label: "خدماتنا", href: "#services" },
    { label: "التقنيات", href: "#technology" },
    { label: "الطبيب", href: "#doctor" },
    { label: "تجربة المركز", href: "#experience" },
    { label: "قبل وبعد", href: "#cases" },
    { label: "تجارب المراجعين", href: "#stories" },
    { label: "المقالات", href: "#journal" },
    { label: "تواصل", href: "#contact" }
  ];

  return (
    <div className="joelle-film-site">
      <div className="joelle-utility-bar">
        <div className="container joelle-utility-inner">
          <div className="joelle-utility-details">
            <span><MapPin size={13} /> بغداد · المنصور</span>
            <a href={`tel:${siteContent.contact.phone}`}><Phone size={13} /> {siteContent.contact.phone}</a>
          </div>
          <div className="joelle-social-links" aria-label="حسابات مركز جويل">
            <a href="https://www.instagram.com/joelle.dantal/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={14} /></a>
            <a href="https://www.facebook.com/joelle.dantal" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={14} /></a>
            <a href="https://www.tiktok.com/@zaidjamal1988" target="_blank" rel="noreferrer" aria-label="TikTok"><Music2 size={14} /></a>
            <a href="https://www.youtube.com/@Dr_Zaid_Jamal11" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={14} /></a>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#home" aria-label="Joelle home">
            <img
              src="/joelle/brand/joelle-mark.svg"
              alt=""
            />
            <span>
              <strong>joelle</strong>
              <small>مركز جويل التخصصي لطب وتجميل الأسنان</small>
            </span>
          </a>

          <button
            className="mobile-menu-button"
            aria-label="فتح القائمة"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((value) => !value)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>

          <nav className={mobileMenuOpen ? "main-nav is-open" : "main-nav"}>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            className="button button-primary header-book"
            onClick={() => setBookingOpen(true)}
          >
            احجز موعدك <ArrowUpLeft size={17} />
          </button>
        </div>
      </header>

      <JoelleAyadExperience onBook={() => setBookingOpen(true)} />
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
