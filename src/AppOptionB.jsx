import React, { useCallback, useEffect, useRef, useState } from "react";
import { links, siteContent } from "./content-option-b.js?v=23";

const localeStorageKey = "shawn-portfolio:locale:v1";

function useHorizontalRail(cardSelector, fallbackRatio = 0.82) {
  const railRef = useRef(null);
  const [railState, setRailState] = useState({ canPrevious: false, canNext: false });

  const updateRailState = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
    const nextState = {
      canPrevious: rail.scrollLeft > 2,
      canNext: rail.scrollLeft < maxScroll - 2,
    };
    setRailState((current) => (
      current.canPrevious === nextState.canPrevious && current.canNext === nextState.canNext
        ? current
        : nextState
    ));
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return undefined;
    const resizeObserver = new ResizeObserver(updateRailState);
    resizeObserver.observe(rail);
    rail.addEventListener("scroll", updateRailState, { passive: true });
    window.addEventListener("resize", updateRailState);
    updateRailState();
    return () => {
      resizeObserver.disconnect();
      rail.removeEventListener("scroll", updateRailState);
      window.removeEventListener("resize", updateRailState);
    };
  }, [updateRailState]);

  const moveRail = useCallback((direction) => {
    const rail = railRef.current;
    if (!rail) return;
    const firstCard = rail.querySelector(cardSelector);
    const gap = Number.parseFloat(window.getComputedStyle(rail).columnGap) || 18;
    const distance = firstCard ? firstCard.getBoundingClientRect().width + gap : rail.clientWidth * fallbackRatio;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({ left: direction * distance, behavior: reducedMotion ? "auto" : "smooth" });
    window.setTimeout(updateRailState, reducedMotion ? 0 : 420);
  }, [cardSelector, fallbackRatio, updateRailState]);

  const onRailKeyDown = useCallback((event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    moveRail(event.key === "ArrowLeft" ? -1 : 1);
  }, [moveRail]);

  return { railRef, ...railState, moveRail, onRailKeyDown };
}

function ArrowIcon({ direction = "right", size = 24 }) {
  const transform = direction === "left" ? "rotate(180 12 12)" : undefined;
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size}>
      <path d="M4 12h15M14 7l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" transform={transform} />
    </svg>
  );
}

