"use client";

import { useState } from "react";
import { ArrowUpLeft, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import NoqtaFilmExperience from "@/components/NoqtaFilmExperience";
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
    { label: "الرئيسية", href: "#film-anchor-0" },
    { label: "الخدمات", href: "#film-anchor-3" },
    { label: "الحالات", href: "#film-anchor-4" },
    { label: "الأطباء", href: "#film-anchor-6" },
    { label: "التقنية", href: "#film-anchor-7" },
    { label: "المقالات", href: "#film-anchor-8" },
    { label: "تواصل معنا", href: "#film-anchor-9" }
  ];

  return (
    <main className="joelle-film-site">
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#film-anchor-0" aria-label="Joelle home">
            <img
              src="https://joellesc.iq/wp-content/uploads/2024/08/cropped-image_2024-08-21_122131552.png"
              alt=""
            />
            <span>
              <strong>joelle</strong>
              <small>مركز جويل التخصصي</small>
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

      <NoqtaFilmExperience onBook={() => setBookingOpen(true)} />
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </main>
  );
}
