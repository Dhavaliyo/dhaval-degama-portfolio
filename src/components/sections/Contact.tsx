"use client";

import { useState } from "react";
import { profile } from "@/data/profile";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div id="contact" className="section-contact flat-spacing">
      <div className="sect-tag text-caption fw-medium effectFade fadeUp no-div">
        <i className="icon icon-send" />
        Contact Dhaval Degama
      </div>
      <h4 className="s-title letter-space--2 split-text effect-blur-fade">
        Have a new project or growth idea? <br className="d-none d-lg-block" />
        Let’s build, design & scale it together. <br className="d-none d-lg-block" />
        Available for Remote Work & Consulting.
      </h4>

      <div className="contact-details-grid d-flex flex-wrap gap-3 my-4">
        <a href={`tel:${profile.phone}`} className="badge bg-dark bg-opacity-10 border border-secondary border-opacity-20 p-3 text-black-72 text-decoration-none d-flex align-items-center gap-2">
          <span>📞</span>
          <div>
            <span className="d-block text-caption text-black-50">Direct Phone / WhatsApp</span>
            <span className="fw-bold">{profile.phone}</span>
          </div>
        </a>

        <a href={`mailto:${profile.email}`} className="badge bg-dark bg-opacity-10 border border-secondary border-opacity-20 p-3 text-black-72 text-decoration-none d-flex align-items-center gap-2">
          <span>✉️</span>
          <div>
            <span className="d-block text-caption text-black-50">Email Address</span>
            <span className="fw-bold">{profile.email}</span>
          </div>
        </a>

        <div className="badge bg-dark bg-opacity-10 border border-secondary border-opacity-20 p-3 text-black-72 d-flex align-items-center gap-2">
          <span>📍</span>
          <div>
            <span className="d-block text-caption text-black-50">Location</span>
            <span className="fw-bold">{profile.location} ({profile.availability})</span>
          </div>
        </div>
      </div>

      <form className="form-contact" id="contactform" onSubmit={handleSubmit} noValidate>
        {submitted && (
          <div className="flat-alert msg-success" style={{ marginBottom: 16 }}>
            Thanks for reaching out! Your message has been sent.
          </div>
        )}
        <div className="form-content effectFade fadeUp no-div">
          <fieldset className="field-ip">
            <input type="text" name="name" id="name" placeholder="Your Name *" required />
          </fieldset>
          <fieldset className="field-ip">
            <input type="email" name="email" id="email" placeholder="Email Address *" required />
          </fieldset>
          <fieldset className="field-ip">
            <input type="text" name="message" id="message" placeholder="Project Details / Goals *" required />
          </fieldset>
        </div>
        <div className="form-action effectFade fadeUp no-div">
          <div className="send-wrap">
            <button type="submit" className="tf-btn animate-btn animate-dark">
              <span className="text-body-3">Send Message</span>
            </button>
          </div>
          <a href={`mailto:${profile.email}`} className="text-body-1 link letter-space--2 text-black-72">
            {profile.email}
          </a>
        </div>
      </form>
    </div>
  );
}
