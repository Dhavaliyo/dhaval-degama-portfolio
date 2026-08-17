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
      <div className="foot-inner d-flex align-items-center justify-content-between my-4">
        <div className="effectFade fadeUp no-div">
          <h2
            className="fw-extrabold letter-space--2 m-0"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.8rem)",
              fontWeight: 900,
              background: "linear-gradient(135deg, #ffffff 0%, #ffaa00 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-2px",
            }}
          >
            DHAVAL DEGAMA
          </h2>
        </div>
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
      <div className="foot-bottom d-flex align-items-center justify-content-between flex-wrap gap-2">
        <p className="text-nocopy text-black-56 effectFade fadeUp no-div mb-0">
          All rights reserved <br />© 2026 Dhaval Degama Portfolio
        </p>
        <div className="effectFade fadeUp no-div">
          <h3
            className="fw-bold letter-space--2 m-0 opacity-75"
            style={{
              fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
              letterSpacing: "-1px",
              color: "#ffffff",
            }}
          >
            PORTFOLIO
          </h3>
        </div>
      </div>
    </div>
  );
}
