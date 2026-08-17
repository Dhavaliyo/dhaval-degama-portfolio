import { profile } from "@/data/profile";
import { awards } from "@/data/awards";

export function About() {
  const workflowSteps = [
    "Idea 💡",
    "Design 🎨",
    "Development 💻",
    "Content ✍️",
    "SEO 📈",
    "Social Media 📱",
    "Lead Gen 🎯",
    "Growth 🚀",
  ];

  const aiAcceleratorItems = [
    "Website Development & Vibe Coding",
    "3D Web Interactive Experiences",
    "High-Impact Content & Graphic Design",
    "Video Production & AI Avatars",
    "Social Media & Workflow Automation",
  ];

  return (
    <div id="about" className="section-about flat-spacing">
      <div className="sect-tag text-caption fw-medium effectFade fadeUp no-div">
        <i className="icon icon-user-circle" />
        About Dhaval Degama
      </div>

      <h4 className="s-title letter-space--2 text-black-72 split-text effect-blur-fade mb-3">
        {profile.professionalIdentity}
      </h4>

      <p className="s-desc text-black-56 scrolling-effect effectTop mb-4" style={{ lineHeight: "1.7" }}>
        {profile.shortBio}
      </p>

      {/* Workspace Visual Showcase */}
      <div className="workspace-card my-4 overflow-hidden rounded-4 border border-secondary border-opacity-10 position-relative shadow-sm">
        <img
          src={profile.workspaceImage}
          alt="Dhaval Degama Studio Setup"
          style={{ width: "100%", maxHeight: "360px", objectFit: "cover", display: "block" }}
        />
        <div
          className="p-3 position-absolute bottom-0 start-0 end-0"
          style={{
            background: "linear-gradient(to top, rgba(10,12,16,0.92), rgba(10,12,16,0))",
            color: "#fff",
          }}
        >
          <span className="badge bg-warning text-dark fw-bold mb-1">FOCUS • BUILD • GROW • REPEAT</span>
          <p className="mb-0 text-white fw-medium text-caption" style={{ opacity: 0.9 }}>
            Dhaval Degama Studio Setup & Creative Workspace
          </p>
        </div>
      </div>

      {/* Core Strength & Workflow */}
      <div className="p-4 rounded-4 bg-dark bg-opacity-10 my-4 border border-secondary border-opacity-10">
        <h5 className="h5 text-black-72 mb-2 fw-bold">My Core Strength</h5>
        <p className="text-black-56 text-body-3 mb-3">
          I don’t just build websites. I build <strong>complete digital experiences</strong>. Connecting development, design, content, marketing, and SEO into one seamless growth machine.
        </p>

        <div className="d-flex flex-wrap gap-2 align-items-center mt-2">
          {workflowSteps.map((step, idx) => (
            <span
              key={step}
              className="workflow-pill d-inline-flex align-items-center gap-1 py-2 px-3 rounded-pill text-body-3 fw-medium"
            >
              <span>{step}</span>
              {idx < workflowSteps.length - 1 && <span className="ms-1 text-warning">→</span>}
            </span>
          ))}
        </div>
      </div>

      {/* AI + Technology Section */}
      <div className="p-4 rounded-4 bg-dark bg-opacity-10 my-4 border border-secondary border-opacity-10">
        <div className="d-flex align-items-center gap-2 mb-2">
          <span className="fs-4">🤖</span>
          <h5 className="h5 text-black-72 mb-0 fw-bold">AI + Technology Partnership</h5>
        </div>
        <p className="text-black-56 text-body-3 mb-3">
          One of my strongest areas is using AI as a practical creative and development partner. Rather than simply generating content, I combine <strong>AI + human creativity + technical execution</strong> to deliver work that is both visually strong and practically useful.
        </p>

        <ul className="list-unstyled mb-0 row g-2">
          {aiAcceleratorItems.map((item) => (
            <li key={item} className="col-12 col-md-6 text-black-72 text-body-3 d-flex align-items-center gap-2">
              <span className="text-success">✓</span> {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Milestones & Achievements List */}
      <div className="mt-4">
        <h5 className="h5 text-black-72 mb-3 fw-bold">Milestones & Achievements</h5>
        <ul className="award-list">
          {awards.map((a) => (
            <li className="award-item hover-cursor-img" key={a.name + a.year}>
              <div className="left">
                <h6 className="award_name letter-space--2 text-black-72">{a.name}</h6>
                <p className="award_desc text-black-56">{a.publisher}</p>
              </div>
              <h6 className="award_year text-black-72">{a.year}</h6>
              <div className="award_img hover-image">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" width={158} height={224} src={a.image} alt={a.name} />
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Languages */}
      <div className="d-flex align-items-center gap-3 mt-4 text-black-72 text-body-3">
        <span className="fw-bold">Languages:</span>
        <span className="badge bg-secondary bg-opacity-10 text-black-72 px-3 py-2">English</span>
        <span className="badge bg-secondary bg-opacity-10 text-black-72 px-3 py-2">Hindi</span>
        <span className="badge bg-secondary bg-opacity-10 text-black-72 px-3 py-2">Gujarati</span>
      </div>
    </div>
  );
}
