import Image from "next/image";
import Link from "next/link";
import { siteAsset } from "../site-path";

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Purohit Texfab home">
      <span className="brand-mark" aria-hidden="true">
        <Image
          src={siteAsset("/brand/purohit-group-logo-tight.png")}
          alt=""
          width={639}
          height={566}
          priority
        />
      </span>
      <span className="brand-name">Purohit<br />Texfab</span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Primary navigation">
          <Link href="/capabilities">Capabilities</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <Link className="header-cta" href="/contact">
          Start a brief <span>↗</span>
        </Link>
        <details className="mobile-menu">
          <summary aria-label="Open navigation">Menu</summary>
          <nav aria-label="Mobile navigation">
            <Link href="/">Home</Link>
            <Link href="/capabilities">Capabilities</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <div>
            <Brand />
            <p>Woven in Ichalkaranji.<br />Made for what comes next.</p>
          </div>
          <div className="footer-nav">
            <div>
              <span>Explore</span>
              <Link href="/">Home</Link>
              <Link href="/capabilities">Capabilities</Link>
              <Link href="/about">About</Link>
            </div>
            <div>
              <span>Connect</span>
              <Link href="/contact">Start an inquiry</Link>
              <a href="https://maps.google.com/?q=Ichalkaranji+Maharashtra+416115" target="_blank" rel="noreferrer">
                Ichalkaranji, MH ↗
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Purohit Texfab</span>
          <span>Ichalkaranji · Kolhapur · 416115</span>
          <Link href="/about#sources">Sources & image credits</Link>
        </div>
      </div>
    </footer>
  );
}

export function InquiryCta() {
  return (
    <section className="inquiry-cta">
      <div className="inquiry-lines" aria-hidden="true" />
      <div className="shell inquiry-inner">
        <p className="eyebrow eyebrow-light">Have a fabric in mind?</p>
        <h2>Let&apos;s put the brief<br />on the loom.</h2>
        <Link className="round-link round-link-light" href="/contact" aria-label="Start a fabric inquiry">
          Start <span>↗</span>
        </Link>
      </div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <section className="page-hero">
      <div className="page-hero-grid" aria-hidden="true" />
      <div className="shell page-hero-inner">
        <p className="eyebrow eyebrow-light">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-hero-intro">{intro}</p>
      </div>
    </section>
  );
}