function MailIcon({ size = 21 }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="none">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21">
      <rect x="8" y="8" width="11" height="11" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16 8V5H5v11h3" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21">
      <path d="M6 3h8l4 4v14H6zM14 3v5h5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

function GrowthStepIcon({ index }) {
  if (index === 0) {
    return (
      <svg aria-hidden="true" width="29" height="29" viewBox="0 0 24 24" fill="none">
        <circle cx="10.7" cy="10.7" r="6.4" stroke="currentColor" strokeWidth="1.8" />
        <path d="m15.6 15.6 4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg aria-hidden="true" width="29" height="29" viewBox="0 0 24 24" fill="none">
        <path d="m5 19 3.8-.8L19 8l-3-3L5.8 15.2 5 19Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="m13.8 7.2 3 3" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg aria-hidden="true" width="29" height="29" viewBox="0 0 24 24" fill="none">
        <path d="m4 17 5-5 3.4 3.4L20 7.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15.5 7.8H20v4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" width="29" height="29" viewBox="0 0 24 24" fill="none">
      <path d="M19 8V4m0 0h-4m4 0-3.4 3.4A7.5 7.5 0 0 0 5 8.2M5 16v4m0 0h4m-4 0 3.4-3.4A7.5 7.5 0 0 0 19 15.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AccentTitle({ text }) {
  const punctuation = text.endsWith("。") ? "。" : text.endsWith(".") ? "." : "";
  const body = punctuation ? text.slice(0, -1) : text;
  return <>{body}{punctuation ? <span className="accent-punctuation" aria-hidden="true">{punctuation}</span> : null}</>;
}

function SectionHeading({ eyebrow, title, intro, id, align = "left" }) {
  return (
    <div className={`section-heading section-heading-${align}`} data-reveal>
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 id={id}><AccentTitle text={title} /></h2>
      {intro ? <p className="section-intro">{intro}</p> : null}
    </div>
  );
}

function Header({ content, locale, setLocale, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label={content.homeLabel} onClick={closeMenu}>
        {locale === "zh" ? "肖扬" : "Shawn"}<span>.</span>
      </a>
      <button
        type="button"
        className="menu-toggle"
        aria-label={menuOpen ? content.menuClose : content.menuOpen}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((value) => !value)}
      >
        <span />
        <span />
      </button>
      <div className={`header-panel ${menuOpen ? "is-open" : ""}`} id="primary-navigation">
        <nav className="primary-nav" aria-label={content.navLabel}>
          {content.nav.map((item) => (
            <a
              href={`#${item.id}`}
              className={activeSection === item.id ? "is-active" : ""}
              onClick={closeMenu}
              key={item.id}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <div className="locale-switch" role="group" aria-label={content.languageLabel}>
            <button type="button" aria-pressed={locale === "zh"} onClick={() => { setLocale("zh"); closeMenu(); }}>中</button>
            <span aria-hidden="true">/</span>
            <button type="button" aria-pressed={locale === "en"} onClick={() => { setLocale("en"); closeMenu(); }}>EN</button>
          </div>
          <a className="email-button" href={links.email} aria-label={content.emailAction}>
            <MailIcon />
            <span>sheep1902@163.com</span>
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero({ content, locale }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-copy" data-reveal>
        <h1 id="hero-title">
          {locale === "zh" ? (
            <>让增长从一次<br /><span lang="en">Campaign，</span><br />变成可以复用的系统<span className="accent-punctuation">。</span></>
          ) : (
            <>Turn one campaign into a<br />growth system that compounds<span className="accent-punctuation">.</span></>
          )}
        </h1>
        <p className="hero-positioning">{content.positioning}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#experience">{content.primary}<ArrowIcon /></a>
          <a className="button button-secondary" href="#contact">{content.secondary}<ArrowIcon /></a>
        </div>
      </div>

      <div className="proof-console" aria-label={content.systemLabel} data-reveal data-reveal-delay="1">
        <p className="console-title" translate="no">{content.systemLabel}</p>
        <div className="growth-loop">
          {content.steps.map((step, index) => (
            <React.Fragment key={step}>
              <div className="growth-step">
                <span className="growth-icon"><GrowthStepIcon index={index} /></span>
                <strong>{step}</strong>
              </div>
              {index < content.steps.length - 1 ? <span className="growth-arrow" aria-hidden="true" /> : null}
            </React.Fragment>
          ))}
        </div>

        <div className="hero-metrics">
          {content.metrics.map((metric) => (
            <article className="hero-metric" key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
              <small>{metric.note}</small>
            </article>
          ))}
        </div>

        <div className="company-rail" aria-label={content.companyLabel}>
          <div className="company company-hemory" translate="no"><img src="/assets/logos/hemory-logo.svg" alt="Hemory" width="160" height="48" /></div>
          <div className="company company-typeless" translate="no"><img src="/assets/logos/typeless-logo.png" alt="" width="48" height="48" /><strong>Typeless</strong></div>
          <div className="company company-jll" translate="no"><img src="/assets/logos/jll-logo.svg" alt="JLL" width="160" height="48" /></div>
        </div>

        <span className="portrait-corner" aria-hidden="true" />
        <img className="hero-portrait" src="/assets/shawn-avatar-cartoon-v5-transparent.png" alt={content.portraitAlt} width="1166" height="1349" fetchPriority="high" />
        <span className="portrait-caption">{content.portraitCaption}</span>
      </div>
    </section>
  );
}

function About({ content }) {
  return (
    <section className="about-section section-shell" id="about" aria-labelledby="about-title">
      <div className="profile-artifact" aria-label={content.profile} data-reveal>
        <div className="lanyard" aria-hidden="true"><span /></div>
        <div className="profile-card profile-card-back" aria-hidden="true" />
        <div className="profile-card">
          <span className="profile-slot" aria-hidden="true" />
          <div className="profile-image-wrap">
            <img src="/assets/shawn-avatar-cartoon-v5-transparent.png" alt="" width="1166" height="1349" loading="lazy" decoding="async" />
          </div>
          <div className="profile-card-copy">
            <span className="profile-initial">S</span>
            <div>
              <strong>{content.name === "肖扬" ? "肖扬" : "SHAWN"}</strong>
              <p>{content.role}</p>
              <small>{content.capabilities.join(" · ")}</small>
            </div>
            <b>HK / 2027</b>
          </div>
        </div>
      </div>

      <div className="about-copy" data-reveal data-reveal-delay="1">
        <SectionHeading eyebrow={content.eyebrow} title={content.title} id="about-title" />
        <div className="about-narrative">
          <p>{content.body}</p>
          <p>{content.body2}</p>
        </div>
        <div className="capability-line">
          {content.capabilities.map((item) => <span key={item}>{item}</span>)}
        </div>
      </div>
    </section>
  );
}

function Education({ content }) {
  return (
    <section className="education-section" id="education" aria-labelledby="education-title">
      <div className="section-shell">
        <SectionHeading eyebrow={content.eyebrow} title={content.title} intro={content.intro} id="education-title" />
        <div className="education-route" data-reveal data-reveal-delay="1">
          {content.schools.map((school, index) => (
            <React.Fragment key={school.school}>
              <article className="education-stop">
                <div className="education-media">
                  <img
                    className="education-campus-image"
                    src={school.campusImage}
                    alt={school.campusAlt}
                    width={school.campusWidth}
                    height={school.campusHeight}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className={`education-logo education-logo-${school.logoTone}`}>
                    <img src={school.logo} alt={school.logoAlt} width={school.logoWidth} height={school.logoHeight} loading="lazy" decoding="async" />
                  </span>
                  <span className="education-index" aria-hidden="true">0{index + 1}</span>
                </div>
                <div className="education-stop-copy">
                  <time>{school.years}</time>
                  <h3>{school.school}</h3>
                  <p>{school.degree}</p>
                  {index === content.schools.length - 1 ? <span className="education-current">{content.current}</span> : null}
                </div>
              </article>
              {index < content.schools.length - 1 ? (
                <div className="education-arrow" aria-hidden="true"><span /><ArrowIcon /></div>
              ) : null}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

function CareerMap({ content }) {
  const entries = content.entries.slice(0, 5);
  return (
    <figure className="experience-map-window" aria-label={content.mapLabel} data-reveal data-reveal-delay="1">
      <div className="experience-window-bar">
        <span className="window-lights" aria-hidden="true"><i /><i /><i /></span>
        <span>{content.windowLabel}</span>
        <span aria-hidden="true">01—05</span>
      </div>
      <div className="experience-map-stage">
        <img src="/assets/career-map-3d-v3.jpg" alt={content.mapImageAlt} width="1672" height="941" loading="lazy" decoding="async" />
        <span className="map-city map-city-shenzhen">{content.cities[0].name}</span>
        <span className="map-city map-city-hong-kong">{content.cities[1].name}</span>
        {entries.map((entry, index) => (
          <article className={`map-experience-card map-experience-${index + 1} ${index === entries.length - 1 ? "is-current" : ""}`} key={`${entry.year}-${entry.company}`}>
            <span className="map-card-index">{index + 1}</span>
            <strong>{entry.company}</strong>
            <span>{entry.role}</span>
            <small>{entry.city} · {entry.year}</small>
            {index === entries.length - 1 ? <a href="#experience-cases">{content.openCase}<ArrowIcon size={18} /></a> : null}
          </article>
        ))}
      </div>
      <ol className="map-mobile-list">
        {entries.map((entry, index) => (
          <li key={`${entry.company}-mobile`}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div><strong>{entry.company}</strong><small>{entry.city} · {entry.year}</small></div>
            <p>{entry.role}<br />{entry.proof}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function ReelShowcase({ reels, content }) {
  const { railRef, canPrevious, canNext, moveRail, onRailKeyDown } = useHorizontalRail(".reel-card");

  return (
    <section className="case-media-proof" aria-labelledby="typeless-media-title">
      <header className="case-media-heading">
        <div>
          <p className="case-overline">{content.mediaLabel}</p>
          <h3 id="typeless-media-title">{content.mediaTitle}</h3>
          <p>{content.mediaIntro}</p>
        </div>
        <div className="case-media-controls">
          <span aria-hidden="true">01—{String(reels.length).padStart(2, "0")}</span>
          <button type="button" aria-label={content.mediaPrevious} disabled={!canPrevious} onClick={() => moveRail(-1)}><ArrowIcon direction="left" /></button>
          <button type="button" aria-label={content.mediaNext} disabled={!canNext} onClick={() => moveRail(1)}><ArrowIcon /></button>
        </div>
      </header>

      <div className="reel-rail" ref={railRef} role="region" aria-label={content.mediaLabel} tabIndex="0" onKeyDown={onRailKeyDown}>
        {reels.map((reel, index) => (
          <a
            className="reel-card"
            href={reel.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${reel.title} — ${content.mediaOpen}`}
            key={reel.id}
          >
            <span className="reel-cover">
              <img src={reel.image} alt={reel.title} width={reel.imageWidth} height={reel.imageHeight} loading="lazy" decoding="async" />
              <span className="reel-cover-top"><span>{content.mediaPlatform}</span><b>{String(index + 1).padStart(2, "0")}</b></span>
            </span>
            <span className="reel-card-body">
              <span className="reel-creator-row"><span>{reel.creator}</span><time>{reel.date}</time></span>
              <strong>{reel.title}</strong>
              <span className="reel-stats">
                <span className="reel-stat-primary"><b>{reel.views}</b> {content.mediaViews}</span>
                <span><b>{reel.likes}</b> {content.mediaLikes}</span>
                <span><b>{reel.comments}</b> {content.mediaComments}</span>
              </span>
              <span className="reel-card-footer">
                <span>{content.mediaContribution}</span>
                <span className="reel-open">{content.mediaOpen}<ArrowIcon size={18} /></span>
              </span>
            </span>
          </a>
        ))}
      </div>
      <p className="case-media-note">{content.mediaDataNote}</p>
    </section>
  );
}

function CaseStudy({ item, content, expanded, onToggle }) {
  return (
    <article className={`case-study ${expanded ? "is-expanded" : ""}`}>
      <button type="button" className="case-summary" aria-expanded={expanded} aria-controls={`case-${item.id}`} onClick={onToggle}>
        <span className={`case-logo case-logo-${item.logoShape}`}><img src={item.logo} alt={item.logoAlt} width="160" height="80" loading="lazy" /></span>
        <span className="case-summary-copy"><strong>{item.title}</strong><span>{item.summary}</span></span>
        <span className="case-summary-result">{item.result}</span>
        <span className="case-toggle"><span>{expanded ? content.close : content.open}</span><b aria-hidden="true">{expanded ? "−" : "+"}</b></span>
      </button>
      <div className="case-detail" id={`case-${item.id}`} hidden={!expanded}>
        <div className="case-detail-top">
          <div><span>{content.roleLabel}</span><p>{item.role}</p></div>
          <div><span>{content.timelineLabel}</span><p>{item.timeline}</p></div>
          <div className="case-ownership"><span>{content.ownershipLabel}</span><p>{item.ownership}</p></div>
        </div>

        <div className="case-system">
          <p className="case-overline">{content.systemLabel}</p>
          <ol>
            {item.flow.map((step, index) => (
              <li key={`${step.label}-${index}`}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{step.label}</strong>
                <p>{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>

        {item.reels ? <ReelShowcase reels={item.reels} content={content} /> : null}

        {item.visualImage ? (
          <figure className="case-public-visual">
            <img src={item.visualImage} alt={item.visualAlt} width="1600" height="900" loading="lazy" />
            <figcaption>{item.visualAlt}</figcaption>
          </figure>
        ) : null}

        <div className="case-narrative-grid">
          {item.sections.map((section) => (
            <section key={section.title}><h3>{section.title}</h3><p>{section.body}</p></section>
          ))}
        </div>

        <div className="case-proof-wrap">
          <p className="case-overline">{content.proofLabel}</p>
          <div className="case-proof-grid">
            {item.proofs.map((proof) => <div key={`${proof.value}-${proof.label}`}><strong>{proof.value}</strong><span>{proof.label}</span></div>)}
          </div>
        </div>
        <blockquote>{item.takeaway}</blockquote>
      </div>
    </article>
  );
}

function Experience({ journey, work }) {
  const [activeCase, setActiveCase] = useState(null);
  return (
    <section className="experience-section section-shell" id="experience" aria-labelledby="experience-title">
      <SectionHeading eyebrow={journey.eyebrow} title={journey.title} intro={journey.intro} id="experience-title" />
      <CareerMap content={journey} />
      <div className="experience-cases" id="experience-cases">
        <SectionHeading eyebrow={work.eyebrow} title={work.title} intro={work.intro} id="experience-cases-title" />
        <div className="case-list" data-reveal data-reveal-delay="1">
          {work.cases.map((item) => (
            <CaseStudy
              key={item.id}
              item={item}
              content={work}
              expanded={activeCase === item.id}
              onToggle={() => setActiveCase((current) => current === item.id ? null : item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductLab({ content }) {
  const { railRef, canPrevious, canNext, moveRail, onRailKeyDown } = useHorizontalRail(".product-card");

  return (
    <section className="product-section" id="work" aria-labelledby="work-title">
      <div className="product-heading" data-reveal>
        <div>
          <p className="section-eyebrow">{content.eyebrow}</p>
          <h2 id="work-title">{content.title}</h2>
          <p>{content.intro}</p>
        </div>
        <div className="product-controls">
          <button type="button" disabled={!canPrevious} onClick={() => moveRail(-1)} aria-label={content.previous}><ArrowIcon direction="left" /></button>
          <button type="button" disabled={!canNext} onClick={() => moveRail(1)} aria-label={content.next}><ArrowIcon /></button>
        </div>
      </div>
      <div className="product-rail" ref={railRef} data-reveal data-reveal-delay="1" role="region" aria-label={content.title} tabIndex="0" onKeyDown={onRailKeyDown}>
        {content.products.map((product, index) => (
          <a
            className="product-card"
            href={product.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${content.open}: ${product.title}`}
            key={product.title}
          >
            <img src={product.image} alt={product.description} width="1672" height="941" loading="lazy" decoding="async" />
            <span className="product-card-footer">
              <span className="product-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span className="product-action">{content.open}<ArrowIcon size={20} /></span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Contact({ content }) {
  const [copyState, setCopyState] = useState("idle");
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("sheep1902@163.com");
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 1800);
    } catch {
      window.location.href = links.email;
    }
  };

  return (
    <section className="contact-section section-shell" id="contact" aria-labelledby="contact-title">
      <div className="contact-address" data-reveal>
        <p className="section-eyebrow">{content.eyebrow}</p>
        <a className="contact-email" href={links.email}><span>{content.emailUser}</span><span>{content.emailDomain}</span></a>
        <div className="contact-rule" />
        <p className="contact-availability">{content.availability}</p>
        <p>{content.location}</p>
        <button className="copy-button" type="button" onClick={copyEmail} aria-live="polite"><CopyIcon />{copyState === "copied" ? content.copied : content.copy}</button>
      </div>
      <div className="contact-copy" data-reveal data-reveal-delay="1">
        <h2 id="contact-title">
          {content.titleLines
            ? content.titleLines.map((line) => <span className="contact-title-line" key={line}><AccentTitle text={line} /></span>)
            : <AccentTitle text={content.title} />}
        </h2>
        <p>{content.body}</p>
        <div className="contact-links">
          <a href={links.linkedin} target="_blank" rel="noreferrer"><span>{content.links.linkedin}</span><ArrowIcon /></a>
          <a href={links.x} target="_blank" rel="noreferrer"><span>{content.links.x}</span><ArrowIcon /></a>
          <a href={links.resume} target="_blank" rel="noreferrer"><span>{content.links.resume}</span><span className="link-icons"><DocumentIcon /><ArrowIcon /></span></a>
        </div>
        <p className="available-line"><span />{content.available}</p>
      </div>
    </section>
  );
}

function Footer({ content }) {
  return <footer className="site-footer"><span>{content.left}</span><span>{content.right}</span></footer>;
}

function getInitialLocale() {
  if (typeof window === "undefined") return "zh";
  const stored = window.localStorage.getItem(localeStorageKey);
  if (stored === "zh" || stored === "en") return stored;
  return window.navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

export default function AppOptionB() {
  const [locale, setLocale] = useState(getInitialLocale);
  const [activeSection, setActiveSection] = useState(null);
  const content = siteContent[locale];

  useEffect(() => {
    window.localStorage.setItem(localeStorageKey, locale);
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
    document.title = content.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", content.meta.description);
  }, [content.meta.description, content.meta.title, locale]);

  useEffect(() => {
    const sections = content.nav.map((item) => document.getElementById(item.id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-22% 0px -63%", threshold: [0.05, 0.2, 0.45] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [content.nav]);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll("[data-reveal]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -10%", threshold: 0.12 });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">{content.skip}</a>
      <Header content={content} locale={locale} setLocale={setLocale} activeSection={activeSection} />
      <main id="main">
        <Hero content={content.hero} locale={locale} />
        <About content={content.about} />
        <Education content={content.education} />
        <Experience journey={content.journey} work={content.work} />
        <ProductLab content={content.lab} />
        <Contact content={content.contact} />
      </main>
      <Footer content={content.footer} />
    </>
  );
}
