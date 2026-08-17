import { ImageSwitch } from "@/components/ImageSwitch";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <div id="footer" className="tf-footer flat-spacing">
      <div className="block-quote effectFade fadeUp no-div">
        <h5 className="quote-text font-3 fw-normal text-black-72">
          <span className="text-black-56">“</span>
          Build it. Design it. Optimize it. Market it. Grow it.
          <span className="text-black-56">”</span>
        </h5>
        <p className="quote-author font-3 text-black-56 h6 text-end">— Dhaval Degama</p>
      </div>
      <div className="br-line" />

      <div className="row my-4 align-items-center">
        <div className="col-12 col-md-6 mb-3 mb-md-0">
          <h2
            className="fw-extrabold letter-space--2 m-0"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 900,
              background: "linear-gradient(135deg, #ffffff 0%, #00de51 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-2px",
            }}
          >
            {profile.fullName}
          </h2>
          <p className="text-white-72 mb-1 fw-medium">{profile.duty}</p>
          <p className="text-white-56 text-body-3 mb-0">📍 {profile.location} ({profile.availability})</p>
        </div>
        <div className="col-12 col-md-6 text-md-end">
          <p className="text-white-72 mb-1">
            <strong>Email:</strong> <a href={`mailto:${profile.email}`} className="text-success text-decoration-none">{profile.email}</a>
          </p>
          <p className="text-white-72 mb-2">
            <strong>Phone:</strong> <a href={`tel:${profile.phone}`} className="text-success text-decoration-none">{profile.phone}</a>
          </p>
          <div className="d-flex gap-3 justify-content-md-end">
            <a href="https://github.com/Dhavaliyo/Dhavaliyo" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-success rounded-pill px-3">
              GitHub ↗
            </a>
            <a href="https://www.linkedin.com/in/dhaval-degama-%E2%9C%A8-837a32291/" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-success rounded-pill px-3">
              LinkedIn ↗
            </a>
            <a href="https://www.instagram.com/blogging_with_dhaval/" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-success rounded-pill px-3">
              Instagram ↗
            </a>
          </div>
        </div>
      </div>

      <div className="foot-bottom d-flex align-items-center justify-content-between flex-wrap gap-2 pt-3 border-top border-secondary border-opacity-10">
        <p className="text-nocopy text-black-56 effectFade fadeUp no-div mb-0">
          © 2026 Dhaval Degama. All rights reserved.
        </p>
        <a href="#home" className="f-logo effectFade fadeZoom">
          <div className="logo">
            <ImageSwitch
              light="/assets/images/logo/logo.svg"
              dark="/assets/images/logo/logo-2.svg"
              width={32}
              height={32}
            />
          </div>
        </a>
      </div>
    </div>
  );
}
