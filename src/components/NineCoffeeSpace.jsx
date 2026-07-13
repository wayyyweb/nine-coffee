/**
 * ============================================================================
 * NINE COFFEE & SPACE — Single-page marketing site
 * ============================================================================
 *
 * STACK NOTE
 * This preview runs inside Claude's sandboxed React artifact, which ships a
 * fixed set of libraries (see the import list below) and does NOT include
 * framer-motion. All scroll-reveal / hover motion here is implemented with
 * plain CSS transitions + IntersectionObserver (see the <Reveal> component
 * and the .reveal / .btn-* classes in <SiteStyles>) so it behaves the same
 * way framer-motion would, with zero extra dependencies. If you move this
 * component into a real Vite/Next project you can swap <Reveal> for
 * framer-motion's <motion.div> 1:1 if you prefer.
 *
 * ============================================================================
 * SECURITY NOTES (apply these in your deployed app's index.html / hosting)
 * ============================================================================
 *
 * 1) CONTENT-SECURITY-POLICY — add this <meta> tag inside <head> of the
 *    index.html that wraps this app in production:
 *
 *    <meta http-equiv="Content-Security-Policy" content="
 *      default-src 'self';
 *      script-src 'self' https://cdn.jsdelivr.net;
 *      style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
 *      font-src 'self' https://fonts.gstatic.com;
 *      img-src 'self' https://images.unsplash.com data:;
 *      connect-src 'self' https://wa.me;
 *      frame-ancestors 'none';
 *      base-uri 'self';
 *      form-action 'self';
 *      upgrade-insecure-requests;
 *    ">
 *
 *    (A <meta> CSP tag can't be rendered meaningfully from inside this
 *    sandboxed preview since the preview iframe owns its own document head —
 *    copy the tag above into your real index.html when you deploy.)
 *
 * 2) SUBRESOURCE INTEGRITY (SRI) — whenever you load a script/stylesheet
 *    from a CDN in production (Tailwind CDN build, a font stylesheet, etc.),
 *    pin the exact version and add integrity + crossorigin, e.g.:
 *
 *    <script
 *      src="https://cdn.jsdelivr.net/npm/some-lib@1.2.3/dist/lib.min.js"
 *      integrity="sha384-REPLACE_WITH_GENERATED_HASH"
 *      crossorigin="anonymous">
 *    </script>
 *
 *    Generate the hash locally with:
 *    openssl dgst -sha384 -binary lib.min.js | openssl base64 -A
 *
 * 3) EXTERNAL LINKS — every external link in this file (Instagram, TikTok,
 *    WhatsApp, Google Maps) uses target="_blank" rel="noopener noreferrer"
 *    so a linked page can never get a handle on window.opener.
 *
 * 4) NO INJECTION SURFACE — this file never uses dangerouslySetInnerHTML,
 *    eval, or string-built HTML. All content (menu items, copy, links) is
 *    rendered as plain React children, which React escapes automatically.
 *    If you later add a real reservation form, validate + sanitize on the
 *    server too — client-side checks alone are never sufficient.
 *
 * ============================================================================
 */

import React, { useState, useEffect, useRef } from "react";
import logoImg from "../assets/logo.jpg";
import {
  Wifi,
  Laptop,
  Coffee,
  Trees,
  Menu as MenuIcon,
  X,
  MapPin,
  Clock,
  Instagram,
  ArrowUpRight,
} from "lucide-react";

/* ----------------------------------------------------------------------- */
/* Config                                                                   */
/* ----------------------------------------------------------------------- */

const WHATSAPP_NUMBER = "628987586256";

const RESERVATION_MESSAGE = `Halo Admin Nine Coffee & Space, saya ingin reservasi meja.

Nama: 
Tanggal: 
Jam: 
Jumlah Orang: 
Area: Indoor/Outdoor

Mohon konfirmasi ketersediaannya. Terima kasih.`;

function buildWhatsAppLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message || RESERVATION_MESSAGE
  )}`;
}

const SOCIAL = {
  instagram:
    "https://www.instagram.com/officialninecoffee_ckd?igsh=MXFiZ214NG43MnRneA==",
  tiktok: "https://www.tiktok.com/@ninecoffee_ckd?_r=1&_t=ZS-97zo3NGlLHx",
  whatsapp: buildWhatsAppLink(),
  directions:
    "https://www.google.com/maps/search/?api=1&query=Nine+Coffee+%26+Space+Cikande",
};

/* Sourced from Unsplash (free-to-use license, verified individually). */
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1750583834656-cfa910e44b22?auto=format&fit=crop&w=1800&q=80",
  workspace:
    "https://images.unsplash.com/photo-1751151015825-e68d02db0a4f?auto=format&fit=crop&w=1200&q=80",
  beans:
    "https://images.unsplash.com/photo-1567613747125-f7ac12360d77?auto=format&fit=crop&w=1200&q=80",
  latte:
    "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=1200&q=80",
  outdoor:
    "https://images.unsplash.com/photo-1744527614738-59821a3028ba?auto=format&fit=crop&w=1200&q=80",
  barista:
    "https://images.unsplash.com/photo-1758593386033-cb1f842d550c?auto=format&fit=crop&w=1200&q=80",
};

/* Logo resmi Nine Coffee & Space (diunggah pengguna, disematkan sebagai data URI) */
const NAV_LINKS = [
  { href: "#space", label: "Ruang Kami" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Galeri" },
  { href: "#location", label: "Lokasi" },
];

/* ----------------------------------------------------------------------- */
/* Menu data — rendered dynamically, exact data as provided                */
/* ----------------------------------------------------------------------- */

const MENU = [
  {
    key: "hot-coffee",
    label: "Hot Coffee",
    items: [
      { name: "Esspreso", price: 18 },
      { name: "Americano", price: [20, 20] },
      { name: "Filter Coffee", price: 30 },
      { name: "Vietnam Drip", price: 20 },
      { name: "Latte", price: [25, 25] },
      { name: "Cappuchino", price: 23 },
      { name: "Nine Kopsus", price: [25, 25] },
    ],
  },
  {
    key: "milk-coffee",
    label: "Milk Coffee",
    items: [
      { name: "Signature Nine", price: 25 },
      { name: "Sweet Vanila Regal", price: 25 },
      { name: "Caramel", price: 25 },
      { name: "Hazelnut Barry", price: 25 },
      { name: "Butterscotch", price: 25 },
    ],
  },
  {
    key: "milk-based",
    label: "Milk Based",
    items: [
      { name: "Red Rose Secret", price: 25 },
      { name: "Taro Milk Chese", price: 25 },
      { name: "Choco Caramel Blend", price: 25 },
    ],
  },
  {
    key: "mocktails",
    label: "Mocktails",
    sublabel: "Coffee & Fresh",
    items: [
      { name: "Triple Peach Americano", price: 23 },
      { name: "Sweet Tropico", price: 23 },
      { name: "Blue Apple Mint", price: 25 },
      { name: "Violet", price: 25 },
      { name: "Cinamon Berry", price: 25 },
      { name: "Peach Tea", price: 20 },
      { name: "Lychee Tea", price: 20 },
      { name: "Lemon Tea", price: 20 },
    ],
  },
  {
    key: "foods-ringan",
    label: "Foods",
    sublabel: "Ringan",
    items: [
      { name: "French Fries", price: 15 },
      { name: "French Fries Nuggets", price: 23 },
      { name: "Sosis Daging", price: 23 },
      { name: "Mix Platter", price: 25 },
      { name: "Mix Platter Plus", price: 35 },
      { name: "Kensos", price: 23 },
      { name: "Dimsum Mentay", price: 25 },
      { name: "Chicken Wings", price: 30 },
      { name: "Sosis Bakar", price: 25 },
      { name: "Cireng", price: 15 },
    ],
  },
  {
    key: "foods-berat",
    label: "Foods",
    sublabel: "Berat",
    items: [
      { name: "Ayam Goreng", price: 25 },
      { name: "Chicken Katsu", price: 25 },
      { name: "Noodles Nine Ayam Goreng", price: 25 },
      { name: "Noodles Nine Katsu", price: 25 },
      { name: "Noodles Nine Egg", price: 25 },
      { name: "Ayam Bakar", price: 25 },
      { name: "Nasi Goreng Mak Cul", price: 25 },
      { name: "Spaghetty Bologness", price: 25 },
    ],
  },
  {
    key: "dessert",
    label: "Dessert",
    items: [
      { name: "Roti Bakar", price: 20 },
      { name: "Pisang Coklat", price: 20 },
    ],
  },
];

function formatPrice(price) {
  if (Array.isArray(price)) {
    return `Rp${price[0]}K / Rp${price[1]}K`;
  }
  return `Rp${price}K`;
}

/* ----------------------------------------------------------------------- */
/* Small brand icons lucide doesn't ship (WhatsApp / TikTok glyphs)        */
/* ----------------------------------------------------------------------- */

function WhatsAppGlyph(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.47 14.38c-.29-.15-1.71-.85-1.98-.94-.27-.1-.46-.15-.66.14-.19.29-.75.94-.92 1.13-.17.2-.34.22-.63.08-.29-.15-1.22-.45-2.32-1.44-.86-.76-1.44-1.71-1.6-2-.17-.29-.02-.45.13-.6.13-.13.29-.34.43-.51.15-.17.19-.29.29-.48.1-.2.05-.37-.02-.51-.08-.15-.66-1.6-.91-2.19-.24-.58-.48-.5-.66-.51-.17-.01-.37-.01-.56-.01-.2 0-.51.07-.78.37-.27.29-1.02 1-1.02 2.44s1.05 2.83 1.19 3.02c.15.2 2.06 3.15 5 4.42.7.3 1.24.48 1.67.61.7.22 1.34.19 1.84.12.56-.08 1.71-.7 1.96-1.37.24-.68.24-1.26.17-1.38-.07-.12-.26-.19-.55-.34z" />
      <path d="M12.02 2C6.5 2 2.02 6.48 2.02 12c0 1.85.5 3.58 1.36 5.08L2 22l5.06-1.33A9.94 9.94 0 0 0 12.02 22C17.55 22 22 17.52 22 12S17.55 2 12.02 2zm0 18.11c-1.66 0-3.2-.46-4.52-1.25l-.32-.19-3 .79.8-2.92-.21-.3A8.11 8.11 0 0 1 3.91 12c0-4.47 3.64-8.11 8.11-8.11S20.13 7.53 20.13 12s-3.64 8.11-8.11 8.11z" />
    </svg>
  );
}

function TikTokGlyph(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.6 5.82a4.28 4.28 0 0 1-3.14-3.16.9.9 0 0 0-.9-.66h-2.4a.9.9 0 0 0-.9.9v11.66a2.36 2.36 0 1 1-1.66-2.25.9.9 0 0 0 .9-.9v-2.4a.9.9 0 0 0-.99-.9 5.96 5.96 0 1 0 5.55 5.95V9.72a7.1 7.1 0 0 0 3.9 1.17.9.9 0 0 0 .9-.9V6.6a.9.9 0 0 0-.79-.89 4.3 4.3 0 0 1-.47.11z" />
    </svg>
  );
}

/* ----------------------------------------------------------------------- */
/* Reveal-on-scroll wrapper (CSS-driven, no framer-motion needed)          */
/* ----------------------------------------------------------------------- */

function Reveal({ children, className = "", delay = 0, as: Tag = "div" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "reveal-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/* ----------------------------------------------------------------------- */
/* Insignia — the recurring "N°09" stamp mark (brand is literally "Nine")  */
/* ----------------------------------------------------------------------- */

function Insignia({ size = 56, className = "" }) {
  return (
    <div
      className={`insignia ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <img
        src={logoImg}
        alt=""
        style={{ width: "100%", height: "100%", objectFit: "contain" }}
      />
    </div>
  );
}

