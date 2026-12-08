import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiPhoneIncoming, FiPhoneOutgoing, FiInfo, FiArrowRight, FiX, FiCheck } from "react-icons/fi";
import logo from "../assets/Aionionlogo.png";
import "./InvestorWelcomePopup.css";

const numbers = [
  {
    label: "Calls to Aionion Capital",
    number: "92402 62108",
    tel: "+919240262108",
    note: "Call this number to reach your Relationship Manager, Dealing Desk or Client Care.",
    Icon: FiPhoneOutgoing,
    tone: "blue",
  },
  {
    label: "Calls from Aionion Capital",
    number: "1600 308 858",
    tel: "1600308858",
    note: "Your Relationship Manager will call you from this number.",
    Icon: FiPhoneIncoming,
    tone: "pink",
  },
];

export default function InvestorWelcomePopup() {
  const [open, setOpen] = useState(true);
  const dialogRef = useRef(null);
  const dismiss = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") { event.preventDefault(); dismiss(); }
      if (event.key === "Tab") {
        const focusables = dialogRef.current.querySelectorAll("button, a[href]");
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", onKeyDown); previousFocus?.focus(); };
  }, [open]);

  if (!open) return null;
  return createPortal(<div className="investor-welcome-overlay">
    <section ref={dialogRef} className="investor-welcome-dialog" tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="investor-welcome-title" aria-describedby="investor-welcome-subtitle">
      <button className="investor-welcome-close" onClick={dismiss} aria-label="Close notification"><FiX /></button>
      <img className="investor-welcome-logo" src={logo} alt="Aionion Capital" />
      <span className="investor-welcome-badge">Important Update</span>
      <h2 id="investor-welcome-title">New Official <span className="investor-welcome-gradient">Calling Numbers</span></h2>
      <p id="investor-welcome-subtitle" className="investor-welcome-subtitle">Stay connected with Aionion Capital through our new official numbers.</p>

      <div className="investor-welcome-cards">
        {numbers.map(({ label, number, tel, note, Icon, tone }) => (
          <div key={tel} className={`investor-welcome-card investor-welcome-card-${tone}`}>
            <span className="investor-welcome-icon"><Icon /></span>
            <div className="investor-welcome-card-body">
              <p className="investor-welcome-card-label">{label}</p>
              <a className="investor-welcome-number" href={`tel:${tel}`}>{number}</a>
              <p className="investor-welcome-card-note">{note}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="investor-welcome-notice"><FiInfo />Please save both numbers and always call us from your registered mobile number.</p>

      <button className="investor-welcome-confirm" onClick={dismiss}>Got it<FiArrowRight /></button>
      <p className="investor-welcome-footer"><span><FiCheck /></span>New Numbers. Same Trusted Relationship.</p>
    </section>
  </div>, document.body);
}
