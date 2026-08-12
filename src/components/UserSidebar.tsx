import Image from "next/image";
import { ImageSwitch } from "./ImageSwitch";
import { profile } from "@/data/profile";

type UserSidebarProps = {
    variant?: "v1" | "v2" | "v3";
};

export function UserSidebar({ variant = "v1" }: UserSidebarProps) {
    const showMetaLeft = variant !== "v2";
    const dotIsInline = variant === "v2";
    return (
        <div className="sidebar-user">
            <div className="wrap">
                <div className="user-image">
                    <div className="image">
      
                          {/* <Image
                           width={468}
                            height={856}
                            src="/assets/images/avatar/avatar.png"
                            alt="Avatar"
                             priority
                          /> */}
                      
                        <img
                            width={468}
                            height={856}
                            src={profile.avatarImage}
                            alt={profile.fullName}
                            style={{ objectFit: "cover", width: "100%", height: "100%", borderRadius: "inherit" }}
                        />
                    </div>
              
                    {showMetaLeft && (
                        <div className="meta-left d-none d-sm-block">
                            <div className="bg-item-svg">
                                <ImageSwitch
                                    light="/assets/images/item/vector-user.svg"
                                    dark="/assets/images/item/vector-user_dark.svg"
                                    width={32}
                                    height={227}
                                />
                            </div>
                            <p className="avaiable-dot vertical text-body-3 text-black-72 fw-medium">
                                <span className="text-vertical">
                                    {profile.availability}
                                </span>
                                <span className="dot" />
                            </p>
                        </div>
                    )}
                </div>
                <div className="user-logo d-none d-lg-block">
                    <ImageSwitch
                        light="/assets/images/logo/logo.svg"
                        dark="/assets/images/logo/logo-2.svg"
                        width={40}
                        height={40}
                    />
                </div>
                <ul className="tf-social-icon-2 user-social d-grid">
                    <li>
                        <a href={`mailto:${profile.email}`} aria-label="Email" title={profile.email}>
                            <i className="icon icon-linkin" />
                        </a>
                    </li>
                    <li>
                        <a href={`tel:${profile.phone}`} aria-label="Phone" title={profile.phone}>
                            <i className="icon icon-x" />
                        </a>
                    </li>
                </ul>
                <div className="user-info">
                    <p
                        className={
                            dotIsInline
                                ? "avaiable-dot text-body-3 text-white-72 fw-medium"
                                : "avaiable-dot text-body-3 fw-medium d-sm-none"
                        }
                    >
                        <span className="dot" />
                        <span>{profile.availability}</span>
                    </p>
                    <h5 className="greeting letter-space--2 text-white animationtext clip">
                        Hey, I’m{" "}
                        <span className="cd-words-wrapper">
                            {profile.rotatingNames.map((name, i) => (
                                <span
                                    key={name}
                                    className={`item-text ${i === 0 ? "is-visible" : "is-hidden"}`}
                                >
                                    {name}
                                </span>
                            ))}
                        </span>
                    </h5>
                    <p className="introduce text-white-56 letter-space--05 text-body-3 mb-2">
                        {profile.duty}
                    </p>
                    <div className="contact-quick-meta mb-2" style={{ fontSize: "13px", opacity: 0.85, color: "#fff" }}>
                      <div>📍 {profile.location}</div>
                      <div>✉️ {profile.email}</div>
                      <div>📞 {profile.phone}</div>
                    </div>
                    <div className="br-line" />
                    <div className="action-group">
                        <a href="#contact" className="tf-btn-action">
                            <span className="ic-wrap">
                                <i className="icon icon-arrow-right-top" />
                            </span>
                            <span className="text text-body-3 letter-space--05 fw-medium">
                                Let’s talk
                            </span>
                            <span className="ic-wrap">
                                <i className="icon icon-arrow-right-top" />
                            </span>
                        </a>
                        <a href={profile.resumeCardImage} target="_blank" rel="noopener noreferrer" className="action-down">
                            <i className="icon icon-download" />
                            <span className="text-body-3">View Resume</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