/* ----------------------------------------------------------------------- */
/* Global styles — fonts, color tokens, and hand-written utility classes.  */
/* Kept out of Tailwind's arbitrary-value syntax on purpose (this preview  */
/* runs Tailwind's precompiled core stylesheet only, no JIT for custom     */
/* hex values), so every brand color / font / hover state is plain CSS.   */
/* ----------------------------------------------------------------------- */

function SiteStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

      :root{
        --charcoal-950:#0a0a0a;
        --charcoal-900:#121212;
        --charcoal-800:#1c1917;
        --charcoal-700:#2a2523;
        --bronze:#8b5e3c;
        --bronze-light:#a97c54;
        --bronze-dim:#4a382a;
        --offwhite:#f8f7f4;
        --offwhite-muted:#a9a39a;
      }

      html{ scroll-behavior:smooth; }

      .ncs-root{
        background-color:var(--charcoal-900);
        color:var(--offwhite);
        font-family:'Inter',sans-serif;
        position:relative;
        overflow-x:hidden;
      }

      /* subtle concrete grain, industrial texture, no external asset */
      .ncs-root::before{
        content:"";
        position:absolute;
        inset:0;
        pointer-events:none;
        opacity:0.05;
        z-index:0;
        background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
      }

      .font-display{ font-family:'Oswald',sans-serif; letter-spacing:0.02em; }
      .font-mono{ font-family:'JetBrains Mono',monospace; }

      .eyebrow{
        font-family:'JetBrains Mono',monospace;
        font-size:0.72rem;
        letter-spacing:0.28em;
        text-transform:uppercase;
        color:var(--bronze-light);
      }

      .text-offwhite{ color:var(--offwhite); }
      .text-muted{ color:var(--offwhite-muted); }
      .text-bronze{ color:var(--bronze-light); }
      .bg-charcoal-950{ background-color:var(--charcoal-950); }
      .bg-charcoal-900{ background-color:var(--charcoal-900); }
      .bg-charcoal-800{ background-color:var(--charcoal-800); }
      .border-bronze-dim{ border-color:var(--bronze-dim); }
      .border-bronze{ border-color:var(--bronze); }

      /* Navigation */
      .nav-glass{
        background-color:rgba(10,10,10,0.7);
        backdrop-filter:blur(14px);
        -webkit-backdrop-filter:blur(14px);
        border-bottom:1px solid rgba(139,94,60,0.25);
      }
      .nav-link{
        color:var(--offwhite-muted);
        font-size:0.85rem;
        letter-spacing:0.04em;
        text-decoration:none;
        transition:color .25s ease;
      }
      .nav-link:hover{ color:var(--offwhite); }

      /* Buttons */
      .btn{
        display:inline-flex;
        align-items:center;
        justify-content:center;
        gap:0.5rem;
        font-family:'Inter',sans-serif;
        font-weight:600;
        font-size:0.85rem;
        letter-spacing:0.03em;
        padding:0.85rem 1.6rem;
        border-radius:2px;
        transition:transform .25s ease, background-color .25s ease, color .25s ease, border-color .25s ease;
        cursor:pointer;
        white-space:nowrap;
      }
      .btn:active{ transform:scale(0.97); }
      .btn-primary{
        background-color:var(--bronze);
        color:var(--offwhite);
        border:1px solid var(--bronze);
      }
      .btn-primary:hover{ background-color:var(--bronze-light); border-color:var(--bronze-light); }
      .btn-ghost{
        background-color:transparent;
        color:var(--offwhite);
        border:1px solid rgba(248,247,244,0.3);
      }
      .btn-ghost:hover{ border-color:var(--offwhite); background-color:rgba(248,247,244,0.06); }
      .btn-sm{ padding:0.6rem 1.1rem; font-size:0.78rem; }

      /* Feature cards */
      .feature-card{
        border-top:2px solid var(--bronze-dim);
        padding-top:1.5rem;
        transition:border-color .3s ease, transform .3s ease;
      }
      .feature-card:hover{ border-top-color:var(--bronze); transform:translateY(-4px); }
      .feature-icon{
        color:var(--bronze-light);
      }

      /* Menu tabs */
      .tab-pill{
        font-family:'JetBrains Mono',monospace;
        font-size:0.78rem;
        letter-spacing:0.05em;
        text-transform:uppercase;
        padding:0.55rem 1.1rem;
        border-radius:999px;
        border:1px solid rgba(169,124,84,0.35);
        color:var(--offwhite-muted);
        background:transparent;
        white-space:nowrap;
        transition:all .25s ease;
        cursor:pointer;
      }
      .tab-pill:hover{ color:var(--offwhite); border-color:var(--bronze-light); }
      .tab-pill.active{
        background-color:var(--bronze);
        border-color:var(--bronze);
        color:var(--offwhite);
      }

      .menu-row{
        display:flex;
        align-items:baseline;
        gap:0.75rem;
        padding:0.85rem 0;
        border-bottom:1px solid rgba(169,124,84,0.15);
      }
      .menu-row-name{
        font-size:0.98rem;
        color:var(--offwhite);
      }
      .menu-row-leader{
        flex:1 1 auto;
        border-bottom:1px dotted rgba(169,124,84,0.4);
        margin-bottom:0.3rem;
        min-width:12px;
      }
      .menu-row-price{
        font-family:'JetBrains Mono',monospace;
        font-size:0.85rem;
        color:var(--bronze-light);
        white-space:nowrap;
      }

      /* Gallery masonry (hand-rolled, doesn't rely on Tailwind's columns-*) */
      .masonry{
        column-count:2;
        column-gap:0.85rem;
      }
      @media (min-width:768px){
        .masonry{ column-count:3; }
      }
      .masonry-item{
        break-inside:avoid;
        margin-bottom:0.85rem;
        overflow:hidden;
        border-radius:2px;
        position:relative;
        border:1px solid rgba(139,94,60,0.25);
      }
      .masonry-item img{
        display:block;
        width:100%;
        height:auto;
        transition:transform .6s ease, filter .6s ease;
        filter:grayscale(15%);
      }
      .masonry-item:hover img{ transform:scale(1.06); filter:grayscale(0%); }

      /* Insignia stamp */
      .insignia{
        border-radius:6px;
        display:flex;
        align-items:center;
        justify-content:center;
        overflow:hidden;
        background-color:var(--offwhite);
        padding:8%;
        box-sizing:border-box;
      }

      /* Reveal-on-scroll */
      .reveal{
        opacity:0;
        transform:translateY(28px);
        transition:opacity .8s cubic-bezier(0.16,1,0.3,1), transform .8s cubic-bezier(0.16,1,0.3,1);
      }
      .reveal-visible{ opacity:1; transform:translateY(0); }

      @media (prefers-reduced-motion: reduce){
        .reveal{ transition:none; opacity:1; transform:none; }
        .masonry-item img{ transition:none; }
        html{ scroll-behavior:auto; }
      }

      /* Floating WhatsApp button */
      .wa-float{
        position:fixed;
        right:1.25rem;
        bottom:1.25rem;
        z-index:50;
        width:56px;
        height:56px;
        border-radius:999px;
        background-color:var(--bronze);
        color:var(--offwhite);
        display:flex;
        align-items:center;
        justify-content:center;
        box-shadow:0 8px 24px rgba(0,0,0,0.45);
        transition:transform .25s ease, background-color .25s ease;
      }
      .wa-float:hover{ background-color:var(--bronze-light); transform:translateY(-3px); }
      .wa-float::after{
        content:"";
        position:absolute;
        inset:0;
        border-radius:999px;
        border:2px solid var(--bronze);
        animation:wa-pulse 2.4s ease-out infinite;
      }
      @keyframes wa-pulse{
        0%{ transform:scale(1); opacity:0.6; }
        100%{ transform:scale(1.9); opacity:0; }
      }
      @media (prefers-reduced-motion: reduce){
        .wa-float::after{ animation:none; display:none; }
      }

      :focus-visible{
        outline:2px solid var(--bronze-light);
        outline-offset:3px;
      }

      .hairline{ height:1px; background:linear-gradient(90deg, transparent, rgba(139,94,60,0.5), transparent); }
    `}</style>
  );
}

/* ----------------------------------------------------------------------- */
/* Navbar                                                                   */
/* ----------------------------------------------------------------------- */

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav-glass" style={{ position: "sticky", top: 0, zIndex: 40 }}>
      <div
        style={{ maxWidth: "1200px", margin: "0 auto" }}
        className="flex items-center justify-between px-5 md:px-8 py-3"
      >
        <a href="#top" className="flex items-center gap-3" style={{ textDecoration: "none" }}>
          <Insignia size={52} />
          <span className="font-display text-offwhite" style={{ fontSize: "0.95rem", letterSpacing: "0.08em" }}>
            NINE COFFEE<br />
            <span style={{ fontSize: "0.65rem", color: "var(--offwhite-muted)", letterSpacing: "0.2em" }}>
              &amp; SPACE
            </span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={SOCIAL.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            Reservasi Sekarang
          </a>
        </div>

        <button
          className="md:hidden text-offwhite"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          style={{ background: "none", border: "none" }}
        >
          {open ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden px-5 pb-5 flex flex-col gap-4 bg-charcoal-950" style={{ borderTop: "1px solid rgba(139,94,60,0.2)" }}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              onClick={() => setOpen(false)}
              style={{ paddingTop: "0.5rem" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href={SOCIAL.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
            style={{ marginTop: "0.25rem", alignSelf: "flex-start" }}
          >
            Reservasi Sekarang
          </a>
        </div>
      )}
    </header>
  );
}

/* ----------------------------------------------------------------------- */
/* Hero                                                                     */
/* ----------------------------------------------------------------------- */

function Hero() {
  return (
    <section id="top" style={{ position: "relative", minHeight: "92vh", display: "flex", alignItems: "flex-end" }}>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${IMAGES.hero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.35) 35%, rgba(10,10,10,0.92) 100%)",
        }}
      />

      <div style={{ position: "absolute", top: "6.5rem", right: "3rem", opacity: 0.35, transform: "rotate(-8deg)" }} className="hidden md:block">
        <Insignia size={110} />
      </div>

      <div style={{ position: "relative", maxWidth: "1200px", margin: "0 auto", width: "100%" }} className="px-5 md:px-8 pb-16 md:pb-20">
        <Reveal>
          <p className="eyebrow mb-4">Cikande · Kafe Industrial Minimalis</p>
        </Reveal>
        <Reveal delay={100}>
          <h1
            className="font-display text-offwhite"
            style={{ fontSize: "clamp(2.4rem, 7vw, 5.2rem)", fontWeight: 600, lineHeight: 1.02, textTransform: "uppercase", maxWidth: "16ch" }}
          >
            Tempat Kopi Bertemu Ketenangan.
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="text-muted mt-6" style={{ maxWidth: "42ch", fontSize: "1.05rem", lineHeight: 1.6 }}>
            Ruang industrial minimalis di Cikande, dibangun dari beton,
            kayu hangat, dan sudut-sudut yang tenang — untuk pagi yang
            santai, sore yang fokus, dan kopi yang jujur.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div className="flex flex-wrap items-center gap-4 mt-9">
            <a
              href={SOCIAL.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <WhatsAppGlyph style={{ width: 18, height: 18 }} />
              Reservasi Meja
            </a>
            <a href="#menu" className="btn btn-ghost">
              Lihat Menu
              <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------- */
/* Features                                                                  */
/* ----------------------------------------------------------------------- */

const FEATURES = [
  {
    icon: Wifi,
    title: "Wi-Fi Kecepatan Tinggi",
    desc: "Koneksi cepat dan stabil di setiap sudut ruangan — indoor maupun outdoor.",
  },
  {
    icon: Laptop,
    title: "Ruang Kerja Khusus",
    desc: "Meja panjang, stopkontak yang memadai, dan zona tenang untuk fokus tanpa gangguan.",
  },
  {
    icon: Coffee,
    title: "Biji Kopi Pilihan",
    desc: "Dipilih dan disangrai dengan cermat, diseduh oleh barista yang serius menekuni kerajinannya.",
  },
  {
    icon: Trees,
    title: "Suasana Outdoor",
    desc: "Area terbuka dengan nuansa hijau — untuk obrolan santai dan udara sore.",
  },
];

function Features() {
  return (
    <section id="space" className="px-5 md:px-8 py-20 md:py-28" style={{ position: "relative" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <Reveal>
          <p className="eyebrow mb-3">Ruang Kami</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display text-offwhite" style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)", textTransform: "uppercase", maxWidth: "20ch" }}>
            Dibangun untuk memperlambat langkahmu.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 100}>
              <div className="feature-card">
                <f.icon size={28} className="feature-icon" strokeWidth={1.5} />
                <h3 className="font-display text-offwhite mt-5" style={{ fontSize: "1.1rem", textTransform: "uppercase", letterSpacing: "0.02em" }}>
                  {f.title}
                </h3>
                <p className="text-muted mt-3" style={{ fontSize: "0.92rem", lineHeight: 1.6 }}>
                  {f.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------- */
/* Menu                                                                      */
/* ----------------------------------------------------------------------- */

function MenuSection() {
  const [active, setActive] = useState(MENU[0].key);
  const category = MENU.find((c) => c.key === active) || MENU[0];
  const hasDual = category.items.some((it) => Array.isArray(it.price));

  return (
    <section id="menu" className="px-5 md:px-8 py-20 md:py-28 bg-charcoal-950">
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <Reveal>
              <p className="eyebrow mb-3">N°09 Menu</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-display text-offwhite" style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)", textTransform: "uppercase" }}>
                Setiap cangkir, setiap piring.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <p className="text-muted" style={{ fontSize: "0.85rem", maxWidth: "34ch" }}>
            </p>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div className="flex flex-wrap gap-2 mt-10" role="tablist" aria-label="Kategori menu">
            {MENU.map((c) => (
              <button
                key={c.key}
                role="tab"
                aria-selected={active === c.key}
                className={`tab-pill ${active === c.key ? "active" : ""}`}
                onClick={() => setActive(c.key)}
              >
                {c.label}
                {c.sublabel ? ` — ${c.sublabel}` : ""}
              </button>
            ))}
          </div>
        </Reveal>

        <div key={active} className="reveal reveal-visible mt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {category.items.map((item) => (
              <div className="menu-row" key={item.name}>
                <span className="menu-row-name">{item.name}</span>
                <span className="menu-row-leader" />
                <span className="menu-row-price">{formatPrice(item.price)}</span>
              </div>
            ))}
          </div>
          {hasDual && (
            <p className="text-muted mt-4" style={{ fontSize: "0.78rem" }}>
              * Hot / Iced — harga sama untuk item ini.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------- */
/* Gallery                                                                   */
/* ----------------------------------------------------------------------- */

const GALLERY = [
  { src: IMAGES.hero, alt: "Interior industrial minimalis Nine Coffee & Space", h: 260 },
  { src: IMAGES.latte, alt: "Barista menuangkan latte art", h: 320 },
  { src: IMAGES.workspace, alt: "Area kerja khusus dengan cahaya alami", h: 220 },
  { src: IMAGES.beans, alt: "Foto close-up biji kopi sangrai", h: 200 },
  { src: IMAGES.barista, alt: "Barista menyiapkan kopi di mesin espresso", h: 300 },
  { src: IMAGES.outdoor, alt: "Area duduk outdoor dengan tanaman", h: 240 },
];

function Gallery() {
  return (
    <section id="gallery" className="px-5 md:px-8 py-20 md:py-28">
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <Reveal>
          <p className="eyebrow mb-3">Suasana Di Dalam</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="font-display text-offwhite" style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)", textTransform: "uppercase", maxWidth: "22ch" }}>
            Beton, kayu, dan sudut yang tenang.
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <div className="masonry mt-12">
            {GALLERY.map((img, i) => (
              <div className="masonry-item" key={i} style={{ height: img.h }}>
                <img src={img.src} alt={img.alt} loading="lazy" style={{ height: "100%", objectFit: "cover" }} />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------- */
/* Location & Hours                                                         */
/* ----------------------------------------------------------------------- */

const HOURS = [
  { day: "Setiap Hari", time: "14.00 – 01.00" },
];

function LocationHours() {
  return (
    <section id="location" className="px-5 md:px-8 py-20 md:py-28 bg-charcoal-950">
      <div style={{ maxWidth: "1200px", margin: "0 auto" }} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div>
          <Reveal>
            <p className="eyebrow mb-3">Temukan Kami</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="font-display text-offwhite" style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)", textTransform: "uppercase", maxWidth: "18ch" }}>
              Sudut Cikande untuk kopi yang santai.
            </h2>
          </Reveal>

          <Reveal delay={160}>
            <div className="mt-10 flex gap-4">
              <MapPin size={22} className="text-bronze" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <p className="text-offwhite" style={{ fontWeight: 600 }}>Alamat</p>
                <p className="text-muted mt-1" style={{ lineHeight: 1.6 }}>
                  Jl. Raya Cikande, Cikande, Serang, Banten
                  <br />
                  <span style={{ fontSize: "0.8rem" }}>
                    (RUKO BELAKANG HOTEL SWISS BELLIN CIKANDE MODERN, Nambo Ilir, Kec. Kibin, Kabupaten Serang, Banten 42186)
                  </span>
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-8 flex gap-4">
              <Clock size={22} className="text-bronze" style={{ flexShrink: 0, marginTop: 2 }} />
              <div style={{ width: "100%" }}>
                <p className="text-offwhite" style={{ fontWeight: 600 }}>Jam Buka</p>
                <div className="mt-2" style={{ maxWidth: "26rem" }}>
                  {HOURS.map((h) => (
                    <div key={h.day} className="flex justify-between text-muted" style={{ fontSize: "0.92rem", padding: "0.35rem 0", borderBottom: "1px solid rgba(169,124,84,0.15)" }}>
                      <span>{h.day}</span>
                      <span className="font-mono">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href={SOCIAL.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Dapatkan Arah
                <ArrowUpRight size={16} />
              </a>
              <a
                href={SOCIAL.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <WhatsAppGlyph style={{ width: 16, height: 16 }} />
                Reservasi Meja
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div
            style={{
              position: "relative",
              border: "1px solid rgba(139,94,60,0.3)",
              minHeight: 380,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "var(--charcoal-800)",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <Insignia size={100} className="mx-auto" />
              <p className="text-muted mt-5" style={{ fontSize: "0.85rem", maxWidth: "22ch", margin: "1.25rem auto 0" }}>
                Buka peta untuk petunjuk arah lengkap menuju Nine Coffee &amp; Space, Cikande.
              </p>
              <a
                href={SOCIAL.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm mt-6"
                style={{ display: "inline-flex" }}
              >
                Buka di Google Maps
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------- */
/* Footer                                                                    */
/* ----------------------------------------------------------------------- */

function Footer() {
  return (
    <footer className="px-5 md:px-8 pt-16 pb-10 bg-charcoal-950">
      <div className="hairline mb-14" style={{ maxWidth: "1200px", margin: "0 auto 3.5rem" }} />
      <div style={{ maxWidth: "1200px", margin: "0 auto" }} className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div className="flex items-center gap-3">
          <Insignia size={100} />
          <div>
            <p className="font-display text-offwhite" style={{ fontSize: "1rem", letterSpacing: "0.06em" }}>
              NINE COFFEE &amp; SPACE
            </p>
            <p className="text-muted" style={{ fontSize: "0.78rem" }}>Cikande, Banten</p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-6">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={SOCIAL.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nine Coffee & Space di Instagram"
            className="text-muted"
          >
            <Instagram size={20} />
          </a>
          <a
            href={SOCIAL.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nine Coffee & Space di TikTok"
            className="text-muted"
          >
            <TikTokGlyph style={{ width: 20, height: 20 }} />
          </a>
          <a
            href={SOCIAL.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat dengan Nine Coffee & Space via WhatsApp"
            className="text-muted"
          >
            <WhatsAppGlyph style={{ width: 20, height: 20 }} />
          </a>
        </div>
      </div>

      <div className="hairline my-10" style={{ maxWidth: "1200px", margin: "2.5rem auto" }} />

      <p className="text-muted text-center" style={{ maxWidth: "1200px", margin: "0 auto", fontSize: "0.78rem" }}>
        © {new Date().getFullYear()} Nine Coffee &amp; Space, Cikande. All rights reserved.
      </p>
    </footer>
  );
}

/* ----------------------------------------------------------------------- */
/* Floating WhatsApp button                                                  */
/* ----------------------------------------------------------------------- */

function FloatingWhatsApp() {
  return (
    <a
      href={SOCIAL.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Chat dengan Nine Coffee & Space via WhatsApp"
    >
      <WhatsAppGlyph style={{ width: 26, height: 26 }} />
    </a>
  );
}

/* ----------------------------------------------------------------------- */
/* Root                                                                       */
/* ----------------------------------------------------------------------- */

export default function NineCoffeeSpace() {
  return (
    <div className="ncs-root">
      <SiteStyles />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Navbar />
        <Hero />
        <Features />
        <MenuSection />
        <Gallery />
        <LocationHours />
        <Footer />
      </div>
      <FloatingWhatsApp />
    </div>
  );
}
