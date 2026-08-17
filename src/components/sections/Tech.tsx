import { ImageSwitch } from "@/components/ImageSwitch";
import { techStack } from "@/data/tech";

export function Tech() {
    return (
        <div id="tech" className="section-tech-stack flat-spacing">
            <div className="sect-tag text-caption fw-medium effectFade fadeUp no-div">
                <i className="icon icon-tech-stack" />
                Tech Stack
            </div>
            <h4 className="s-title letter-space--2 text-black-72 split-text effect-blur-fade">
                See how my expertise with these{" "}
                <br className="d-none d-sm-block" /> tools drives better results
            </h4>
            <ul className="tech-list">
                {techStack.map((t, i) => (
                    <li key={i} className="wg-tech">
                        <div className="tech-infor effectFade fadeUp no-div">
                            <div className="tech_image d-flex align-items-center justify-content-center" style={{ fontSize: "20px", background: "rgba(255, 119, 0, 0.12)", border: "1px solid rgba(255, 170, 0, 0.3)", borderRadius: "12px", width: "44px", height: "44px" }}>
                                <span>{t.icon}</span>
                            </div>
                            <div className="tech_info">
                                <p className="info__name fw-medium text-black-72">
                                    {t.name}
                                </p>
                                <p className="info__duty text-black-56 text-body-3">
                                    {t.duty}
                                </p>
                            </div>
                        </div>
                        <div className="tech-progress">
                            <div
                                className="progress-line"
                                data-progress={t.progress}
                            >
                                <p className="progress-num text-caption">
                                    <span className="counter">
                                        <span
                                            className="number"
                                            data-speed="1500"
                                            data-to={t.progress}
                                        >
                                            10
                                        </span>
                                        %
                                    </span>
                                </p>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
