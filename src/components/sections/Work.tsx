"use client";

import { useState } from "react";
import { works } from "@/data/works";
import Image from "next/image";

const categories = [
  "ALL",
  "WEBSITES",
  "E-COMMERCE",
  "SEO & GROWTH",
  "AI",
  "LANDING PAGES",
  "DIGITAL PRODUCTS",
];

export function Work() {
    const [activeCategory, setActiveCategory] = useState("ALL");

    const filteredWorks = works.filter((w) => {
      if (activeCategory === "ALL") return true;
      const cat = w.category.toUpperCase();
      if (activeCategory === "WEBSITES") return cat === "WEBSITES" || cat === "WEBSITE";
      if (activeCategory === "E-COMMERCE") return cat === "E-COMMERCE";
      if (activeCategory === "SEO & GROWTH") return cat === "SEO & GROWTH";
      if (activeCategory === "AI") return cat === "AI";
      if (activeCategory === "LANDING PAGES") return cat === "LANDING PAGES";
      if (activeCategory === "DIGITAL PRODUCTS") return cat === "DIGITAL PRODUCTS";
      return true;
    });

    return (
        <div id="work" className="section-work flat-spacing">
            <div className="sect-tag text-caption fw-medium">
                <i className="icon icon-high-light" />
                Featured Projects
            </div>

            {/* Category Filter Navigation */}
            <div className="d-flex flex-wrap gap-2 my-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`btn btn-sm ${
                    activeCategory === cat
                      ? "btn-success text-dark fw-bold"
                      : "btn-outline-secondary text-white-72"
                  } rounded-pill px-3 py-1`}
                  style={{
                    fontSize: "0.85rem",
                    transition: "all 0.3s ease",
                    backgroundColor: activeCategory === cat ? "#00de51" : "rgba(255,255,255,0.05)",
                    borderColor: activeCategory === cat ? "#00de51" : "rgba(255,255,255,0.15)",
                    color: activeCategory === cat ? "#000" : "#fff",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="work-list element-sticky">
                {filteredWorks.map((w, i) => (
                    <div className="sticky-item" key={w.id || w.title}>
                        <div className="wg-work">
                            <div className="work-image">
                                <Image
                                    width={700}
                                    height={427}
                                    src={w.image}
                                    alt={w.title}
                                    style={{ width: "100%", height: "auto" }}
                                />
                            </div>
                            <div className="wrap">
                                <div className="work-content">
                                    <div className="w-image">
                                        <Image
                                            width={468}
                                            height={856}
                                            src={w.image}
                                            alt={w.title}
                                            style={{ width: "100%", height: "auto" }}
                                        />
                                    </div>
                                    <div className="content">
                                        <div className="content-top">
                                            <div className="w-logo">
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img
                                                    loading="lazy"
                                                    width={40}
                                                    height={40}
                                                    src={w.logo}
                                                    alt="logo"
                                                />
                                            </div>
                                            <h4 className="w-title letter-space--2 text-white-72">
                                                {w.title}
                                            </h4>
                                            <p className="w-desc text-white-56 text-body-3">
                                                {w.description}
                                            </p>
                                            <div className="w-highlight">
                                                <div className="box-high">
                                                    <p className="text-body-3 text-white-56">
                                                        Year
                                                    </p>
                                                    <p className="text-body-1 text-white-72">
                                                        {w.year}
                                                    </p>
                                                </div>
                                                <div className="box-high">
                                                    <p className="text-body-3 text-white-56">
                                                        Role / Tech
                                                    </p>
                                                    <p className="text-body-1 text-white-72">
                                                        {w.role}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="w-tag-list">
                                                {w.tags.map((tag) => (
                                                    <div
                                                        className="tag"
                                                        key={tag}
                                                    >
                                                        <span className="text-body-3 fw-medium text-white-72">
                                                            {tag}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="content-bottom">
                                            <div className="br-line" />
                                            <div className="group-action">
                                                <a
                                                    href={w.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="tf-btn-action"
                                                    style={{ background: "#00de51", color: "#000", fontWeight: 700 }}
                                                >
                                                    <span className="ic-wrap">
                                                        <i className="icon icon-arrow-right-top" />
                                                    </span>
                                                    <span className="text text-body-3 letter-space--05 fw-medium">
                                                        Live Website ↗
                                                    </span>
                                                    <span className="ic-wrap">
                                                        <i className="icon icon-arrow-right-top" />
                                                    </span>
                                                </a>
                                                <p className="text-white-40">
                                                    <span className="text-white-72">
                                                        {String(i + 1).padStart(
                                                            2,
                                                            "0",
                                                        )}
                                                    </span>{" "}
                                                    /{" "}
                                                    {String(
                                                        filteredWorks.length,
                                                    ).padStart(2, "0")}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
