/* AUTO-GENERATED from cms/template/*.njk by scripts/build-template.mjs. Do not edit. */
/* eslint-disable */
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["index.njk"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"seoTitle"), env.opts.autoescape);
output += "</title>\n  <meta name=\"description\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"seoDescription"), env.opts.autoescape);
output += "\">\n  <meta name=\"robots\" content=\"index, follow\">\n  <!-- Favicons -->\n  <link rel=\"icon\" type=\"image/svg+xml\" href=\"assets/hss-brandsymbol.svg\">\n  <link rel=\"icon\" type=\"image/png\" sizes=\"512x512\" href=\"assets/hamptons-favicon-dark-512.png\">\n  <link rel=\"apple-touch-icon\" sizes=\"512x512\" href=\"assets/hamptons-favicon-dark-512.png\">\n\n  <link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n  <link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n  <link href=\"https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500&family=Inter:wght@300;400;500&display=swap\" rel=\"stylesheet\">\n\n  <!-- Open Graph -->\n  <meta property=\"og:title\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"seoTitle"), env.opts.autoescape);
output += "\">\n  <meta property=\"og:description\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"ogDescription"), env.opts.autoescape);
output += "\">\n  <meta property=\"og:type\" content=\"website\">\n  <meta property=\"og:image\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"ogImage"), env.opts.autoescape);
output += "\">\n  <meta property=\"og:image:width\" content=\"1200\">\n  <meta property=\"og:image:height\" content=\"630\">\n\n  <!-- Twitter Card -->\n  <meta name=\"twitter:card\" content=\"summary_large_image\">\n  <meta name=\"twitter:title\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"seoTitle"), env.opts.autoescape);
output += "\">\n  <meta name=\"twitter:description\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"ogDescription"), env.opts.autoescape);
output += "\">\n  <meta name=\"twitter:image\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"twitterImage"), env.opts.autoescape);
output += "\">\n\n  <!-- Schema.org -->\n  <script type=\"application/ld+json\">\n  ";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.contextOrFrameLookup(context, frame, "jsonLd")), env.opts.autoescape);
output += "\n  </script>\n\n  <style>\n    /* ── Brand Fonts ── */\n    @font-face {\n      font-family: 'Canela';\n      src: url('assets/Canela-Light-Trial.otf') format('opentype');\n      font-weight: 300;\n      font-style: normal;\n      font-display: swap;\n    }\n    @font-face {\n      font-family: 'AirbnbCereal';\n      src: url('assets/AirbnbCereal_W_Md.otf') format('opentype');\n      font-weight: 500;\n      font-style: normal;\n      font-display: swap;\n    }\n\n    :root {\n      /* Brand palette */\n      --navy: #0D1B2A;\n      --forest: #1A3A2A;\n      --cream: #E2E1DE;\n      --stone: #C4B8A4;\n      --sage: #7A8C75;\n      --silver: #9B9E99;\n\n      /* Semantic tokens */\n      --bg-primary: var(--cream);\n      --bg-dark: var(--navy);\n      --bg-alt: #D6D5D1;\n      --text-primary: var(--navy);\n      --text-light: var(--cream);\n      --text-muted: var(--silver);\n      --border: rgba(13, 27, 42, 0.12);\n      --border-light: rgba(226, 225, 222, 0.2);\n\n      --font: 'Inter', 'Instrument Sans', 'AirbnbCereal', -apple-system, 'Helvetica Neue', Helvetica, Arial, sans-serif;\n      --font-display: 'Canela', Georgia, 'Times New Roman', serif;\n\n      --max-width: 1200px;\n      --star-url: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='127 83 132 133'%3E%3Cpath d='M192.924 215.853L185.517 173.711C183.983 164.98 177.638 158.481 168.86 156.937L127.273 149.611L169.317 142.086C177.627 140.598 183.993 134.242 185.466 125.886L192.991 83.1903L200.486 125.829C201.948 134.155 208.263 140.619 216.593 142.096L259.068 149.647L216.701 157.106C207.97 158.645 201.573 165.401 200.275 174.132L192.919 215.853H192.924Z' fill='white'/%3E%3C/svg%3E\");\n    }\n\n    *, *::before, *::after {\n      margin: 0; padding: 0; box-sizing: border-box;\n    }\n\n    html { scroll-behavior: smooth; scroll-padding-top: 72px; }\n\n    body {\n      font-family: var(--font);\n      font-weight: 400;\n      font-size: 15px;\n      line-height: 1.6;\n      color: var(--text-primary);\n      background: #fff;\n      margin: 0 20px 20px 20px;\n    }\n\n    /* ── Animations ── */\n    .fade-in {\n      opacity: 0;\n      transform: translateY(20px);\n      transition: opacity 0.7s ease, transform 0.7s ease;\n    }\n    .fade-in.visible {\n      opacity: 1;\n      transform: translateY(0);\n    }\n    .fade-in-delay-1 { transition-delay: 0.15s; }\n    .fade-in-delay-2 { transition-delay: 0.3s; }\n    .fade-in-delay-3 { transition-delay: 0.45s; }\n\n    /* ── Skip link ── */\n    .skip-link {\n      position: absolute; top: -100px; left: 16px;\n      background: var(--navy); color: var(--cream);\n      padding: 8px 16px; z-index: 1000;\n      font-size: 14px; text-decoration: none;\n    }\n    .skip-link:focus { top: 0; }\n\n    .section, .hero, .footer { position: relative; }\n\n    /* ── Brand Star Motif ── */\n    .section-star {\n      display: block;\n      width: 20px;\n      height: 20px;\n      margin: 0 auto;\n      -webkit-mask-image: var(--star-url);\n      mask-image: var(--star-url);\n      -webkit-mask-size: contain;\n      mask-size: contain;\n      -webkit-mask-repeat: no-repeat;\n      mask-repeat: no-repeat;\n    }\n    .section-star--cream {\n      background: var(--cream);\n      opacity: 0.25;\n    }\n    .section-star--stone {\n      background: var(--stone);\n      opacity: 0.35;\n    }\n    .section-star-wrap {\n      padding: 48px 0;\n    }\n    .section-star-wrap--navy { background: var(--navy); }\n    .section-star-wrap--cream { background: var(--bg-primary); }\n\n    /* ── Typography ── */\n    .label {\n      font-family: var(--font);\n      font-size: 10px; font-weight: 500;\n      letter-spacing: 0.14em; text-transform: uppercase;\n      color: var(--stone);\n    }\n\n    h1, h2, h3 {\n      font-family: var(--font-display);\n      font-weight: 300;\n      line-height: 1.15;\n      letter-spacing: -0.01em;\n      color: var(--text-primary);\n    }\n\n    /* ════════════════════════════════════\n       NAVIGATION\n    ════════════════════════════════════ */\n    .nav {\n      position: fixed; top: 0; left: 0; right: 0;\n      z-index: 110;\n      display: grid;\n      grid-template-columns: 1fr auto 1fr;\n      align-items: center;\n      padding: 0 36px; height: 72px;\n      background: #fff;\n      border-bottom: none;\n      transition: background 0.4s ease;\n    }\n    .nav.scrolled {\n      background: #fff;\n    }\n\n    .nav-logo {\n      justify-self: center;\n    }\n    .nav-logo svg {\n      height: 32px; width: auto;\n      display: block;\n    }\n    .nav-logo svg rect { stroke: var(--navy); transition: stroke 0.3s ease; }\n    .nav-logo svg path { fill: var(--navy); transition: fill 0.3s ease; }\n\n    .nav-links-left {\n      display: flex; align-items: center; gap: 28px;\n      list-style: none;\n      justify-self: start;\n    }\n    .nav-links-right {\n      display: flex; align-items: center; gap: 28px;\n      list-style: none;\n      justify-self: end;\n    }\n    .nav-links-left a,\n    .nav-links-right a {\n      font-family: var(--font);\n      font-size: 14px; font-weight: 400;\n      letter-spacing: 0.08em; text-transform: uppercase;\n      color: #0D1B2A; text-decoration: none;\n      transition: opacity 0.3s ease;\n    }\n    .nav-links-left a:hover,\n    .nav-links-right a:hover { color: #C4B8A4; opacity: 1; }\n    .nav-links-right .nav-phone {\n      font-family: var(--font);\n      font-size: 14px;\n      letter-spacing: 0.02em;\n      text-transform: none;\n    }\n    .nav-social {\n      display: flex; align-items: center; gap: 16px;\n    }\n    .nav-social a {\n      display: inline-flex; align-items: center; justify-content: center;\n      color: #0D1B2A;\n      transition: opacity 0.3s ease, color 0.3s ease;\n    }\n    .nav-social a:hover { color: #C4B8A4; }\n    .nav-social svg { width: 18px; height: 18px; display: block; }\n\n    .nav-toggle {\n      display: none;\n      background: none; border: none; cursor: pointer;\n      width: 28px; height: 20px;\n      position: relative; z-index: 110;\n    }\n    .nav-toggle span {\n      display: block; width: 100%; height: 1.5px;\n      background: var(--navy);\n      position: absolute; left: 0;\n      transition: transform 0.3s ease, opacity 0.3s ease, background 0.3s ease;\n    }\n    .nav-toggle span:nth-child(1) { top: 0; }\n    .nav-toggle span:nth-child(2) { top: 9px; }\n    .nav-toggle span:nth-child(3) { top: 18px; }\n    .nav-toggle.open span:nth-child(1) { transform: translateY(9px) rotate(45deg); }\n    .nav-toggle.open span:nth-child(2) { opacity: 0; }\n    .nav-toggle.open span:nth-child(3) { transform: translateY(-9px) rotate(-45deg); }\n\n    .nav-overlay {\n      position: fixed; inset: 0;\n      background: var(--navy);\n      z-index: 105;\n      flex-direction: column;\n      justify-content: flex-end;\n      padding: 0 32px 48px;\n      display: flex;\n      transform: translateY(-100%);\n      transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);\n    }\n    .nav-overlay.open {\n      transform: translateY(0);\n    }\n    .nav-overlay-links {\n      display: flex;\n      flex-direction: column;\n      gap: 20px;\n      margin-bottom: 32px;\n    }\n    .nav-overlay-links a {\n      font-family: var(--font-display);\n      font-size: 36px; font-weight: 300;\n      color: var(--cream); text-decoration: none;\n      letter-spacing: -0.01em;\n      line-height: 1.1;\n      opacity: 0;\n      transform: translateY(-12px);\n      transition: opacity 0.35s ease, transform 0.35s ease, color 0.3s ease;\n    }\n    .nav-overlay.open .nav-overlay-links a {\n      opacity: 1;\n      transform: translateY(0);\n    }\n    .nav-overlay.open .nav-overlay-links a:nth-child(1) { transition-delay: 0.15s; }\n    .nav-overlay.open .nav-overlay-links a:nth-child(2) { transition-delay: 0.2s; }\n    .nav-overlay.open .nav-overlay-links a:nth-child(3) { transition-delay: 0.25s; }\n    .nav-overlay.open .nav-overlay-links a:nth-child(4) { transition-delay: 0.3s; }\n    .nav-overlay-links a:hover { opacity: 0.6; }\n    .nav-overlay-contact {\n      display: flex;\n      flex-direction: column;\n      gap: 6px;\n      padding-top: 24px;\n      border-top: 1px solid rgba(226, 225, 222, 0.25);\n      opacity: 0;\n      transition: opacity 0.35s ease;\n      transition-delay: 0s;\n    }\n    .nav-overlay.open .nav-overlay-contact {\n      opacity: 1;\n      transition-delay: 0.35s;\n    }\n    .nav-overlay-contact a {\n      font-family: var(--font);\n      font-size: 14px; font-weight: 400;\n      letter-spacing: 0;\n      text-transform: none;\n      color: var(--stone); text-decoration: none;\n      transition: color 0.3s ease;\n    }\n    .nav-overlay-contact a:hover { color: var(--cream); }\n    .nav-overlay-social {\n      display: flex; align-items: center; gap: 20px;\n      margin-top: 16px;\n    }\n    .nav-overlay-social a {\n      display: inline-flex; align-items: center; justify-content: center;\n      color: var(--stone);\n      transition: color 0.3s ease;\n    }\n    .nav-overlay-social a:hover { color: var(--cream); }\n    .nav-overlay-social svg { width: 22px; height: 22px; display: block; }\n\n    @media (max-width: 767px) {\n      body { margin: 0; }\n      .nav-links-left, .nav-links-right { display: none; }\n      .nav {\n        grid-template-columns: auto 1fr auto;\n        padding: 0 20px;\n      }\n      .nav-logo { justify-self: start; }\n      .nav-toggle { display: block; justify-self: end; }\n    }\n\n    body.nav-open { overflow: hidden; }\n    body.nav-open .nav {\n      background: var(--navy);\n      transition: background 0.3s ease;\n    }\n    body.nav-open .nav-logo svg rect { stroke: var(--cream); }\n    body.nav-open .nav-logo svg path { fill: var(--cream); }\n    body.nav-open .nav-toggle span { background: var(--cream); }\n\n    /* ════════════════════════════════════\n       SECTION BASE\n    ════════════════════════════════════ */\n    .section {\n      padding: 100px 36px;\n      border-bottom: none;\n    }\n    .section-inner {\n      max-width: var(--max-width);\n      margin: 0 auto;\n    }\n\n    @media (max-width: 767px) {\n      .section { padding: 48px 20px; }\n    }\n\n    /* ════════════════════════════════════\n       HERO\n    ════════════════════════════════════ */\n    .hero {\n      background: var(--navy);\n      border-bottom: none;\n    }\n    .hero-inner {\n      display: flex; flex-direction: column;\n      align-items: center;\n      max-width: var(--max-width);\n      margin: 0 auto;\n      padding: 0 36px;\n    }\n    .hero-text {\n      display: flex; flex-direction: column;\n      align-items: center;\n      text-align: center;\n      padding: 192px 0 48px;\n      gap: 0;\n    }\n    .hero-label {\n      font-family: var(--font);\n      font-size: 14px; font-weight: 400;\n      letter-spacing: 0.1em; text-transform: uppercase;\n      line-height: 1.5;\n      color: var(--stone);\n      margin-bottom: 29px;\n    }\n    .hero h1 {\n      font-size: clamp(38px, 6vw, 80px);\n      color: var(--cream);\n      line-height: 1.05;\n      text-transform: uppercase;\n      margin-bottom: 22px;\n    }\n    .hero-sub {\n      font-family: var(--font);\n      font-size: 14px; font-weight: 400;\n      line-height: 1.5;\n      color: #fff;\n      text-transform: uppercase;\n      letter-spacing: 0.1em;\n      max-width: 520px;\n      margin-bottom: 32px;\n    }\n    .hero-cta {\n      display: inline-block;\n      font-family: var(--font);\n      font-size: 11px; font-weight: 500;\n      letter-spacing: 0.14em; text-transform: uppercase;\n      color: var(--stone);\n      border: none;\n      background: none;\n      padding: 0;\n      text-decoration: underline;\n      text-underline-offset: 3px;\n      text-decoration-thickness: 1px;\n      text-decoration-color: var(--stone);\n      transition: color 0.3s ease, text-decoration-color 0.3s ease;\n    }\n    .hero-cta:hover {\n      color: var(--cream);\n      text-decoration-color: var(--cream);\n    }\n\n    .hero-image-wrapper {\n      position: relative;\n      background: linear-gradient(to bottom, var(--navy) 50%, #9B9E99 50%);\n      padding: 48px 12% 0;\n    }\n    .hero-image {\n      position: relative;\n      width: 100%;\n      aspect-ratio: 16 / 9;\n      overflow: hidden;\n      border-radius: 0;\n      opacity: 0;\n      transform: translateY(20px);\n      animation: heroImageIn 1s ease 0.6s forwards;\n    }\n    @keyframes heroImageIn {\n      to { opacity: 1; transform: translateY(0); }\n    }\n    @keyframes kenBurns {\n      0% { transform: scale(1); }\n      100% { transform: scale(1.06); }\n    }\n    .hero-image img {\n      width: 100%; height: 100%;\n      object-fit: cover;\n      display: block;\n      animation: kenBurns 20s ease-in-out infinite alternate;\n      filter: saturate(0.85) brightness(0.95);\n    }\n    .hero-image::after {\n      display: none;\n    }\n\n    @media (max-width: 1023px) {\n      .hero-text { padding: 120px 0 40px; }\n      .hero-inner { padding: 0 24px; }\n      .hero-image-wrapper { padding: 40px 40px 0; }\n    }\n    @media (max-width: 767px) {\n      .hero-text { padding: 140px 0 32px; }\n      .hero-inner { padding: 0 20px; }\n      .hero h1 { font-size: 38px; }\n      .hero-label { font-size: 12px; font-weight: 300; }\n      .hero-sub { font-size: 12px; font-weight: 300; }\n      .hero-image-wrapper { padding: 32px 0 0; }\n      .hero-image { aspect-ratio: 4 / 3; border-radius: 0; }\n    }\n\n    /* ════════════════════════════════════\n       SERVICES\n    ════════════════════════════════════ */\n    .services {\n      background: #9B9E99;\n      padding-left: 12%;\n      padding-right: 12%;\n    }\n    .services > .section-inner {\n      max-width: none;\n    }\n    .services-header {\n      text-align: center;\n      margin-bottom: 88px;\n    }\n    .services-header .label {\n      font-family: var(--font);\n      font-size: 14px; font-weight: 400;\n      letter-spacing: 0.1em; text-transform: uppercase;\n      line-height: 1.5;\n      color: #333533;\n      margin-bottom: 29px;\n      display: block;\n    }\n    .services-header h2 {\n      font-size: clamp(38px, 6vw, 80px);\n      line-height: 1.05;\n      text-transform: uppercase;\n      max-width: 800px;\n      margin: 0 auto;\n      color: #151615;\n    }\n    .services-content {\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      gap: 64px;\n      align-items: start;\n    }\n    .services-cta {\n      display: inline-flex;\n      align-items: center;\n      gap: 10px;\n      font-family: var(--font);\n      font-size: 11px; font-weight: 500;\n      letter-spacing: 0.14em; text-transform: uppercase;\n      color: #333533;\n      border: none;\n      background: none;\n      padding: 0;\n      margin-top: 28px;\n      text-decoration: none;\n      transition: opacity 0.3s ease;\n    }\n    .services-cta img {\n      width: auto;\n      height: 11px;\n    }\n    .services-cta:hover {\n      opacity: 0.7;\n    }\n    .services-intro {\n      font-size: 15px; font-weight: 400;\n      color: #333533;\n      line-height: 1.8;\n      max-width: 480px;\n    }\n    .services-list {\n      display: flex;\n      flex-direction: column;\n      gap: 0;\n    }\n    .service-item {\n      padding: 28px 0 32px;\n      border-bottom: 1px solid #787A78;\n    }\n    .service-item:first-child {\n      padding-top: 0;\n    }\n    .service-item-header {\n      display: flex;\n      align-items: baseline;\n    }\n    .service-num { display: none; }\n    .service-item h3 {\n      font-family: var(--font);\n      font-size: 14px; font-weight: 500;\n      line-height: 1.5;\n      text-transform: uppercase;\n      letter-spacing: 0.1em;\n      color: #151615;\n    }\n    .service-item p {\n      font-size: 15px; font-weight: 400;\n      color: #333533;\n      line-height: 1.6;\n      margin-top: 12px;\n      padding-left: 0;\n    }\n\n    @media (max-width: 767px) {\n      .services { padding: 36px 20px; }\n      .services-header { margin-bottom: 20px; text-align: left; }\n      .services-header .label { margin-bottom: 20px; }\n      .services-header h2 { font-size: 32px; }\n      .services-cta { margin-top: 20px; }\n      .services-content { grid-template-columns: 1fr; gap: 48px; }\n      .service-item { padding: 20px 0 24px; }\n      .service-item:first-child { padding-top: 0; }\n      .service-item:last-child { border-bottom: none; }\n    }\n\n    /* ════════════════════════════════════\n       ABOUT\n    ════════════════════════════════════ */\n    .about {\n      background: var(--bg-primary);\n      padding-left: 12%;\n      padding-right: 12%;\n    }\n    .about > .section-inner {\n      max-width: none;\n    }\n    .about-grid {\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      gap: 64px;\n      align-items: start;\n    }\n    .about-text .label {\n      font-family: var(--font);\n      font-size: 14px; font-weight: 400;\n      letter-spacing: 0.1em; text-transform: uppercase;\n      line-height: 1.5;\n      color: var(--navy);\n      display: block;\n    }\n    .about-text h2 {\n      display: none;\n    }\n    .about-copy p {\n      font-size: 15px; font-weight: 400;\n      color: var(--navy);\n      line-height: 1.8;\n      margin-bottom: 20px;\n    }\n\n    .about-image {\n      display: none;\n    }\n\n    .trust-divider {\n      width: 100%;\n      height: 1px;\n      background: #B1B0AE;\n      margin: 48px 0 40px;\n    }\n    .trust-row {\n      display: flex;\n      flex-direction: column;\n      gap: 8px;\n    }\n    .trust-item {\n      border: none;\n      border-radius: 0;\n      padding: 0;\n      text-align: left;\n      background: none;\n      display: flex;\n      align-items: center;\n      gap: 14px;\n    }\n    .trust-item::before {\n      content: \"\";\n      display: inline-block;\n      width: 8px;\n      height: 8px;\n      flex-shrink: 0;\n      background: var(--navy);\n      opacity: 0.5;\n      -webkit-mask-image: var(--star-url);\n      mask-image: var(--star-url);\n      -webkit-mask-size: contain;\n      mask-size: contain;\n      -webkit-mask-repeat: no-repeat;\n      mask-repeat: no-repeat;\n    }\n    .trust-item span {\n      font-family: var(--font);\n      font-size: 12px; font-weight: 500;\n      letter-spacing: 0.08em; text-transform: uppercase;\n      color: var(--navy);\n      line-height: 1.8;\n      display: block;\n    }\n\n    @media (max-width: 1023px) {\n      .about-grid { grid-template-columns: 1fr; gap: 16px; }\n    }\n    @media (max-width: 767px) {\n      .about { padding: 48px 20px; }\n      .trust-divider { margin: 32px 0 28px; }\n      .trust-row { gap: 4px; }\n    }\n\n    /* ════════════════════════════════════\n       ABOUT IMAGE BREAK\n    ════════════════════════════════════ */\n    .about-image-break {\n      background: var(--bg-primary);\n      padding: 0 12%;\n    }\n    .about-image-break .break-image {\n      width: 100%;\n      aspect-ratio: 16 / 9;\n      overflow: hidden;\n    }\n    .about-image-break .break-image img {\n      width: 100%; height: 100%;\n      object-fit: cover;\n      display: block;\n      filter: saturate(0.85) brightness(0.95);\n    }\n    @media (max-width: 767px) {\n      .about-image-break { padding: 0; }\n    }\n\n    /* ════════════════════════════════════\n       SERVICE AREAS\n    ════════════════════════════════════ */\n    .areas {\n      background: var(--bg-primary);\n      padding-left: 12%;\n      padding-right: 12%;\n    }\n    .areas > .section-inner {\n      max-width: none;\n    }\n    .areas-header {\n      text-align: center;\n      margin-bottom: 48px;\n    }\n    .areas-header .label {\n      font-family: var(--font);\n      font-size: 14px; font-weight: 400;\n      letter-spacing: 0.1em; text-transform: uppercase;\n      line-height: 1.5;\n      color: var(--navy);\n      margin-bottom: 20px;\n      display: block;\n    }\n    .areas-header h2 {\n      font-size: clamp(30px, 5.5vw, 72px);\n      line-height: 1.05;\n      text-transform: uppercase;\n      color: var(--navy);\n    }\n    .areas-header p {\n      font-size: 15px; font-weight: 400;\n      color: var(--navy);\n      max-width: 580px;\n      margin: 20px auto 0;\n      line-height: 1.8;\n    }\n    .areas-list {\n      text-align: center;\n      font-family: var(--font);\n      font-size: 14px;\n      font-weight: 500;\n      font-style: normal;\n      text-transform: uppercase;\n      letter-spacing: 0.1em;\n      color: var(--text-primary);\n      line-height: 2.4;\n      max-width: 900px;\n      margin: 0 auto;\n      display: flex;\n      flex-wrap: wrap;\n      justify-content: center;\n      align-items: center;\n      gap: 0;\n    }\n    .areas-list .area-name {\n      display: inline-block;\n      padding: 6px 4px;\n      transition: color 0.3s ease, letter-spacing 0.3s ease;\n      cursor: default;\n    }\n    .areas-list .area-name:hover {\n      color: var(--stone);\n    }\n    .areas-list .sep {\n      display: inline-block;\n      width: 10px;\n      height: 10px;\n      margin: 0 12px;\n      vertical-align: middle;\n      background: var(--navy);\n      opacity: 0.5;\n      -webkit-mask-image: var(--star-url);\n      mask-image: var(--star-url);\n      -webkit-mask-size: contain;\n      mask-size: contain;\n      -webkit-mask-repeat: no-repeat;\n      mask-repeat: no-repeat;\n    }\n\n    /* ── Areas Marquee (mobile) ── */\n    .areas-marquee {\n      display: none;\n    }\n\n    @keyframes marqueeScroll {\n      0% { transform: translateX(0); }\n      100% { transform: translateX(-50%); }\n    }\n\n    @media (max-width: 767px) {\n      .areas { padding: 48px 0; }\n      .areas-header {\n        text-align: left;\n        margin-bottom: 40px;\n        padding: 0 20px;\n      }\n      .areas-header .label { margin-bottom: 20px; }\n      .areas-header h2 { font-size: 32px; }\n      .areas-hd-break { display: none; }\n      .areas-list { display: none; }\n      .areas-marquee {\n        display: block;\n        overflow: hidden;\n        -webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);\n        mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);\n      }\n      .areas-marquee-track {\n        display: flex;\n        align-items: center;\n        gap: 0;\n        width: max-content;\n        animation: marqueeScroll 45s linear infinite;\n      }\n      .areas-marquee-track:hover,\n      .areas-marquee-track:active {\n        animation-play-state: paused;\n      }\n      .areas-marquee-track .area-name {\n        font-family: var(--font);\n        font-size: 12px;\n        font-weight: 400;\n        text-transform: uppercase;\n        letter-spacing: 0.1em;\n        color: var(--text-primary);\n        white-space: nowrap;\n        padding: 0 6px;\n      }\n      .areas-marquee-track .sep {\n        display: inline-block;\n        width: 10px; height: 10px;\n        margin: 0 14px;\n        flex-shrink: 0;\n        background: var(--navy);\n        opacity: 0.4;\n        -webkit-mask-image: var(--star-url);\n        mask-image: var(--star-url);\n        -webkit-mask-size: contain;\n        mask-size: contain;\n        -webkit-mask-repeat: no-repeat;\n        mask-repeat: no-repeat;\n      }\n    }\n\n    @media (max-width: 767px) and (prefers-reduced-motion: reduce) {\n      .areas-marquee-track { animation: none; }\n    }\n\n    /* ════════════════════════════════════\n       BRAND PROMISE\n    ════════════════════════════════════ */\n    .testimonials {\n      background: var(--navy);\n      text-align: center;\n    }\n    .testimonial-quote-mark {\n      font-size: 36px;\n      color: var(--stone);\n      line-height: 0.8;\n      margin-bottom: 20px;\n      display: block;\n    }\n    .brand-promise-star {\n      display: block;\n      width: 28px;\n      height: 28px;\n      margin: 0 auto 28px;\n      background: var(--stone);\n      opacity: 0.5;\n      -webkit-mask-image: var(--star-url);\n      mask-image: var(--star-url);\n      -webkit-mask-size: contain;\n      mask-size: contain;\n      -webkit-mask-repeat: no-repeat;\n      mask-repeat: no-repeat;\n    }\n    .testimonial-text {\n      font-family: var(--font-display);\n      font-size: clamp(28px, 4vw, 48px);\n      font-weight: 300;\n      font-style: normal;\n      text-transform: uppercase;\n      color: var(--cream);\n      line-height: 1.1;\n      max-width: 800px;\n      margin: 0 auto;\n    }\n    .testimonial-attr {\n      font-family: var(--font);\n      font-size: 11px; font-weight: 500;\n      letter-spacing: 0.14em; text-transform: uppercase;\n      color: var(--stone);\n      margin-top: 28px;\n    }\n\n    /* ════════════════════════════════════\n       CLIENT TESTIMONIALS\n    ════════════════════════════════════ */\n    .client-testimonials {\n      background: #9B9E99;\n      padding-left: 12%;\n      padding-right: 12%;\n    }\n    .client-testimonials > .section-inner {\n      max-width: none;\n    }\n    .testimonials-header {\n      margin-bottom: 48px;\n    }\n    .testimonials-header .label {\n      font-family: var(--font);\n      font-size: 14px; font-weight: 400;\n      letter-spacing: 0.1em; text-transform: uppercase;\n      line-height: 1.5;\n      color: #333533;\n      display: block;\n    }\n    .testimonial-carousel {\n      position: relative;\n      overflow: hidden;\n    }\n    .testimonial-slide {\n      display: none;\n      opacity: 0;\n      transition: opacity 0.5s ease;\n    }\n    .testimonial-slide.active {\n      display: block;\n    }\n    .testimonial-slide.visible {\n      opacity: 1;\n    }\n    .testimonial-slide-text {\n      font-family: var(--font-display);\n      font-size: clamp(22px, 3vw, 32px);\n      font-weight: 300;\n      line-height: 1.4;\n      color: #151615;\n      margin-bottom: 20px;\n    }\n    .testimonial-slide-attr {\n      font-family: var(--font);\n      font-size: 12px; font-weight: 500;\n      letter-spacing: 0.1em; text-transform: uppercase;\n      color: #333533;\n    }\n    .testimonial-nav {\n      display: flex;\n      align-items: center;\n      gap: 20px;\n      margin-top: 48px;\n    }\n    .testimonial-dots {\n      display: flex;\n      gap: 8px;\n    }\n    .testimonial-dot {\n      width: 8px;\n      height: 8px;\n      border-radius: 50%;\n      background: #787A78;\n      border: none;\n      padding: 0;\n      cursor: pointer;\n      transition: background 0.3s ease;\n    }\n    .testimonial-dot.active {\n      background: #333533;\n    }\n    .testimonial-dot:hover {\n      background: #333533;\n    }\n    .testimonial-arrows {\n      display: flex;\n      gap: 12px;\n      margin-left: auto;\n    }\n    .testimonial-arrow {\n      width: 36px;\n      height: 36px;\n      border: 1px solid #787A78;\n      border-radius: 50%;\n      background: none;\n      cursor: pointer;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      transition: border-color 0.3s ease, opacity 0.3s ease;\n      padding: 0;\n    }\n    .testimonial-arrow:hover {\n      border-color: #333533;\n    }\n    .testimonial-arrow svg {\n      width: 14px;\n      height: 14px;\n    }\n    .testimonial-arrow--prev svg {\n      transform: rotate(180deg);\n    }\n\n    @media (max-width: 767px) {\n      .client-testimonials { padding: 48px 20px; }\n      .testimonials-header { margin-bottom: 32px; }\n      .testimonial-nav { margin-top: 32px; }\n    }\n\n    /* ════════════════════════════════════\n       CONTACT\n    ════════════════════════════════════ */\n    .contact {\n      background: var(--navy);\n      padding-left: 12%;\n      padding-right: 12%;\n    }\n    .contact > .section-inner {\n      max-width: none;\n    }\n    .contact-header {\n      text-align: center;\n      margin-bottom: 64px;\n    }\n    .contact-header .label {\n      font-family: var(--font);\n      font-size: 14px; font-weight: 400;\n      letter-spacing: 0.1em; text-transform: uppercase;\n      line-height: 1.5;\n      color: var(--stone);\n      margin-bottom: 29px;\n      display: block;\n    }\n    .contact-header h2 {\n      font-size: clamp(38px, 6vw, 80px);\n      line-height: 1.05;\n      text-transform: uppercase;\n      color: var(--cream);\n    }\n    .contact-grid {\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      gap: 64px;\n      align-items: start;\n    }\n    .contact-info-block {\n      margin-bottom: 32px;\n    }\n    .contact-info-block .contact-label {\n      font-family: var(--font);\n      font-size: 14px; font-weight: 500;\n      letter-spacing: 0.1em; text-transform: uppercase;\n      color: var(--stone);\n      display: block;\n      margin-bottom: 8px;\n    }\n    .contact-detail {\n      font-size: 15px; font-weight: 400;\n      color: var(--cream);\n      text-decoration: none;\n      display: block;\n      transition: opacity 0.3s ease;\n    }\n    a.contact-detail:hover { opacity: 0.6; }\n\n    /* ── Form ── */\n    .contact-form-wrap {\n      background: transparent;\n      border: none;\n      border-radius: 0;\n      padding: 0;\n    }\n    .form-group {\n      margin-bottom: 32px;\n      position: relative;\n    }\n    .form-group label {\n      display: block;\n      font-family: var(--font);\n      font-size: 14px; font-weight: 500;\n      letter-spacing: 0.08em; text-transform: uppercase;\n      color: var(--stone);\n      margin-bottom: 8px;\n    }\n    .form-group input,\n    .form-group textarea {\n      width: 100%;\n      font-family: var(--font);\n      font-size: 14px; font-weight: 400;\n      color: var(--cream);\n      background: transparent;\n      border: none;\n      border-bottom: 1px solid var(--border-light);\n      padding: 10px 0;\n      outline: none;\n      border-radius: 0;\n      -webkit-appearance: none;\n      transition: border-bottom-color 0.4s ease, color 0.3s ease;\n    }\n    .form-group input:focus,\n    .form-group textarea:focus {\n      border-bottom-color: var(--stone);\n      color: var(--stone);\n    }\n    .form-group textarea {\n      resize: vertical;\n      min-height: 80px;\n    }\n    .form-group input::placeholder,\n    .form-group textarea::placeholder { color: rgba(155, 158, 153, 0.4); }\n    .form-group input:-webkit-autofill,\n    .form-group input:-webkit-autofill:hover,\n    .form-group input:-webkit-autofill:focus,\n    .form-group textarea:-webkit-autofill {\n      -webkit-box-shadow: 0 0 0 1000px var(--navy) inset;\n      -webkit-text-fill-color: var(--cream);\n      caret-color: var(--cream);\n      transition: background-color 5000s ease-in-out 0s;\n    }\n\n    /* Field states */\n    .form-group.filled input,\n    .form-group.filled textarea {\n      border-bottom-color: var(--stone);\n    }\n    .form-group.invalid input,\n    .form-group.invalid textarea {\n      border-bottom-color: #C47A6E;\n    }\n    .form-group .field-error {\n      font-family: var(--font);\n      font-size: 12px; font-weight: 400;\n      color: #C47A6E;\n      overflow: hidden;\n      max-height: 0;\n      opacity: 0;\n      transition: max-height 0.3s ease, opacity 0.3s ease;\n      display: block;\n    }\n    .form-group.invalid .field-error {\n      max-height: 28px;\n      opacity: 1;\n      margin-top: 8px;\n    }\n\n    .form-group-checkboxes {\n      margin-bottom: 32px;\n    }\n    .form-group-checkboxes label.checkbox-heading {\n      font-family: var(--font);\n      font-size: 14px; font-weight: 500;\n      letter-spacing: 0.08em; text-transform: uppercase;\n      color: var(--stone);\n      display: block;\n      margin-bottom: 16px;\n    }\n    .checkbox-grid {\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      gap: 12px 32px;\n      padding-bottom: 24px;\n      border-bottom: 1px solid var(--border-light);\n    }\n    .checkbox-item {\n      display: flex;\n      align-items: center;\n      gap: 10px;\n      cursor: pointer;\n      opacity: 0.4;\n      transition: opacity 0.3s ease;\n    }\n    .checkbox-item:hover {\n      opacity: 0.7;\n    }\n    .checkbox-item.selected {\n      opacity: 1;\n    }\n    .checkbox-item input[type=\"checkbox\"] {\n      width: 16px;\n      height: 16px;\n      border: 1px solid var(--border-light);\n      border-radius: 2px;\n      background: transparent;\n      -webkit-appearance: none;\n      appearance: none;\n      cursor: pointer;\n      flex-shrink: 0;\n      transition: background 0.2s ease, border-color 0.2s ease;\n    }\n    .checkbox-item input[type=\"checkbox\"]:checked {\n      background: var(--cream);\n      border-color: var(--cream);\n    }\n    .checkbox-item span {\n      font-family: var(--font);\n      font-size: 14px; font-weight: 400;\n      color: var(--cream);\n    }\n\n    .form-submit {\n      display: inline-flex;\n      align-items: center;\n      gap: 10px;\n      font-family: var(--font);\n      font-size: 11px; font-weight: 500;\n      letter-spacing: 0.14em; text-transform: uppercase;\n      color: var(--cream);\n      background: none;\n      border: none;\n      padding: 24px 0 0;\n      width: 100%;\n      cursor: pointer;\n      transition: opacity 0.3s ease;\n    }\n    .form-submit:hover { opacity: 0.7; }\n    .form-submit:disabled { opacity: 0.4; cursor: default; }\n    .form-submit.sending {\n      animation: submitPulse 1.5s ease-in-out infinite;\n    }\n    @keyframes submitPulse {\n      0%, 100% { opacity: 0.4; }\n      50% { opacity: 0.7; }\n    }\n    .form-submit img {\n      width: auto;\n      height: 11px;\n      filter: brightness(0) invert(1);\n    }\n    .form-error {\n      font-size: 13px; font-weight: 400;\n      color: var(--stone);\n      margin-top: 16px;\n      min-height: 0;\n    }\n\n    /* ── Success Modal ── */\n    .form-modal-overlay {\n      display: none;\n      position: fixed;\n      inset: 0;\n      background: rgba(13, 27, 42, 0.92);\n      backdrop-filter: blur(8px);\n      -webkit-backdrop-filter: blur(8px);\n      z-index: 200;\n      align-items: center;\n      justify-content: center;\n      padding: 20px;\n      opacity: 0;\n      transition: opacity 0.4s ease;\n    }\n    .form-modal-overlay.visible { display: flex; }\n    .form-modal-overlay.active { opacity: 1; }\n    .form-modal {\n      background: var(--navy);\n      border: 1px solid rgba(226, 225, 222, 0.08);\n      padding: 64px 48px 48px;\n      max-width: 520px;\n      width: 100%;\n      text-align: center;\n      transform: translateY(16px);\n      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);\n    }\n    .form-modal-overlay.active .form-modal { transform: translateY(0); }\n    .form-modal-symbol {\n      display: block;\n      margin: 0 auto 32px;\n    }\n    .form-modal-symbol svg {\n      width: 48px;\n      height: auto;\n    }\n    .form-modal-symbol svg rect { stroke: var(--cream); }\n    .form-modal-symbol svg path { fill: var(--cream); }\n    .form-modal h3 {\n      font-family: var(--font-display);\n      font-size: clamp(32px, 4vw, 42px);\n      font-weight: 300;\n      letter-spacing: 0.04em;\n      text-transform: uppercase;\n      margin-bottom: 20px;\n      color: var(--cream);\n    }\n    .form-modal p {\n      font-family: var(--font);\n      font-size: 14px; font-weight: 400;\n      color: rgba(226, 225, 222, 0.7);\n      line-height: 1.7;\n      margin-bottom: 32px;\n    }\n    .form-modal p a {\n      color: var(--cream);\n      font-weight: 500;\n      text-decoration: none;\n    }\n    .form-modal p a:hover { text-decoration: underline; }\n    .form-modal-close {\n      font-family: var(--font);\n      font-size: 11px; font-weight: 500;\n      letter-spacing: 0.14em; text-transform: uppercase;\n      color: rgba(226, 225, 222, 0.5);\n      background: none;\n      border: none;\n      padding: 8px 16px;\n      cursor: pointer;\n      transition: color 0.3s ease;\n    }\n    .form-modal-close:hover { color: var(--cream); }\n    @media (max-width: 767px) {\n      .form-modal { padding: 48px 28px 40px; }\n    }\n\n    @media (max-width: 1023px) {\n      .contact-grid { grid-template-columns: 1fr; }\n    }\n    @media (max-width: 767px) {\n      .contact { padding: 48px 20px 32px; }\n      .contact-header { margin-bottom: 32px; }\n      .contact-header h2 { font-size: 32px; }\n      .contact-grid { gap: 32px; }\n      .checkbox-grid { grid-template-columns: 1fr; }\n    }\n\n    /* ════════════════════════════════════\n       FOOTER\n    ════════════════════════════════════ */\n    .footer {\n      background: #fff;\n      padding: 80px 36px 32px;\n      text-align: center;\n      border-top: none;\n    }\n    .footer-logo {\n      display: block;\n      margin: 0 auto 64px;\n    }\n    .footer-logo img {\n      height: auto;\n      width: 100%;\n      max-width: 520px;\n      display: block;\n      margin: 0 auto;\n    }\n    .footer-nav {\n      display: flex;\n      justify-content: center;\n      gap: 36px;\n      margin-bottom: 32px;\n    }\n    .footer-nav a {\n      font-family: var(--font);\n      font-size: 12px; font-weight: 400;\n      letter-spacing: 0.08em; text-transform: uppercase;\n      color: var(--navy);\n      text-decoration: none;\n      transition: opacity 0.3s ease;\n    }\n    .footer-nav a:hover { opacity: 0.6; }\n    .footer-social {\n      display: flex;\n      justify-content: center;\n      gap: 20px;\n      margin-bottom: 32px;\n    }\n    .footer-social a {\n      display: inline-flex;\n      align-items: center;\n      justify-content: center;\n      color: var(--navy);\n      transition: opacity 0.3s ease;\n    }\n    .footer-social a:hover { opacity: 0.6; }\n    .footer-social svg { width: 22px; height: 22px; display: block; }\n    .footer-sister {\n      margin-bottom: 32px;\n      font-family: var(--font);\n      font-size: 12px; font-weight: 400;\n      letter-spacing: 0.08em; text-transform: uppercase;\n      color: rgba(13, 27, 42, 0.7);\n    }\n    .footer-sister a { color: var(--navy); font-weight: 500; text-underline-offset: 3px; transition: opacity 0.3s ease; }\n    .footer-sister a:hover { opacity: 0.6; }\n    .footer-copy {\n      font-family: var(--font);\n      font-size: 12px; font-weight: 400;\n      letter-spacing: 0.1em; text-transform: uppercase;\n      color: rgba(13, 27, 42, 0.4);\n      padding-top: 32px;\n      border-top: 1px solid rgba(13, 27, 42, 0.1);\n    }\n    @media (max-width: 767px) {\n      .footer { padding: 48px 20px 32px; }\n      .footer-logo img { max-width: 300px; }\n      .footer-nav { flex-wrap: wrap; gap: 20px; }\n      .footer-nav a { font-size: 12px; }\n    }\n\n    /* ── Focus visible ── */\n    :focus-visible {\n      outline: 2px solid var(--stone);\n      outline-offset: 3px;\n    }\n  </style>\n</head>\n<body>\n\n<a href=\"#main\" class=\"skip-link\">Skip to content</a>\n\n<!-- ════════════════════════════════════════════\n     NAVIGATION\n════════════════════════════════════════════ -->\n<nav class=\"nav\" id=\"nav\" role=\"navigation\" aria-label=\"Main navigation\">\n  <ul class=\"nav-links-left\">\n    <li><a href=\"#services\">Services</a></li>\n    <li><a href=\"#areas\">Areas</a></li>\n    <li><a href=\"#about\">About</a></li>\n  </ul>\n\n  <a href=\"#hero\" class=\"nav-logo\" aria-label=\"Hamptons Spotless Services — Home\">\n    <svg width=\"381\" height=\"295\" viewBox=\"0 0 381 295\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"HSS monogram\">\n      <rect x=\"4.65\" y=\"4.65\" width=\"371.71\" height=\"284.98\" rx=\"57.3\" stroke=\"#E2E1DE\" stroke-width=\"9.29\"/>\n      <path d=\"M58.85 245.69V246.39H114.88V245.69C103.47 228.05 101.05 218.37 101.05 194.51V104.54C101.05 80.67 103.47 70.99 114.88 53.35V52.66H58.85V53.35C69.92 70.99 72.69 81.02 72.69 104.54V194.51C72.69 218.02 69.92 228.05 58.85 245.69Z\" fill=\"#E2E1DE\"/>\n      <path d=\"M192.92 215.85L185.52 173.71C183.98 164.98 177.64 158.48 168.86 156.94L127.27 149.61L169.32 142.09C177.63 140.6 183.99 134.24 185.47 125.89L192.99 83.19L200.49 125.83C201.95 134.16 208.26 140.62 216.59 142.1L259.07 149.65L216.7 157.11C207.97 158.65 201.57 165.4 200.28 174.13L192.92 215.85Z\" fill=\"#E2E1DE\"/>\n      <path d=\"M271.46 245.69V246.39H327.49V245.69C316.07 228.05 313.65 218.37 313.65 194.51V104.54C313.65 80.67 316.07 70.99 327.49 53.35V52.66H271.46V53.35C282.53 70.99 285.29 81.02 285.29 104.54V194.51C285.29 218.02 282.53 228.05 271.46 245.69Z\" fill=\"#E2E1DE\"/>\n    </svg>\n  </a>\n\n  <ul class=\"nav-links-right\">\n    <li><a href=\"#contact\">Contact</a></li>\n    <li class=\"nav-social\">\n      <a href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"instagramUrl"), env.opts.autoescape);
output += "\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Hamptons Spotless Services on Instagram\">\n        <svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n          <rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"1.6\"/>\n          <circle cx=\"12\" cy=\"12\" r=\"4.2\" stroke=\"currentColor\" stroke-width=\"1.6\"/>\n          <circle cx=\"17.4\" cy=\"6.6\" r=\"1.2\" fill=\"currentColor\"/>\n        </svg>\n      </a>\n      <a href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"facebookUrl"), env.opts.autoescape);
output += "\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Hamptons Spotless Services on Facebook\">\n        <svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n          <path d=\"M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99C18.34 21.13 22 16.99 22 12Z\" fill=\"currentColor\"/>\n        </svg>\n      </a>\n    </li>\n    <li><a href=\"tel:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"phoneTel"), env.opts.autoescape);
output += "\" class=\"nav-phone\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"phoneDisplay"), env.opts.autoescape);
output += "</a></li>\n  </ul>\n\n  <button class=\"nav-toggle\" id=\"nav-toggle\" aria-label=\"Toggle menu\" aria-expanded=\"false\">\n    <span></span><span></span><span></span>\n  </button>\n</nav>\n\n<div class=\"nav-overlay\" id=\"nav-overlay\">\n  <div class=\"nav-overlay-links\">\n    <a href=\"#services\">Services</a>\n    <a href=\"#areas\">Areas</a>\n    <a href=\"#about\">About</a>\n    <a href=\"#contact\">Contact</a>\n  </div>\n  <div class=\"nav-overlay-contact\">\n    <a href=\"tel:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"phoneTel"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"phoneDisplay"), env.opts.autoescape);
output += "</a>\n    <a href=\"mailto:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"email"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"email"), env.opts.autoescape);
output += "</a>\n    <div class=\"nav-overlay-social\">\n      <a href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"instagramUrl"), env.opts.autoescape);
output += "\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Hamptons Spotless Services on Instagram\">\n        <svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n          <rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"1.6\"/>\n          <circle cx=\"12\" cy=\"12\" r=\"4.2\" stroke=\"currentColor\" stroke-width=\"1.6\"/>\n          <circle cx=\"17.4\" cy=\"6.6\" r=\"1.2\" fill=\"currentColor\"/>\n        </svg>\n      </a>\n      <a href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"facebookUrl"), env.opts.autoescape);
output += "\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Hamptons Spotless Services on Facebook\">\n        <svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n          <path d=\"M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99C18.34 21.13 22 16.99 22 12Z\" fill=\"currentColor\"/>\n        </svg>\n      </a>\n    </div>\n  </div>\n</div>\n\n<!-- ════════════════════════════════════════════\n     HERO\n════════════════════════════════════════════ -->\n<section class=\"hero\" id=\"hero\">\n  <div class=\"hero-inner\">\n    <div class=\"hero-text\">\n      <span class=\"hero-label fade-in\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"heroLabel"), env.opts.autoescape);
output += "</span>\n      <h1 class=\"fade-in fade-in-delay-1\">";
frame = frame.push();
var t_3 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"heroHeadingLines");
if(t_3) {t_3 = runtime.fromIterator(t_3);
var t_2 = t_3.length;
for(var t_1=0; t_1 < t_3.length; t_1++) {
var t_4 = t_3[t_1];
frame.set("line", t_4);
frame.set("loop.index", t_1 + 1);
frame.set("loop.index0", t_1);
frame.set("loop.revindex", t_2 - t_1);
frame.set("loop.revindex0", t_2 - t_1 - 1);
frame.set("loop.first", t_1 === 0);
frame.set("loop.last", t_1 === t_2 - 1);
frame.set("loop.length", t_2);
output += runtime.suppressValue(t_4, env.opts.autoescape);
if(!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"last")) {
output += "<br>";
;
}
;
}
}
frame = frame.pop();
output += "</h1>\n      <p class=\"hero-sub fade-in fade-in-delay-2\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"heroSubtext"), env.opts.autoescape);
output += "</p>\n      <a href=\"#contact\" class=\"hero-cta fade-in fade-in-delay-3\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"heroCtaText"), env.opts.autoescape);
output += "</a>\n    </div>\n  </div>\n</section>\n<div class=\"hero-image-wrapper\">\n  <div class=\"hero-image fade-in fade-in-delay-1\">\n    <img src=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"heroImage")),"src"), env.opts.autoescape);
output += "\" alt=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"heroImage")),"alt"), env.opts.autoescape);
output += "\" loading=\"eager\">\n  </div>\n</div>\n\n<main id=\"main\">\n\n<!-- ════════════════════════════════════════════\n     SERVICES\n════════════════════════════════════════════ -->\n<section class=\"section services\" id=\"services\">\n  <div class=\"section-inner\">\n    <div class=\"services-header fade-in\">\n      <span class=\"label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"servicesLabel"), env.opts.autoescape);
output += "</span>\n      <h2>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"servicesHeading"), env.opts.autoescape);
output += "</h2>\n    </div>\n    <div class=\"services-content\">\n      <div class=\"services-intro fade-in\">\n        <p>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"servicesIntro"), env.opts.autoescape);
output += "</p>\n        <a href=\"#contact\" class=\"services-cta fade-in\"><img src=\"assets/hamptons-arrow.svg\" alt=\"\" aria-hidden=\"true\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"servicesCtaText"), env.opts.autoescape);
output += "</a>\n      </div>\n      <div class=\"services-list\">";
frame = frame.push();
var t_7 = runtime.contextOrFrameLookup(context, frame, "services");
if(t_7) {t_7 = runtime.fromIterator(t_7);
var t_6 = t_7.length;
for(var t_5=0; t_5 < t_7.length; t_5++) {
var t_8 = t_7[t_5];
frame.set("service", t_8);
frame.set("loop.index", t_5 + 1);
frame.set("loop.index0", t_5);
frame.set("loop.revindex", t_6 - t_5);
frame.set("loop.revindex0", t_6 - t_5 - 1);
frame.set("loop.first", t_5 === 0);
frame.set("loop.last", t_5 === t_6 - 1);
frame.set("loop.length", t_6);
output += "\n        <div class=\"service-item fade-in\">\n          <div class=\"service-item-header\">\n            <span class=\"service-num\">";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"index") < 10) {
output += "0";
;
}
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"index"), env.opts.autoescape);
output += "</span>\n            <h3>";
output += runtime.suppressValue(runtime.memberLookup((t_8),"title"), env.opts.autoescape);
output += "</h3>\n          </div>\n          <p>";
output += runtime.suppressValue(runtime.memberLookup((t_8),"description"), env.opts.autoescape);
output += "</p>\n        </div>";
;
}
}
frame = frame.pop();
output += "\n      </div>\n    </div>\n  </div>\n</section>\n\n\n<!-- ════════════════════════════════════════════\n     SERVICE AREAS\n════════════════════════════════════════════ -->\n<section class=\"section areas\" id=\"areas\">\n  <div class=\"section-inner\">\n    <div class=\"areas-header fade-in\">\n      <span class=\"label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"areasLabel"), env.opts.autoescape);
output += "</span>\n      <h2>";
frame = frame.push();
var t_11 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"areasHeadingLines");
if(t_11) {t_11 = runtime.fromIterator(t_11);
var t_10 = t_11.length;
for(var t_9=0; t_9 < t_11.length; t_9++) {
var t_12 = t_11[t_9];
frame.set("line", t_12);
frame.set("loop.index", t_9 + 1);
frame.set("loop.index0", t_9);
frame.set("loop.revindex", t_10 - t_9);
frame.set("loop.revindex0", t_10 - t_9 - 1);
frame.set("loop.first", t_9 === 0);
frame.set("loop.last", t_9 === t_10 - 1);
frame.set("loop.length", t_10);
output += runtime.suppressValue(t_12, env.opts.autoescape);
if(!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"last")) {
output += "<br class=\"areas-hd-break\">";
;
}
;
}
}
frame = frame.pop();
output += "</h2>\n      <p>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"areasIntro"), env.opts.autoescape);
output += "</p>\n    </div>\n    <div class=\"areas-list fade-in\">";
frame = frame.push();
var t_15 = runtime.contextOrFrameLookup(context, frame, "areas");
if(t_15) {t_15 = runtime.fromIterator(t_15);
var t_14 = t_15.length;
for(var t_13=0; t_13 < t_15.length; t_13++) {
var t_16 = t_15[t_13];
frame.set("area", t_16);
frame.set("loop.index", t_13 + 1);
frame.set("loop.index0", t_13);
frame.set("loop.revindex", t_14 - t_13);
frame.set("loop.revindex0", t_14 - t_13 - 1);
frame.set("loop.first", t_13 === 0);
frame.set("loop.last", t_13 === t_14 - 1);
frame.set("loop.length", t_14);
output += "\n      <span class=\"area-name\">";
output += runtime.suppressValue(runtime.memberLookup((t_16),"name"), env.opts.autoescape);
output += "</span>";
if(!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"last")) {
output += "<span class=\"sep\"></span>";
;
}
;
}
}
frame = frame.pop();
output += "\n    </div>\n    <div class=\"areas-marquee fade-in\">\n      <div class=\"areas-marquee-track\">";
frame = frame.push();
var t_19 = runtime.contextOrFrameLookup(context, frame, "areas");
if(t_19) {t_19 = runtime.fromIterator(t_19);
var t_18 = t_19.length;
for(var t_17=0; t_17 < t_19.length; t_17++) {
var t_20 = t_19[t_17];
frame.set("area", t_20);
frame.set("loop.index", t_17 + 1);
frame.set("loop.index0", t_17);
frame.set("loop.revindex", t_18 - t_17);
frame.set("loop.revindex0", t_18 - t_17 - 1);
frame.set("loop.first", t_17 === 0);
frame.set("loop.last", t_17 === t_18 - 1);
frame.set("loop.length", t_18);
output += "\n        <span class=\"area-name\">";
output += runtime.suppressValue(runtime.memberLookup((t_20),"name"), env.opts.autoescape);
output += "</span><span class=\"sep\"></span>";
;
}
}
frame = frame.pop();
frame = frame.push();
var t_23 = runtime.contextOrFrameLookup(context, frame, "areas");
if(t_23) {t_23 = runtime.fromIterator(t_23);
var t_22 = t_23.length;
for(var t_21=0; t_21 < t_23.length; t_21++) {
var t_24 = t_23[t_21];
frame.set("area", t_24);
frame.set("loop.index", t_21 + 1);
frame.set("loop.index0", t_21);
frame.set("loop.revindex", t_22 - t_21);
frame.set("loop.revindex0", t_22 - t_21 - 1);
frame.set("loop.first", t_21 === 0);
frame.set("loop.last", t_21 === t_22 - 1);
frame.set("loop.length", t_22);
output += "\n        <span class=\"area-name\">";
output += runtime.suppressValue(runtime.memberLookup((t_24),"name"), env.opts.autoescape);
output += "</span><span class=\"sep\"></span>";
;
}
}
frame = frame.pop();
output += "\n      </div>\n    </div>\n  </div>\n</section>\n\n<div class=\"about-image-break\">\n  <div class=\"break-image fade-in\">\n    <img src=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"aboutImage")),"src"), env.opts.autoescape);
output += "\" alt=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"aboutImage")),"alt"), env.opts.autoescape);
output += "\" loading=\"lazy\">\n  </div>\n</div>\n\n<!-- ════════════════════════════════════════════\n     ABOUT\n════════════════════════════════════════════ -->\n<section class=\"section about\" id=\"about\">\n  <div class=\"section-inner\">\n    <div class=\"about-grid\">\n      <div class=\"about-text\">\n        <span class=\"label fade-in\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"aboutLabel"), env.opts.autoescape);
output += "</span>\n      </div>\n      <div class=\"about-copy fade-in\">";
frame = frame.push();
var t_27 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"aboutParagraphs");
if(t_27) {t_27 = runtime.fromIterator(t_27);
var t_26 = t_27.length;
for(var t_25=0; t_25 < t_27.length; t_25++) {
var t_28 = t_27[t_25];
frame.set("paragraph", t_28);
frame.set("loop.index", t_25 + 1);
frame.set("loop.index0", t_25);
frame.set("loop.revindex", t_26 - t_25);
frame.set("loop.revindex0", t_26 - t_25 - 1);
frame.set("loop.first", t_25 === 0);
frame.set("loop.last", t_25 === t_26 - 1);
frame.set("loop.length", t_26);
output += "\n        <p>";
output += runtime.suppressValue(t_28, env.opts.autoescape);
output += "</p>";
;
}
}
frame = frame.pop();
output += "\n        <div class=\"trust-divider\"></div>\n        <div class=\"trust-row\">";
frame = frame.push();
var t_31 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"trustPoints");
if(t_31) {t_31 = runtime.fromIterator(t_31);
var t_30 = t_31.length;
for(var t_29=0; t_29 < t_31.length; t_29++) {
var t_32 = t_31[t_29];
frame.set("point", t_32);
frame.set("loop.index", t_29 + 1);
frame.set("loop.index0", t_29);
frame.set("loop.revindex", t_30 - t_29);
frame.set("loop.revindex0", t_30 - t_29 - 1);
frame.set("loop.first", t_29 === 0);
frame.set("loop.last", t_29 === t_30 - 1);
frame.set("loop.length", t_30);
output += "\n          <div class=\"trust-item\">\n            <span>";
output += runtime.suppressValue(t_32, env.opts.autoescape);
output += "</span>\n          </div>";
;
}
}
frame = frame.pop();
output += "\n        </div>\n      </div>\n    </div>\n  </div>\n</section>\n\n\n<!-- ════════════════════════════════════════════\n     TESTIMONIALS\n════════════════════════════════════════════ -->\n<section class=\"section client-testimonials\" id=\"client-testimonials\">\n  <div class=\"section-inner\">\n    <div class=\"testimonials-header fade-in\">\n      <span class=\"label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"testimonialsLabel"), env.opts.autoescape);
output += "</span>\n    </div>\n    <div class=\"testimonial-carousel fade-in\" id=\"testimonial-carousel\">";
frame = frame.push();
var t_35 = runtime.contextOrFrameLookup(context, frame, "testimonials");
if(t_35) {t_35 = runtime.fromIterator(t_35);
var t_34 = t_35.length;
for(var t_33=0; t_33 < t_35.length; t_33++) {
var t_36 = t_35[t_33];
frame.set("t", t_36);
frame.set("loop.index", t_33 + 1);
frame.set("loop.index0", t_33);
frame.set("loop.revindex", t_34 - t_33);
frame.set("loop.revindex0", t_34 - t_33 - 1);
frame.set("loop.first", t_33 === 0);
frame.set("loop.last", t_33 === t_34 - 1);
frame.set("loop.length", t_34);
output += "\n      <div class=\"testimonial-slide";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"first")) {
output += " active";
;
}
output += "\">\n        <p class=\"testimonial-slide-text\">\"";
output += runtime.suppressValue(runtime.memberLookup((t_36),"quote"), env.opts.autoescape);
output += "\"</p>\n        <p class=\"testimonial-slide-attr\">";
output += runtime.suppressValue(runtime.memberLookup((t_36),"attribution"), env.opts.autoescape);
output += "</p>\n      </div>";
;
}
}
frame = frame.pop();
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "testimonials")),"length") > 1) {
output += "\n      <div class=\"testimonial-nav\">\n        <div class=\"testimonial-dots\">";
frame = frame.push();
var t_39 = runtime.contextOrFrameLookup(context, frame, "testimonials");
if(t_39) {t_39 = runtime.fromIterator(t_39);
var t_38 = t_39.length;
for(var t_37=0; t_37 < t_39.length; t_37++) {
var t_40 = t_39[t_37];
frame.set("t", t_40);
frame.set("loop.index", t_37 + 1);
frame.set("loop.index0", t_37);
frame.set("loop.revindex", t_38 - t_37);
frame.set("loop.revindex0", t_38 - t_37 - 1);
frame.set("loop.first", t_37 === 0);
frame.set("loop.last", t_37 === t_38 - 1);
frame.set("loop.length", t_38);
output += "\n          <button class=\"testimonial-dot";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"first")) {
output += " active";
;
}
output += "\" aria-label=\"Go to testimonial ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"index"), env.opts.autoescape);
output += "\"></button>";
;
}
}
frame = frame.pop();
output += "\n        </div>\n        <div class=\"testimonial-arrows\">\n          <button class=\"testimonial-arrow testimonial-arrow--prev\" aria-label=\"Previous testimonial\">\n            <svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\" stroke=\"#333533\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>\n          </button>\n          <button class=\"testimonial-arrow testimonial-arrow--next\" aria-label=\"Next testimonial\">\n            <svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\" stroke=\"#333533\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>\n          </button>\n        </div>\n      </div>";
;
}
output += "\n    </div>\n  </div>\n</section>\n\n<!-- ════════════════════════════════════════════\n     CONTACT\n════════════════════════════════════════════ -->\n<section class=\"section contact\" id=\"contact\">\n  <div class=\"section-inner\">\n    <div class=\"contact-header fade-in\">\n      <span class=\"label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"contactLabel"), env.opts.autoescape);
output += "</span>\n      <h2>";
frame = frame.push();
var t_43 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"contactHeadingLines");
if(t_43) {t_43 = runtime.fromIterator(t_43);
var t_42 = t_43.length;
for(var t_41=0; t_41 < t_43.length; t_41++) {
var t_44 = t_43[t_41];
frame.set("line", t_44);
frame.set("loop.index", t_41 + 1);
frame.set("loop.index0", t_41);
frame.set("loop.revindex", t_42 - t_41);
frame.set("loop.revindex0", t_42 - t_41 - 1);
frame.set("loop.first", t_41 === 0);
frame.set("loop.last", t_41 === t_42 - 1);
frame.set("loop.length", t_42);
output += runtime.suppressValue(t_44, env.opts.autoescape);
if(!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"last")) {
output += "<br>";
;
}
;
}
}
frame = frame.pop();
output += "</h2>\n    </div>\n    <div class=\"contact-grid\">\n      <div class=\"contact-info fade-in\">\n        <div class=\"contact-info-block\">\n          <span class=\"contact-label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"contactPhoneLabel"), env.opts.autoescape);
output += "</span>\n          <a href=\"tel:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"phoneTel"), env.opts.autoescape);
output += "\" class=\"contact-detail\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"phoneDisplay"), env.opts.autoescape);
output += "</a>\n        </div>\n        <div class=\"contact-info-block\">\n          <span class=\"contact-label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"contactEmailLabel"), env.opts.autoescape);
output += "</span>\n          <a href=\"mailto:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"email"), env.opts.autoescape);
output += "\" class=\"contact-detail\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"email"), env.opts.autoescape);
output += "</a>\n        </div>\n      </div>\n\n      <div class=\"contact-form-wrap fade-in\">\n        <form id=\"contact-form\" action=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"contactFormAction"), env.opts.autoescape);
output += "\" method=\"POST\">\n          <input type=\"text\" name=\"_gotcha\" style=\"display:none\" tabindex=\"-1\" autocomplete=\"off\">\n\n          <div class=\"form-group\">\n            <label for=\"name\">Name</label>\n            <input type=\"text\" id=\"name\" name=\"Name\" required placeholder=\"Enter your full name\" spellcheck=\"false\" autocomplete=\"name\">\n            <span class=\"field-error\">Please enter your name</span>\n          </div>\n          <div class=\"form-group\">\n            <label for=\"email\">Email</label>\n            <input type=\"email\" id=\"email\" name=\"Email\" required placeholder=\"Enter a valid email address\">\n            <span class=\"field-error\">Please enter a valid email address</span>\n          </div>\n          <div class=\"form-group\">\n            <label for=\"phone\">Phone</label>\n            <input type=\"tel\" id=\"phone\" name=\"Phone\" placeholder=\"Enter your best contact number\">\n          </div>\n          <div class=\"form-group-checkboxes\">\n            <label class=\"checkbox-heading\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"contactFormHeading"), env.opts.autoescape);
output += "</label>\n            <div class=\"checkbox-grid\">";
frame = frame.push();
var t_47 = runtime.contextOrFrameLookup(context, frame, "services");
if(t_47) {t_47 = runtime.fromIterator(t_47);
var t_46 = t_47.length;
for(var t_45=0; t_45 < t_47.length; t_45++) {
var t_48 = t_47[t_45];
frame.set("service", t_48);
frame.set("loop.index", t_45 + 1);
frame.set("loop.index0", t_45);
frame.set("loop.revindex", t_46 - t_45);
frame.set("loop.revindex0", t_46 - t_45 - 1);
frame.set("loop.first", t_45 === 0);
frame.set("loop.last", t_45 === t_46 - 1);
frame.set("loop.length", t_46);
if(runtime.memberLookup((t_48),"showInContactForm")) {
output += "\n              <label class=\"checkbox-item\">\n                <input type=\"checkbox\" name=\"Service\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_48),"title"), env.opts.autoescape);
output += "\">\n                <span>";
output += runtime.suppressValue(runtime.memberLookup((t_48),"title"), env.opts.autoescape);
output += "</span>\n              </label>";
;
}
;
}
}
frame = frame.pop();
output += "\n              <label class=\"checkbox-item\">\n                <input type=\"checkbox\" name=\"Service\" value=\"Other\">\n                <span>Other</span>\n              </label>\n            </div>\n          </div>\n          <div class=\"form-group\">\n            <label for=\"message\">Message</label>\n            <textarea id=\"message\" name=\"Message\" rows=\"4\" placeholder=\"Tell us about your home and how we can help\"></textarea>\n          </div>\n          <button type=\"submit\" class=\"form-submit\"><img src=\"assets/hamptons-arrow.svg\" alt=\"\" aria-hidden=\"true\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"contactSubmitText"), env.opts.autoescape);
output += "</button>\n          <p id=\"form-error\" class=\"form-error\"></p>\n        </form>\n      </div>\n    </div>\n  </div>\n</section>\n\n</main>\n\n<!-- ════════════════════════════════════════════\n     FOOTER\n════════════════════════════════════════════ -->\n<footer class=\"footer\">\n  <div class=\"footer-logo\">\n    <img src=\"assets/hamptons-combinationlogo-dark.svg\" alt=\"Hamptons Spotless Services\">\n  </div>\n  <nav class=\"footer-nav\" aria-label=\"Footer navigation\">\n    <a href=\"#services\">Services</a>\n    <a href=\"#areas\">Areas</a>\n    <a href=\"#about\">About</a>\n    <a href=\"#contact\">Contact</a>\n    <a href=\"tel:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"phoneTel"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"phoneDisplay"), env.opts.autoescape);
output += "</a>\n  </nav>\n  <div class=\"footer-social\">\n    <a href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"instagramUrl"), env.opts.autoescape);
output += "\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Hamptons Spotless Services on Instagram\">\n      <svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n        <rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\" rx=\"5\" stroke=\"currentColor\" stroke-width=\"1.6\"/>\n        <circle cx=\"12\" cy=\"12\" r=\"4.2\" stroke=\"currentColor\" stroke-width=\"1.6\"/>\n        <circle cx=\"17.4\" cy=\"6.6\" r=\"1.2\" fill=\"currentColor\"/>\n      </svg>\n    </a>\n    <a href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"facebookUrl"), env.opts.autoescape);
output += "\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Hamptons Spotless Services on Facebook\">\n      <svg viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n        <path d=\"M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99C18.34 21.13 22 16.99 22 12Z\" fill=\"currentColor\"/>\n      </svg>\n    </a>\n  </div>";
if(runtime.contextOrFrameLookup(context, frame, "showTalent")) {
output += "\n  <p class=\"footer-sister\">Hiring for your property? <a href=\"https://hamptonstalent.com/\">Hamptons Talent</a></p>";
;
}
output += "\n  <p class=\"footer-copy\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"footerCopyright"), env.opts.autoescape);
output += "</p>\n</footer>\n\n<div class=\"form-modal-overlay\" id=\"form-modal\">\n  <div class=\"form-modal\">\n    <span class=\"form-modal-symbol\">\n      <svg width=\"381\" height=\"295\" viewBox=\"0 0 381 295\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n        <rect x=\"4.65\" y=\"4.65\" width=\"371.71\" height=\"284.98\" rx=\"57.3\" stroke=\"#E2E1DE\" stroke-width=\"9.29\"/>\n        <path d=\"M58.85 245.69V246.39H114.88V245.69C103.47 228.05 101.05 218.37 101.05 194.51V104.54C101.05 80.67 103.47 70.99 114.88 53.35V52.66H58.85V53.35C69.92 70.99 72.69 81.02 72.69 104.54V194.51C72.69 218.02 69.92 228.05 58.85 245.69Z\" fill=\"#E2E1DE\"/>\n        <path d=\"M192.92 215.85L185.52 173.71C183.98 164.98 177.64 158.48 168.86 156.94L127.27 149.61L169.32 142.09C177.63 140.6 183.99 134.24 185.47 125.89L192.99 83.19L200.49 125.83C201.95 134.16 208.26 140.62 216.59 142.1L259.07 149.65L216.7 157.11C207.97 158.65 201.57 165.4 200.28 174.13L192.92 215.85Z\" fill=\"#E2E1DE\"/>\n        <path d=\"M271.46 245.69V246.39H327.49V245.69C316.07 228.05 313.65 218.37 313.65 194.51V104.54C313.65 80.67 316.07 70.99 327.49 53.35V52.66H271.46V53.35C282.53 70.99 285.29 81.02 285.29 104.54V194.51C285.29 218.02 282.53 228.05 271.46 245.69Z\" fill=\"#E2E1DE\"/>\n      </svg>\n    </span>\n    <h3>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"successModalHeading"), env.opts.autoescape);
output += "</h3>\n    <p>";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"successModalBodyHtml")), env.opts.autoescape);
output += " <a href=\"tel:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"phoneTel"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"phoneDisplay"), env.opts.autoescape);
output += "</a>.</p>\n    <button class=\"form-modal-close\" id=\"form-modal-close\">Close</button>\n  </div>\n</div>\n\n<!-- ════════════════════════════════════════════\n     SCRIPTS\n════════════════════════════════════════════ -->\n<script>\n(function() {\n  // ── Nav scroll state ──\n  var nav = document.getElementById('nav');\n  var hero = document.getElementById('hero');\n  if (nav && hero) {\n    var navObs = new IntersectionObserver(function(entries) {\n      nav.classList.toggle('scrolled', !entries[0].isIntersecting);\n    }, { threshold: 0.05 });\n    navObs.observe(hero);\n  }\n\n  // ── Mobile nav toggle ──\n  var toggle = document.getElementById('nav-toggle');\n  var overlay = document.getElementById('nav-overlay');\n  if (toggle && overlay) {\n    toggle.addEventListener('click', function() {\n      var isOpen = toggle.classList.toggle('open');\n      overlay.classList.toggle('open');\n      document.body.classList.toggle('nav-open');\n      toggle.setAttribute('aria-expanded', isOpen);\n    });\n    overlay.querySelectorAll('a').forEach(function(link) {\n      link.addEventListener('click', function() {\n        toggle.classList.remove('open');\n        overlay.classList.remove('open');\n        document.body.classList.remove('nav-open');\n        toggle.setAttribute('aria-expanded', 'false');\n      });\n    });\n  }\n\n  // ── Fade-in on scroll ──\n  var fadeEls = document.querySelectorAll('.fade-in');\n  if (fadeEls.length && 'IntersectionObserver' in window) {\n    var fadeObs = new IntersectionObserver(function(entries) {\n      entries.forEach(function(entry) {\n        if (entry.isIntersecting) {\n          entry.target.classList.add('visible');\n          fadeObs.unobserve(entry.target);\n        }\n      });\n    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });\n    fadeEls.forEach(function(el) { fadeObs.observe(el); });\n  }\n\n  // ── Contact form ──\n  var form = document.getElementById('contact-form');\n  if (form) {\n    var formWrap = form.closest('.contact-form-wrap');\n    var btnLabel = '";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"contactSubmitText"), env.opts.autoescape);
output += "';\n\n    // Validate on blur for required fields\n    form.querySelectorAll('input[required]').forEach(function(input) {\n      input.addEventListener('blur', function() {\n        var group = input.closest('.form-group');\n        if (!input.value.trim() || (input.type === 'email' && !input.validity.valid)) {\n          group.classList.add('invalid');\n          group.classList.remove('filled');\n        } else {\n          group.classList.remove('invalid');\n          group.classList.add('filled');\n        }\n      });\n      input.addEventListener('input', function() {\n        var group = input.closest('.form-group');\n        if (input.value.trim() && (input.type !== 'email' || input.validity.valid)) {\n          group.classList.remove('invalid');\n          group.classList.add('filled');\n        }\n      });\n    });\n\n    // Filled state for optional fields\n    form.querySelectorAll('input:not([required]), textarea').forEach(function(input) {\n      input.addEventListener('blur', function() {\n        var group = input.closest('.form-group');\n        if (group) group.classList.toggle('filled', !!input.value.trim());\n      });\n    });\n\n    // Modal\n    var modal = document.getElementById('form-modal');\n    var modalClose = document.getElementById('form-modal-close');\n\n    function showModal() {\n      modal.classList.add('visible');\n      requestAnimationFrame(function() {\n        requestAnimationFrame(function() {\n          modal.classList.add('active');\n        });\n      });\n    }\n    function closeModal() {\n      modal.classList.remove('active');\n      setTimeout(function() { modal.classList.remove('visible'); }, 400);\n    }\n    modalClose.addEventListener('click', closeModal);\n    modal.addEventListener('click', function(e) {\n      if (e.target === modal) closeModal();\n    });\n\n    form.addEventListener('submit', function(e) {\n      e.preventDefault();\n\n      // Validate all required fields\n      var valid = true;\n      form.querySelectorAll('input[required]').forEach(function(input) {\n        var group = input.closest('.form-group');\n        if (!input.value.trim() || (input.type === 'email' && !input.validity.valid)) {\n          group.classList.add('invalid');\n          group.classList.remove('filled');\n          valid = false;\n        }\n      });\n      if (!valid) return;\n\n      var btn = form.querySelector('.form-submit');\n      var btnText = btn.childNodes;\n      for (var i = btnText.length - 1; i >= 0; i--) {\n        if (btnText[i].nodeType === 3) { btnText[i].textContent = 'Sending\\u2026'; break; }\n      }\n      btn.disabled = true;\n      btn.classList.add('sending');\n\n      fetch(form.action, {\n        method: 'POST',\n        body: new FormData(form),\n        headers: { 'Accept': 'application/json' }\n      }).then(function(response) {\n        btn.classList.remove('sending');\n        btn.disabled = false;\n        for (var i = btn.childNodes.length - 1; i >= 0; i--) {\n          if (btn.childNodes[i].nodeType === 3) { btn.childNodes[i].textContent = btnLabel; break; }\n        }\n        if (response.ok) {\n          form.reset();\n          form.querySelectorAll('.form-group').forEach(function(g) {\n            g.classList.remove('filled', 'invalid');\n          });\n          showModal();\n        } else {\n          document.getElementById('form-error').textContent = 'Something went wrong. Please try calling us at ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"phoneDisplay"), env.opts.autoescape);
output += ".';\n        }\n      }).catch(function() {\n        btn.classList.remove('sending');\n        btn.disabled = false;\n        for (var i = btn.childNodes.length - 1; i >= 0; i--) {\n          if (btn.childNodes[i].nodeType === 3) { btn.childNodes[i].textContent = btnLabel; break; }\n        }\n        document.getElementById('form-error').textContent = 'Something went wrong. Please try calling us at ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"phoneDisplay"), env.opts.autoescape);
output += ".';\n      });\n    });\n  }\n\n  // ── Testimonial carousel ──\n  var carousel = document.getElementById('testimonial-carousel');\n  if (carousel) {\n    var slides = carousel.querySelectorAll('.testimonial-slide');\n    var dots = carousel.querySelectorAll('.testimonial-dot');\n    var prevBtn = carousel.querySelector('.testimonial-arrow--prev');\n    var nextBtn = carousel.querySelector('.testimonial-arrow--next');\n    var current = 0;\n\n    slides[0].classList.add('visible');\n\n    if (slides.length > 1 && prevBtn && nextBtn) {\n      function goToSlide(index) {\n        slides[current].classList.remove('visible');\n        dots[current].classList.remove('active');\n        setTimeout(function() {\n          slides[current].classList.remove('active');\n          current = (index + slides.length) % slides.length;\n          slides[current].classList.add('active');\n          dots[current].classList.add('active');\n          requestAnimationFrame(function() {\n            requestAnimationFrame(function() {\n              slides[current].classList.add('visible');\n            });\n          });\n        }, 300);\n      }\n\n      prevBtn.addEventListener('click', function() { goToSlide(current - 1); });\n      nextBtn.addEventListener('click', function() { goToSlide(current + 1); });\n      dots.forEach(function(dot, i) {\n        dot.addEventListener('click', function() { goToSlide(i); });\n      });\n    }\n  }\n\n  // ── Checkbox selected state ──\n  document.querySelectorAll('.checkbox-item input[type=\"checkbox\"]').forEach(function(cb) {\n    cb.addEventListener('change', function() {\n      cb.closest('.checkbox-item').classList.toggle('selected', cb.checked);\n    });\n  });\n\n})();\n</script>\n\n</body>\n</html>\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();

(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["talent.njk"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<!DOCTYPE html>\n<html lang=\"en\" data-hero=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"heroStyle"), env.opts.autoescape);
output += "\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"seoTitle"), env.opts.autoescape);
output += "</title>\n  <meta name=\"description\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"seoDescription"), env.opts.autoescape);
output += "\">\n  ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"preview")) {
output += "<meta name=\"robots\" content=\"noindex, nofollow\">";
;
}
else {
output += "<link rel=\"canonical\" href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"url"), env.opts.autoescape);
output += "\">";
;
}
output += "\n  <meta property=\"og:type\" content=\"website\">\n  <meta property=\"og:site_name\" content=\"Hamptons Talent\">\n  <meta property=\"og:title\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"seoTitle"), env.opts.autoescape);
output += "\">\n  <meta property=\"og:description\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"seoDescription"), env.opts.autoescape);
output += "\">\n  <meta property=\"og:url\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"url"), env.opts.autoescape);
output += "\">\n  <link rel=\"icon\" type=\"image/svg+xml\" href=\"assets/talent/ht-brandmark-navy.svg\">\n\n  <script>\n    (function () {\n      /* Page-load animation: only when the page opens at the top and motion is welcome */\n      if (!location.hash && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {\n        document.documentElement.classList.add('intro');\n      }\n    })();\n  </script>\n\n  <script type=\"application/ld+json\">\n";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.contextOrFrameLookup(context, frame, "jsonLd")), env.opts.autoescape);
output += "\n  </script>\n\n  <link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n  <link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n  <link href=\"https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap\" rel=\"stylesheet\">\n\n  <style>\n    @font-face {\n      font-family: 'Canela';\n      src: url('assets/Canela-Light-Trial.otf') format('opentype');\n      font-weight: 300;\n      font-style: normal;\n      font-display: swap;\n    }\n\n    /* ── Tokens ─────────────────────────────────────────── */\n    :root {\n      /* Primitives */\n      --white: #FFFFFF;\n      --cream: #E2E1DE;\n      --fog: #D6D5D1;\n      --stone: #C4B8A4;\n      --navy: #0D1B2A;\n      --cream-alpha-25: rgba(226, 225, 222, 0.25);\n      --cream-alpha-70: rgba(226, 225, 222, 0.7);\n      --navy-alpha-8: rgba(13, 27, 42, 0.08);\n      --navy-alpha-20: rgba(13, 27, 42, 0.2);\n      --navy-alpha-70: rgba(13, 27, 42, 0.7);\n      --navy-alpha-85: rgba(13, 27, 42, 0.85);\n\n      /* Colour jobs */\n      --ht-color-bg: var(--white);\n      --ht-color-bg-surface: var(--cream);\n      --ht-color-bg-surface-brand: var(--stone);\n      --ht-color-bg-fill-primary: var(--navy);\n      --ht-color-bg-fill-selected: var(--navy);\n      --ht-color-bg-fill-secondary-hover: var(--navy-alpha-8);\n      --ht-color-bg-placeholder: var(--fog);\n      --ht-color-text: var(--navy);\n      --ht-color-text-body: var(--navy-alpha-85); /* body copy and eyebrows: a step lighter than headlines */\n      --ht-color-text-muted: var(--navy-alpha-70);\n      --ht-color-text-on-fill-primary: var(--cream);\n      --ht-color-text-on-fill-primary-muted: var(--cream-alpha-70);\n      --ht-color-border-on-fill-primary: var(--cream-alpha-25);\n      --ht-color-icon-on-fill-primary: var(--cream);\n      --ht-color-border: var(--navy-alpha-20);\n      --ht-color-border-strong: var(--navy);\n      --ht-color-border-selected: var(--navy);\n      --ht-color-icon: var(--navy);\n\n      --ht-color-bg-surface-lead: var(--ht-color-bg-surface-brand); /* gold: hero, placements, how it works */\n\n      /* Spacing scale: 4 8 12 16 20 24 32 40 48 64 100 */\n      --frame: 20px;\n      --side: max(64px, calc((100% - 1360px) / 2)); /* 64px lines the content up with the side by side hero */\n      --section: 100px;\n      --head-gap: 64px;\n\n      --font-display: 'Canela', Georgia, 'Times New Roman', serif;\n      --font-text: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;\n    }\n    @media (max-width: 1199px) {\n      :root { --side: 64px; --section: 64px; --head-gap: 48px; }\n    }\n    @media (max-width: 767px) {\n      :root { --frame: 0px; --side: 20px; --section: 48px; --head-gap: 40px; }\n    }\n\n    /* ── Base ───────────────────────────────────────────── */\n    *, *::before, *::after { box-sizing: border-box; }\n    html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }\n    @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }\n    body {\n      margin: 0;\n      background: var(--ht-color-bg);\n      color: var(--ht-color-text);\n      font-family: var(--font-text);\n      font-size: 15px;\n      line-height: 24px;\n      -webkit-font-smoothing: antialiased;\n      -moz-osx-font-smoothing: grayscale;\n      overflow-wrap: break-word;\n    }\n    h1, h2, h3, p, ul, fieldset, legend { margin: 0; padding: 0; }\n    ul { list-style: none; }\n    fieldset { border: 0; min-width: 0; }\n    a { color: inherit; text-decoration: none; }\n    img { display: block; max-width: 100%; }\n    button, input, textarea { font: inherit; color: inherit; }\n    :focus-visible { outline: 2px solid var(--ht-color-border-strong); outline-offset: 3px; }\n    .visually-hidden {\n      position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;\n      overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;\n    }\n\n    /* ── Text styles (one per kind of text) ─────────────── */\n    .t-display, .t-heading {\n      font-family: var(--font-display);\n      font-weight: 300;\n      letter-spacing: -0.01em;\n      line-height: 1.06;\n      line-height: round(1.06em, 1px); /* whole pixels, so sections meet without hairline gaps */\n      text-transform: uppercase;\n    }\n    .t-display { font-size: clamp(35px, 3.82vw, 55px); }\n    .t-heading { font-size: 32px; }\n    @media (min-width: 1200px) { .t-heading { font-size: clamp(30px, 2.5vw, 40px); } }\n    .t-body { font-size: 15px; line-height: 24px; color: var(--ht-color-text-body); }\n    .t-label { font-size: 14px; line-height: 21px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ht-color-text-body); }\n    .t-title { font-size: 14px; line-height: 21px; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase; }\n    .t-small { font-size: 12px; line-height: 18px; letter-spacing: 0.1em; text-transform: uppercase; }\n    .t-small--strong { font-weight: 500; }\n    .t-input { font-size: 14px; line-height: 20px; }\n    .t-link { font-size: 12px; line-height: 16px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; }\n    .muted { color: var(--ht-color-text-muted); }\n\n    @media (max-width: 767px) {\n      /* Sized so each phrase holds on one line: 25px sections and 27px hero at 375, in step with the screen width */\n      .t-display, .t-heading { font-size: min(28px, 6.66vw); }\n      h1.t-display { font-size: min(32px, 7.15vw); }\n      .nav__menu-links.t-display { font-size: min(32px, 8.53vw); }\n      h1 br, h2 br { display: none; } /* no forced breaks on phones: headlines wrap naturally */\n      .t-label { font-size: 12px; line-height: 18px; }\n    }\n\n    .balance { text-wrap: balance; } /* evens the lines so no word is left alone at the end */\n\n    /* ── Frame ──────────────────────────────────────────── */\n    .page { padding: 0 var(--frame) var(--frame); }\n\n    /* ── Navigation ─────────────────────────────────────── */\n    .nav {\n      position: relative;\n      display: flex; align-items: center; justify-content: space-between;\n      height: 72px; padding-inline: 16px;\n      background: var(--ht-color-bg);\n    }\n    .nav__links { display: flex; gap: 32px; flex: 1 1 0; }\n    .nav__links--right { justify-content: flex-end; }\n    .nav__links a { white-space: nowrap; }\n    .nav__links a:hover, .footer__nav a:hover { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 4px; }\n    .nav__mark img { width: 41.4px; height: 32px; }\n    .nav__mark { position: relative; display: block; }\n    .nav__mark-on-fill { position: absolute; left: 0; top: 0; opacity: 0; transition: opacity 0.3s ease; }\n    /* Menu button: three lines that fold into a cross */\n    .nav__toggle {\n      display: none; position: relative;\n      width: 44px; height: 44px; padding: 0; border: 0; background: none; cursor: pointer;\n    }\n    .nav__toggle span {\n      position: absolute; right: 0; display: block; width: 19px; height: 1.5px; background: var(--ht-color-icon);\n      transition: transform 0.3s ease, opacity 0.3s ease, background 0.3s ease;\n    }\n    .nav__toggle span:nth-child(1) { top: 15px; }\n    .nav__toggle span:nth-child(2) { top: 21px; }\n    .nav__toggle span:nth-child(3) { top: 27px; }\n    .nav__toggle[aria-expanded=\"true\"] span:nth-child(1) { transform: translateY(6px) rotate(45deg); }\n    .nav__toggle[aria-expanded=\"true\"] span:nth-child(2) { opacity: 0; }\n    .nav__toggle[aria-expanded=\"true\"] span:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }\n    .nav__menu { display: none; }\n    @media (max-width: 1099px) { .nav__links { gap: 20px; } }\n\n    @media (max-width: 1023px) {\n      .nav { height: 64px; padding-inline: 20px; }\n      .nav__links { display: none; }\n      .nav__toggle { display: flex; }\n      /* Phone and tablet menu: a full-screen panel that slides down from behind the nav bar,\n         links set at the bottom and arriving one after another (same layout and motion as Hamptons Spotless) */\n      .nav { z-index: 110; transition: background 0.4s ease; }\n      .nav__menu {\n        position: fixed; inset: 0; z-index: 105;\n        display: flex; flex-direction: column; justify-content: flex-end;\n        padding: 0 32px 48px;\n        background: var(--ht-color-bg-fill-primary);\n        transform: translateY(-100%); visibility: hidden;\n        transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), visibility 0s 0.45s;\n      }\n      .nav__menu.is-open { transform: translateY(0); visibility: visible; transition-delay: 0s; }\n      .nav__menu-links { display: flex; flex-direction: column; gap: 20px; margin-bottom: 32px; }\n      .nav__menu-links a {\n        color: var(--ht-color-text-on-fill-primary); line-height: 1.1;\n        opacity: 0; transform: translateY(-12px);\n        transition: opacity 0.35s ease, transform 0.35s ease;\n      }\n      .nav__menu.is-open .nav__menu-links a { opacity: 1; transform: translateY(0); }\n      .nav__menu.is-open .nav__menu-links a:nth-child(1) { transition-delay: 0.15s; }\n      .nav__menu.is-open .nav__menu-links a:nth-child(2) { transition-delay: 0.2s; }\n      .nav__menu.is-open .nav__menu-links a:nth-child(3) { transition-delay: 0.25s; }\n      .nav__menu.is-open .nav__menu-links a:nth-child(4) { transition-delay: 0.3s; }\n      /* The sister company: a row of its own, full width, with the arrow that marks a link */\n      .nav__menu-sister {\n        display: flex; align-items: center; justify-content: space-between; padding-block: 20px;\n        border-top: 1px solid var(--ht-color-border-on-fill-primary);\n        color: var(--ht-color-text-on-fill-primary);\n        opacity: 0; transition: opacity 0.35s ease;\n      }\n      .nav__menu-sister svg { flex: none; width: 14px; height: 14px; }\n      .nav__menu.is-open .nav__menu-sister { opacity: 1; transition-delay: 0.35s; }\n      .nav__menu-contact {\n        display: flex; flex-direction: column; gap: 6px; padding-top: 24px;\n        border-top: 1px solid var(--ht-color-border-on-fill-primary);\n        color: var(--ht-color-text-on-fill-primary-muted);\n        opacity: 0; transition: opacity 0.35s ease;\n      }\n      .nav__menu.is-open .nav__menu-contact { opacity: 1; transition-delay: 0.4s; }\n      /* While the menu is open: the page holds still and the nav bar takes the panel's colour */\n      html.nav-open, html.nav-open body { overflow: hidden; }\n      /* The bar is pinned over the panel while it is open; the page keeps the bar's 64px so nothing shifts */\n      html.nav-open .nav { position: fixed; top: 0; left: 0; right: 0; padding-inline: calc(20px + var(--frame)); }\n      html.nav-open .page { padding-top: 64px; }\n      html.nav-open .nav { background: var(--ht-color-bg-fill-primary); transition: background 0.3s ease; }\n      html.nav-open .nav__mark-on-fill { opacity: 1; }\n      html.nav-open .nav__toggle span { background: var(--ht-color-icon-on-fill-primary); }\n    }\n    @media (min-width: 768px) and (max-width: 1023px) { .nav__menu { padding-inline: calc(20px + var(--frame)); } } /* links line up with the logo */\n    @media (max-width: 1023px) and (prefers-reduced-motion: reduce) {\n      .nav, .nav__menu, .nav__menu-links a, .nav__menu-sister, .nav__menu-contact, .nav__toggle span, .nav__mark-on-fill { transition: none !important; }\n    }\n\n    /* ── Sections ───────────────────────────────────────── */\n    .section { padding: var(--section) var(--side); }\n    .section--surface { background: var(--ht-color-bg-surface); }\n    .section--lead { background: var(--ht-color-bg-surface-lead); }\n    .section--plain { background: var(--ht-color-bg); }\n\n    .head { display: flex; flex-direction: column; align-items: center; text-align: center; }\n    .head > .t-label + .t-display { margin-top: 32px; }\n    .head > .t-display + .t-body { margin-top: 16px; }\n    .head--spaced { padding-bottom: var(--head-gap); }\n    /* Rule 3: the last four words stay together on desktop; below it only the last two do (the &nbsp; in the copy) */\n    @media (min-width: 1000px) { .keep-4 { white-space: nowrap; } }\n    .nowrap { white-space: nowrap; } /* last two words when one has a hyphen */\n    /* Widths found by testing each intro against its own copy (rule 3): check again when the copy changes */\n    .measure-432 { max-width: 432px; }\n    .measure-540 { max-width: 540px; }\n    .measure-660 { max-width: 660px; }\n\n    @media (max-width: 767px) {\n      .head > .t-label + .t-display { margin-top: 20px; }\n      /* Set to look equal to the gap above the headline (about 27px letter edge to letter edge), so the CSS values differ */\n      .head > .t-display + .t-body { margin-top: 13px; }\n      .head--left-mobile { align-items: flex-start; text-align: left; }\n    }\n\n    /* ── Buttons and links ──────────────────────────────── */\n    .button {\n      display: inline-flex; align-items: center; justify-content: center;\n      width: 260px; height: 52px; padding-inline: 20px;\n      border: 1px solid var(--ht-color-border-strong);\n      background: transparent; color: var(--ht-color-text);\n      cursor: pointer; text-align: center;\n      transition: background-color 0.2s ease, color 0.2s ease, opacity 0.2s ease;\n    }\n    .button--primary { background: var(--ht-color-bg-fill-primary); color: var(--ht-color-text-on-fill-primary); }\n    .button--primary:hover { opacity: 0.88; }\n    .button--secondary:hover { background: var(--ht-color-bg-fill-secondary-hover); }\n    @media (max-width: 767px) { .button { width: 100%; } }\n\n    .arrow-link { display: inline-flex; align-items: center; gap: 8px; align-self: flex-start; cursor: pointer; }\n    .arrow-link svg { flex: none; width: 11px; height: 11px; color: currentColor; transition: transform 0.2s ease; }\n    .arrow-link span { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 4px; }\n    .arrow-link:hover svg { transform: translate(2px, -2px); }\n\n    /* ── Hero ───────────────────────────────────────────── */\n    .hero {\n      display: flex; flex-direction: column; align-items: center; text-align: center;\n      padding: 100px 40px;\n      background: var(--ht-color-bg-surface-lead);\n      box-shadow: 0 1px 0 var(--ht-color-bg-surface-lead); /* hides a hairline at the join on scaled screens */\n    }\n    .hero h1 { margin-top: 32px; }\n    .hero__sub { margin-top: 20px; max-width: 800px; font-size: 18px; line-height: 26px; } /* the hero subheadline: body style, one step larger */\n    .hero__paths { display: flex; gap: 12px; margin-top: 40px; }\n    .hero-photo, .hero-split, .hero-people { display: none; }\n\n    /* Hero 1, words only: the gold fills most of the first screen and the words sit in the middle of it */\n    [data-hero=\"none\"] .hero { justify-content: center; min-height: min(100svh - 92px, 760px); }\n    @media (min-width: 768px) {\n      [data-hero=\"none\"] h1.t-display { font-size: clamp(44px, 4.6vw, 68px); } /* a step larger, on three lines */\n          }\n    @media (min-width: 1000px) { [data-hero=\"photo\"] h1 br.m3, [data-hero=\"people\"] h1 br.m3 { display: none; } } /* these two set the headline on two lines */\n\n    /* Hero 2, photo under the words: it straddles the join between the gold and the cream */\n    [data-hero=\"photo\"] .hero { padding-bottom: 0; }\n    [data-hero=\"photo\"] .hero-photo { display: block; }\n    .hero-photo {\n      padding: 64px var(--side) 0;\n      background: linear-gradient(to bottom, var(--ht-color-bg-surface-lead) calc(64px + (100% - 64px) / 2), var(--ht-color-bg-surface) 0);\n    }\n\n    /* Hero 3, photo beside the words */\n    [data-hero=\"split\"] .hero-split { display: block; }\n    .hero-split img { width: 100%; height: 100%; object-fit: cover; object-position: 78% 50%; background: var(--ht-color-bg-placeholder); }\n    @media (min-width: 1200px) {\n      [data-hero=\"split\"] .hero-wrap { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); min-height: min(100svh - 92px, 760px); }\n      [data-hero=\"split\"] .hero { align-items: flex-start; justify-content: center; text-align: left; padding: 64px; }\n      .hero-split { position: relative; min-width: 0; }\n      .hero-split img { position: absolute; inset: 0; }\n      [data-hero=\"split\"] .hero__sub { margin-top: 22px; max-width: 540px; } /* 22px looks equal to the gap above the headline */\n      [data-hero=\"split\"] h1.t-display { font-size: clamp(36px, 3.05vw, 52px); } /* three lines in half the width */\n      [data-hero=\"split\"] .hero .button { width: 240px; }\n      [data-hero=\"split\"] .hero .keep-4 { white-space: normal; }\n    }\n\n    /* Hero 4, portraits: six in one unbroken row */\n    [data-hero=\"people\"] .hero { padding-bottom: 64px; }\n    [data-hero=\"people\"] .hero-people { display: block; }\n    .hero-people { background: linear-gradient(to bottom, var(--ht-color-bg-surface-lead) 50%, var(--ht-color-bg-surface) 0); }\n    .hero-people ul { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); }\n    .hero-people img { width: 100%; height: auto; aspect-ratio: 4 / 5; object-fit: cover; background: var(--ht-color-bg-placeholder); }\n\n    /* The photo between two sections straddles the join */\n    .photo-band { padding-inline: var(--side); }\n    .photo-band__frame { container-type: inline-size; }\n    .photo-band img { width: 100%; height: auto; height: round(56.25cqw, 1px); /* whole pixels */ aspect-ratio: 16 / 9; object-fit: cover; background: var(--ht-color-bg-placeholder); }\n    .photo-band--break {\n      background: linear-gradient(to bottom, var(--ht-color-bg-surface) 50%, var(--ht-color-bg-surface-lead) 0);\n    }\n\n    @media (max-width: 1199px) {\n      .hero { padding-block: 64px; }\n      .hero-split img { aspect-ratio: 16 / 9; height: auto; }\n    }\n    @media (max-width: 767px) {\n      .hero { padding: 48px 20px; }\n      [data-hero=\"none\"] .hero { min-height: 0; padding-block: 64px; }\n      /* The three gaps in the text block are set to look equal (about 28px letter edge to letter edge), so the CSS values differ */\n      .hero h1 { margin-top: 21px; }\n      /* 1px each side makes up for the letter-spacing after the last letter of a line */\n      .hero__sub { margin: 13px -1px 0; font-size: 16px; line-height: 24px; }\n      .hero__paths { flex-direction: column; align-self: stretch; margin-top: 22px; }\n      [data-hero=\"photo\"] .hero, [data-hero=\"people\"] .hero { padding-bottom: 48px; }\n      .photo-band, .hero-photo { padding: 0; background: none; }\n      .photo-band img { height: auto; height: round(75cqw, 1px); aspect-ratio: 4 / 3; }\n      .hero-split img { aspect-ratio: 4 / 3; }\n      .hero-people ul { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n      .hero-people img { aspect-ratio: 1; }\n    }\n\n    /* ── Employers and candidates ───────────────────────── */\n    .audiences { display: flex; }\n    .audience { flex: 1 1 0; display: flex; flex-direction: column; min-width: 0; }\n    .audience:first-child { padding-right: 48px; }\n    .audience + .audience { padding-left: 48px; border-left: 1px solid var(--ht-color-border); }\n    .audience h2 { margin-top: 24px; }\n    .prose { display: flex; flex-direction: column; gap: 16px; }\n    .audience > .prose { margin-top: 24px; padding-bottom: 32px; border-bottom: 1px solid var(--ht-color-border); }\n    .points { display: flex; flex-direction: column; gap: 12px; padding-top: 32px; }\n    .points li { display: flex; align-items: flex-start; gap: 12px; }\n    .star { flex: none; width: 8px; height: 8px; margin-top: 5px; fill: var(--ht-color-icon); opacity: 0.5; } /* 5px centres it on the first line */\n    .audience .arrow-link { margin-top: 32px; }\n    @media (min-width: 1000px) { .audience .prose { flex-grow: 1; } } /* keeps the two lists level when one side's copy is shorter */\n\n    @media (max-width: 999px) {\n      .audiences { flex-direction: column; }\n      .audience:first-child { padding-right: 0; padding-bottom: var(--section); }\n      .audience + .audience { padding-left: 0; padding-top: var(--section); border-left: 0; border-top: 1px solid var(--ht-color-border); }\n    }\n    @media (max-width: 767px) {\n      .audience h2 { margin-top: 20px; }\n      .audience > .prose { margin-top: 13px; } /* looks equal to the gap above the headline */\n    }\n\n    /* ── Sectors ────────────────────────────────────────── */\n    .sectors { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: 48px; row-gap: 40px; }\n    .sector { padding-top: 24px; border-top: 1px solid var(--ht-color-border); }\n    .sector h3 { margin-top: 16px; }\n    .sector h3 + p { margin-top: 12px; } /* the description only, not the number above the heading */\n    @media (max-width: 999px) { .sectors { grid-template-columns: repeat(2, minmax(0, 1fr)); } }\n    @media (max-width: 767px) {\n      .section--sectors { padding-bottom: 24px; }\n      .sectors { grid-template-columns: minmax(0, 1fr); row-gap: 0; }\n      /* Compact rows on phones: the number sits beside the sector name, the description under the name */\n      .sector { display: grid; grid-template-columns: 36px minmax(0, 1fr); align-items: baseline; padding-block: 16px; }\n      .sector h3 { margin-top: 0; }\n      .sector h3 + p { grid-column: 2; margin-top: 8px; }\n    }\n\n    /* ── Who we work with: words on the left, the list on the right ── */\n    .clients { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); column-gap: 64px; }\n    .clients h2 { margin-top: 24px; }\n    .clients .prose { margin-top: 24px; }\n    .clients__list li { padding-block: 16px; border-top: 1px solid var(--ht-color-border); }\n    .clients__list li:last-child { border-bottom: 1px solid var(--ht-color-border); }\n    .clients__list > p { margin-bottom: 24px; }\n    @media (min-width: 1000px) and (max-width: 1199px) { .clients h2 { max-width: 12.1em; } } /* keeps the headline from pinching in */\n    @media (min-width: 1200px) { .clients { grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); } .clients .prose { max-width: 600px; } } /* room for the headline on two lines */\n    @media (max-width: 999px) { .clients { grid-template-columns: minmax(0, 1fr); row-gap: 40px; } }\n    @media (max-width: 767px) {\n      .clients h2 { margin-top: 20px; }\n      .clients .prose { margin-top: 13px; }\n      .clients__list li { padding-block: 12px; font-size: 12px; line-height: 18px; } /* the page's small text size */\n    }\n\n    /* ── Permanent placements ───────────────────────────── */\n    .head > .prose { margin-top: 16px; }\n    .head__line { display: flex; gap: 16px; margin-top: 32px; }\n    .head__line > span { display: flex; align-items: flex-start; gap: 16px; white-space: nowrap; }\n    .head__line > :first-child .star { display: none; } /* stars sit between the phrases */\n    @media (max-width: 767px) { /* stacked and centred, a star between each */\n      .head__line, .head__line > span { flex-direction: column; align-items: center; gap: 8px; }\n      .head__line .star { margin-top: 0; }\n    }\n    .talk { display: flex; flex-direction: column; align-items: center; text-align: center; margin-top: 64px; padding-top: 64px; border-top: 1px solid var(--ht-color-border); }\n    .talk .t-body { margin-top: 16px; max-width: 500px; }\n    .talk .button { width: auto; min-width: 260px; padding-inline: 32px; margin-top: 32px; }\n    @media (max-width: 767px) {\n      .head > .prose { margin-top: 13px; }\n      .talk { margin-top: 40px; padding-top: 40px; }\n      .talk .t-body { margin-top: 13px; }\n      .talk .button { width: 100%; min-width: 0; padding-inline: 16px; }\n    }\n\n    .sector h3 + p, .step p { text-wrap: pretty; }\n\n    /* ── How it works ───────────────────────────────────── */\n    .steps { display: flex; gap: 48px; }\n    .step { flex: 1 1 0; padding-top: 24px; border-top: 1px solid var(--ht-color-border); }\n    .step h3 { margin-top: 24px; }\n    .step p { margin-top: 12px; }\n    .steps__line { margin: 64px auto 0; max-width: 624px; text-align: center; }\n    @media (max-width: 999px) { .steps { flex-direction: column; gap: 32px; } }\n    @media (max-width: 767px) { .steps__line { margin-top: 40px; text-align: left; } }\n    @media (max-width: 767px) { .step h3 { margin-top: 20px; } }\n\n    /* ── Contact ────────────────────────────────────────── */\n    .contact__grid { display: flex; gap: 64px; }\n    .contact__details, .form { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 32px; }\n    .detail { display: flex; flex-direction: column; gap: 8px; }\n    @media (max-width: 999px) {\n      .contact__grid { flex-direction: column; gap: 40px; }\n      .contact__details { gap: 24px; }\n    }\n\n    .field { display: flex; flex-direction: column; gap: 8px; }\n    .field--choice { gap: 16px; }\n    .choice { display: flex; gap: 12px; }\n    .option {\n      position: relative;\n      flex: 1 1 0; display: flex; align-items: center; gap: 12px;\n      height: 52px; padding-inline: 20px;\n      border: 1px solid var(--ht-color-border);\n      cursor: pointer;\n    }\n    .option input { position: absolute; opacity: 0; inset: 0; width: 100%; height: 100%; margin: 0; cursor: pointer; }\n    .option .dot {\n      flex: none; display: flex; align-items: center; justify-content: center;\n      width: 16px; height: 16px; border-radius: 8px;\n      border: 1px solid var(--ht-color-border-strong);\n    }\n    .option .dot { transition: border-color 0.3s ease; }\n    .option .dot::after {\n      content: \"\"; width: 8px; height: 8px; border-radius: 4px; background: var(--ht-color-bg-fill-selected);\n      transform: scale(0); transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);\n    }\n    .option:has(input:checked) .dot { border-color: var(--ht-color-border-selected); }\n    .option:has(input:checked) .dot::after { transform: scale(1); }\n    .option:has(input:focus-visible) { outline: 2px solid var(--ht-color-border-strong); outline-offset: 3px; }\n    /* The selected outline is one frame that glides from one option to the other */\n    .choice { position: relative; }\n    .choice::after {\n      content: \"\"; position: absolute; top: 0; left: 0; pointer-events: none;\n      width: calc((100% - 12px) / 2); height: 100%;\n      border: 1px solid var(--ht-color-border-selected);\n      transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);\n    }\n    .choice:has(.option:nth-child(2) input:checked)::after { transform: translateX(calc(100% + 12px)); }\n    @media (max-width: 767px) {\n      .choice { flex-direction: column; } .option { flex: none; }\n      .choice::after { width: 100%; height: 52px; }\n      .choice:has(.option:nth-child(2) input:checked)::after { transform: translateY(calc(100% + 12px)); }\n    }\n\n    .control {\n      width: 100%; padding: 12px 0;\n      border: 0; border-bottom: 1px solid var(--ht-color-border); border-radius: 0;\n      background: transparent; appearance: none; -webkit-appearance: none;\n    }\n    .control::placeholder { color: var(--ht-color-text-muted); opacity: 1; }\n    .control:focus { outline: none; border-bottom-color: var(--ht-color-border-strong); box-shadow: 0 1px 0 var(--ht-color-border-strong); }\n    textarea.control { display: block; min-height: 100px; resize: vertical; }\n    /* Autofilled fields look the same as typed ones. Browsers ignore background-color here, so the very\n       long transition holds off their tint, and the text colour is set the only way autofill allows. */\n    .control:-webkit-autofill,\n    .control:-webkit-autofill:hover,\n    .control:-webkit-autofill:focus,\n    .control:autofill {\n      -webkit-text-fill-color: var(--ht-color-text);\n      caret-color: var(--ht-color-text);\n      transition: background-color 600000s 0s, color 600000s 0s;\n    }\n\n    .file {\n      display: flex; align-items: center; justify-content: space-between; gap: 16px;\n      padding-block: 12px; border-bottom: 1px solid var(--ht-color-border);\n      cursor: pointer;\n    }\n    .file__name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n    .file__choose { flex: none; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 4px; }\n    .file:has(input:focus-visible) { outline: 2px solid var(--ht-color-border-strong); outline-offset: 3px; }\n\n    .form__status { display: none; }\n    .form__status.is-visible { display: block; }\n\n    /* Sending, then sent. The form stays where it is, so the section keeps its height.\n       Sending: the form dims and a loading circle sits in the middle of the part of it on screen.\n       Sent: the form fades away but keeps its space, and the confirmation rises in line by line, like the\n       form switch, centred where the loading circle was. */\n    .form { position: relative; }\n    .form.is-sending > .field, .form.is-sending > .groups, .form.is-sending > button[type=\"submit\"] { pointer-events: none; transition: opacity 0.4s ease; }\n    .form.is-sent > .field, .form.is-sent > .groups, .form.is-sent > button[type=\"submit\"] { opacity: 0; visibility: hidden; pointer-events: none; transition: opacity 0.4s ease, visibility 0s 0.4s; }\n    .form.is-sending > .field, .form.is-sending > .groups, .form.is-sending > button[type=\"submit\"] { opacity: 0.25; } /* lower while the loading circle sits over it */\n    .form__sending {\n      position: absolute; left: 50%; top: var(--sending-y, 50%); transform: translate(-50%, -50%);\n      display: flex; flex-direction: column; align-items: center; gap: 12px;\n      opacity: 0; visibility: hidden; pointer-events: none;\n      transition: opacity 0.3s ease, visibility 0s 0.3s;\n    }\n    .form.is-sending .form__sending { opacity: 1; visibility: visible; transition-delay: 0s; }\n    .form__spinner {\n      width: 28px; height: 28px; border-radius: 50%;\n      border: 1.5px solid var(--ht-color-border); border-top-color: var(--ht-color-border-strong);\n    }\n    .form.is-sending .form__spinner { animation: spin 0.9s linear infinite; }\n    @keyframes spin { to { transform: rotate(360deg); } }\n    .form__sent { display: none; position: absolute; left: 0; right: 0; top: var(--sent-y, 50%); transform: translateY(-50%); flex-direction: column; align-items: center; gap: 16px; text-align: center; }\n    .form__sent:focus { outline: none; }\n    .form.is-sent .form__sent { display: flex; }\n    /* the lines wait for the form to fade (0.3s), then rise in turn */\n    .form.is-sent .form__sent > * { animation: sent-in 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.3s both; }\n    .form.is-sent .form__sent > :nth-child(2) { animation-delay: 355ms; }\n    .form.is-sent .form__sent > :nth-child(3) { animation-delay: 410ms; }\n    .form.is-sent .form__sent > :nth-child(4) { animation-delay: 465ms; }\n    .form__again {\n      margin-top: 8px; padding: 0; border: 0; background: none; cursor: pointer;\n      text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 4px;\n    }\n    @keyframes sent-in { from { opacity: 0; transform: translateY(14px); } }\n    /* Back to the form: the message lifts away, then the fields rise in turn, as they do in the form switch */\n    .form.is-leaving .form__sent { opacity: 0; transform: translateY(calc(-50% - 8px)); transition: opacity 0.22s ease-in, transform 0.22s ease-in; }\n    .form.is-back .field, .form.is-back > button[type=\"submit\"] {\n      animation: sent-in 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(var(--b, 0) * 55ms);\n    }\n    @media (prefers-reduced-motion: reduce) {\n      .form.is-sending .form__spinner, .form.is-sent .form__sent > *, .form.is-back .field, .form.is-back > button[type=\"submit\"] { animation: none; }\n      .form.is-sending > *, .form.is-sent > *, .form__sending { transition: none; }\n    }\n\n    /* One form, two states. The \"I am\" choice decides which parts show. */\n    .groups, .group { display: flex; flex-direction: column; }\n    .group { gap: 32px; }\n    .contact h2 [data-for], .form .button [data-for] { display: inline-block; }\n    /* The script sets data-type on the section. Without the script, the radio decides directly. */\n    .contact:not([data-type]):has(input[value=\"hiring\"]:checked) [data-for=\"candidate\"],\n    .contact:not([data-type]):has(input[value=\"candidate\"]:checked) [data-for=\"hiring\"],\n    .contact[data-type=\"hiring\"] [data-for=\"candidate\"],\n    .contact[data-type=\"candidate\"] [data-for=\"hiring\"] { display: none; }\n\n    /* Switching: the old headline, fields and button label lift away one after another,\n       the form eases to its new height, then the new ones rise into place in turn. */\n    .swap-item {\n      transition: opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);\n      transition-delay: calc(var(--i, 0) * 55ms);\n    }\n    .contact.is-out .swap-item {\n      opacity: 0; transform: translateY(-8px);\n      transition-duration: 0.22s; transition-timing-function: ease-in; transition-delay: calc(var(--i, 0) * 25ms);\n    }\n    .contact.is-pre .swap-item { opacity: 0; transform: translateY(14px); transition: none; }\n    .contact.is-switching .groups { overflow: hidden; transition: height 0.55s cubic-bezier(0.22, 1, 0.36, 1); }\n    @media (prefers-reduced-motion: reduce) {\n      .swap-item, .choice::after, .option .dot::after, .contact.is-switching .groups { transition: none; }\n    }\n\n    /* ── Page-load animation ────────────────────────────────\n       Runs once, while <html> has the class \"intro\" (set in the head, removed by the script when done).\n       1. Brandmark and navigation fade in.  2. The hero folds down from under the navigation.\n       3. The hero's words, then its pictures, draw in. */\n    @keyframes intro-fade { from { opacity: 0; } }\n    @keyframes intro-rise { from { opacity: 0; translate: 0 16px; } }\n    @keyframes intro-pop { from { opacity: 0; scale: 0.9; } }\n    @keyframes intro-settle { from { opacity: 0; scale: 1.04; } }\n    @keyframes intro-fold { from { grid-template-rows: 0fr; } to { grid-template-rows: 1fr; } }\n    html.intro {\n      --ease-out: cubic-bezier(0.22, 1, 0.36, 1);\n      --t-fold: 0.45s;   /* the hero starts to fold down */\n      --t-words: 1.15s;  /* the hero's words start */\n      --t-art: 0.85s;    /* the pictures start: fully in before the hero has opened to the bottom of the gold */\n    }\n    .intro .nav__mark { animation: intro-pop 0.9s var(--ease-out) 0.1s both; }\n    .intro .nav__links, .intro .nav__toggle { animation: intro-fade 0.9s ease-out 0.1s both; }\n    /* The hero grows from no height to its full height, pushing the rest of the page down */\n    .intro .intro-fold { display: grid; overflow: hidden; animation: intro-fold 1.3s cubic-bezier(0.7, 0, 0.2, 1) var(--t-fold) both; }\n    .intro .intro-fold__inner { min-height: 0; }\n    /* Everything under the hero stays hidden until the hero has finished opening */\n    .intro .intro-fold ~ *, .intro .footer { animation: intro-fade 0.9s ease-out calc(var(--t-fold) + 1.3s) both; }\n    .intro .hero > * { animation: intro-rise 0.9s var(--ease-out) both; }\n    .intro .hero > :nth-child(1) { animation-delay: var(--t-words); }\n    .intro .hero > :nth-child(2) { animation-delay: calc(var(--t-words) + 0.1s); }\n    .intro .hero > :nth-child(3) { animation-delay: calc(var(--t-words) + 0.22s); }\n    .intro .hero > :nth-child(4) { animation-delay: calc(var(--t-words) + 0.34s); }\n    .intro .hero-photo .photo-band__frame { background: var(--ht-color-bg-surface-lead); } /* solid while the photo fades, so no edge shows through */\n    .intro .hero-photo img, .intro .hero-split img { animation: intro-settle 0.9s var(--ease-out) var(--t-art) both; }\n    .intro .hero-people { background: var(--ht-color-bg-surface-lead); } /* solid while they fade, so no edge shows through */\n    .intro .hero-people ul { animation: intro-fade 0.6s ease-out var(--t-art) both; } /* all six together */\n\n    /* ── Footer ─────────────────────────────────────────── */\n    .footer {\n      display: flex; flex-direction: column; align-items: center;\n      padding: 64px 16px 12px;\n      background: var(--ht-color-bg);\n    }\n    .footer__logo { width: 520px; height: auto; }\n    .footer__nav { display: flex; flex-wrap: wrap; justify-content: center; column-gap: 32px; row-gap: 12px; margin-top: 64px; }\n    .footer__sister { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 8px; margin-top: 32px; }\n    .footer__sister a { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; }\n    .footer__copy {\n      align-self: stretch; text-align: center;\n      margin-top: 32px; padding: 32px 0 20px;\n      border-top: 1px solid var(--ht-color-border);\n    }\n    @media (max-width: 767px) {\n      .footer { padding: 48px 20px 0; }\n      .footer__logo { width: 300px; }\n      .footer__nav { column-gap: 20px; margin-top: 40px; }\n      .footer__sister { gap: 4px; }\n    }\n\n  </style>\n</head>\n<body>\n\n<!-- Icon shapes, reused below -->\n<svg width=\"0\" height=\"0\" class=\"visually-hidden\" aria-hidden=\"true\" focusable=\"false\">\n  <symbol id=\"star\" viewBox=\"127 83 132 133\">\n    <path d=\"M192.924 215.853L185.517 173.711C183.983 164.98 177.638 158.481 168.86 156.937L127.273 149.611L169.317 142.086C177.627 140.598 183.993 134.242 185.466 125.886L192.991 83.1903L200.486 125.829C201.948 134.155 208.263 140.619 216.593 142.096L259.068 149.647L216.701 157.106C207.97 158.645 201.573 165.401 200.275 174.132L192.919 215.853H192.924Z\"/>\n  </symbol>\n  <symbol id=\"arrow-up-right\" viewBox=\"0 0 12 12\">\n    <path d=\"M2 10L10 2M3.5 2H10V8.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n  </symbol>\n  <symbol id=\"arrow\" viewBox=\"0 0 19 17\">\n    <path d=\"M16.667 9.63052L12.3812 5.13794C11.8607 4.42998 12.6816 3.59122 13.343 4.13318L18.8109 9.8422C19.063 10.1296 19.063 10.5479 18.8109 10.8353L13.1002 16.8008C12.4733 17.38 11.5959 16.5829 12.087 15.8557L16.667 11.0476L3.27751 11.0484C1.70749 10.9797 0.3803 9.79623 0.0711853 8.19135C-0.0692475 5.68273 0.0483683 3.15056 0.00952527 0.632581C0.134203 -0.210719 1.24137 -0.211002 1.36632 0.632581L1.36496 7.63379C1.36659 8.57611 2.32028 9.63052 3.22454 9.63052H16.667Z\"/>\n  </symbol>\n</svg>\n\n<div class=\"page\" id=\"top\">\n\n  <!-- Navigation -->\n  <header class=\"nav\">\n    <nav class=\"nav__links t-label\" aria-label=\"Main\">\n      <a href=\"#employers\">Employers</a>\n      <a href=\"#candidates\">Candidates</a>\n      <a href=\"#sectors\">Sectors</a>\n    </nav>\n    <a class=\"nav__mark\" href=\"#top\" aria-label=\"Hamptons Talent, back to top\">\n      <img src=\"assets/talent/ht-brandmark-navy.svg\" alt=\"\" width=\"41\" height=\"32\">\n      <img class=\"nav__mark-on-fill\" src=\"assets/talent/ht-brandmark-cream.svg\" alt=\"\" width=\"41\" height=\"32\">\n    </a>\n    <div class=\"nav__links nav__links--right t-label\">\n      <a href=\"https://hamptonsspotless.com\">Hamptons Spotless</a>\n      <a href=\"#contact\">Contact</a>\n      <a href=\"tel:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"phoneTel"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"phoneDisplay"), env.opts.autoescape);
output += "</a>\n    </div>\n    <button class=\"nav__toggle\" type=\"button\" aria-expanded=\"false\" aria-controls=\"menu\" aria-label=\"Menu\">\n      <span></span><span></span><span></span>\n    </button>\n  </header>\n  <nav class=\"nav__menu\" id=\"menu\" aria-label=\"Menu\">\n    <div class=\"nav__menu-links t-display\">\n      <a href=\"#employers\">Employers</a>\n      <a href=\"#candidates\">Candidates</a>\n      <a href=\"#sectors\">Sectors</a>\n      <a href=\"#contact\">Contact</a>\n    </div>\n    <a class=\"nav__menu-sister t-title\" href=\"https://hamptonsspotless.com\">Hamptons Spotless<svg aria-hidden=\"true\"><use href=\"#arrow-up-right\"/></svg></a>\n    <div class=\"nav__menu-contact t-input\">\n      <a href=\"tel:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"phoneTel"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"phoneDisplay"), env.opts.autoescape);
output += "</a>\n    </div>\n  </nav>\n\n  <main>\n\n    <!-- Hero. The wrapper is what folds down when the page loads. -->\n    <div class=\"intro-fold\"><div class=\"intro-fold__inner\">\n    <div class=\"hero-wrap\">\n    <section class=\"hero\">\n      <p class=\"t-label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"heroLabel"), env.opts.autoescape);
output += "</p>\n      <h1 class=\"t-display\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"heroHeading")), env.opts.autoescape);
output += "</h1>\n      <p class=\"hero__sub t-body\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"heroText")), env.opts.autoescape);
output += "</p>\n      <div class=\"hero__paths\">\n        <a class=\"button button--primary t-link\" href=\"#contact\" data-enquiry=\"hiring\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"heroHiringButton"), env.opts.autoescape);
output += "</a>\n        <a class=\"button button--secondary t-link\" href=\"#contact\" data-enquiry=\"candidate\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"heroCandidateButton"), env.opts.autoescape);
output += "</a>\n      </div>\n    </section>\n    ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"heroStyle") == "photo") {
output += "<div class=\"hero-photo photo-band\">\n      <div class=\"photo-band__frame\"><img src=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"heroImage")),"src"), env.opts.autoescape);
output += "\" width=\"1600\" height=\"901\" alt=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"heroImage")),"alt"), env.opts.autoescape);
output += "\"";
if(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"heroImage")),"position")) {
output += " style=\"object-position: ";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"heroImage")),"position"), env.opts.autoescape);
output += "\"";
;
}
output += "></div>\n    </div>";
;
}
else {
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"heroStyle") == "split") {
output += "<div class=\"hero-split\"><img src=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"heroImage")),"src"), env.opts.autoescape);
output += "\" width=\"1344\" height=\"756\" alt=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"heroImage")),"alt"), env.opts.autoescape);
output += "\"></div>";
;
}
else {
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"heroStyle") == "people") {
output += "<div class=\"hero-people\">\n      <ul>";
frame = frame.push();
var t_3 = ["Management","Estates","Grounds","Housekeeping","Maintenance","Trades"];
if(t_3) {t_3 = runtime.fromIterator(t_3);
var t_2 = t_3.length;
for(var t_1=0; t_1 < t_3.length; t_1++) {
var t_4 = t_3[t_1];
frame.set("role", t_4);
frame.set("loop.index", t_1 + 1);
frame.set("loop.index0", t_1);
frame.set("loop.revindex", t_2 - t_1);
frame.set("loop.revindex0", t_2 - t_1 - 1);
frame.set("loop.first", t_1 === 0);
frame.set("loop.last", t_1 === t_2 - 1);
frame.set("loop.length", t_2);
output += "\n        <li><img src=\"assets/talent/people/";
output += runtime.suppressValue(env.getFilter("lower").call(context, t_4), env.opts.autoescape);
output += ".jpg\" alt=\"\" width=\"400\" height=\"400\"></li>";
;
}
}
frame = frame.pop();
output += "\n      </ul>\n    </div>";
;
}
;
}
;
}
output += "\n    </div>\n    </div></div>\n\n    <!-- Employers and candidates -->\n    <section class=\"section section--surface\">\n      <div class=\"audiences\">\n        <div class=\"audience\" id=\"employers\">\n          <p class=\"t-label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"employers")),"label"), env.opts.autoescape);
output += "</p>\n          <h2 class=\"t-heading\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"employers")),"heading")), env.opts.autoescape);
output += "</h2>\n          <div class=\"prose\">";
frame = frame.push();
var t_7 = runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"employers")),"paragraphs");
if(t_7) {t_7 = runtime.fromIterator(t_7);
var t_6 = t_7.length;
for(var t_5=0; t_5 < t_7.length; t_5++) {
var t_8 = t_7[t_5];
frame.set("p", t_8);
frame.set("loop.index", t_5 + 1);
frame.set("loop.index0", t_5);
frame.set("loop.revindex", t_6 - t_5);
frame.set("loop.revindex0", t_6 - t_5 - 1);
frame.set("loop.first", t_5 === 0);
frame.set("loop.last", t_5 === t_6 - 1);
frame.set("loop.length", t_6);
output += "\n            <p class=\"t-body\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, t_8), env.opts.autoescape);
output += "</p>";
;
}
}
frame = frame.pop();
output += "\n          </div>\n          <ul class=\"points t-small t-small--strong\">";
frame = frame.push();
var t_11 = runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"employers")),"points");
if(t_11) {t_11 = runtime.fromIterator(t_11);
var t_10 = t_11.length;
for(var t_9=0; t_9 < t_11.length; t_9++) {
var t_12 = t_11[t_9];
frame.set("p", t_12);
frame.set("loop.index", t_9 + 1);
frame.set("loop.index0", t_9);
frame.set("loop.revindex", t_10 - t_9);
frame.set("loop.revindex0", t_10 - t_9 - 1);
frame.set("loop.first", t_9 === 0);
frame.set("loop.last", t_9 === t_10 - 1);
frame.set("loop.length", t_10);
output += "\n            <li><svg class=\"star\" aria-hidden=\"true\"><use href=\"#star\"/></svg>";
output += runtime.suppressValue(env.getFilter("safe").call(context, t_12), env.opts.autoescape);
output += "</li>";
;
}
}
frame = frame.pop();
output += "\n          </ul>\n          <a class=\"arrow-link t-link\" href=\"#contact\" data-enquiry=\"hiring\">\n            <span>";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"employers")),"linkText")), env.opts.autoescape);
output += "</span><svg aria-hidden=\"true\"><use href=\"#arrow-up-right\"/></svg>\n          </a>\n        </div>\n        <div class=\"audience\" id=\"candidates\">\n          <p class=\"t-label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"candidates")),"label"), env.opts.autoescape);
output += "</p>\n          <h2 class=\"t-heading\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"candidates")),"heading")), env.opts.autoescape);
output += "</h2>\n          <div class=\"prose\">";
frame = frame.push();
var t_15 = runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"candidates")),"paragraphs");
if(t_15) {t_15 = runtime.fromIterator(t_15);
var t_14 = t_15.length;
for(var t_13=0; t_13 < t_15.length; t_13++) {
var t_16 = t_15[t_13];
frame.set("p", t_16);
frame.set("loop.index", t_13 + 1);
frame.set("loop.index0", t_13);
frame.set("loop.revindex", t_14 - t_13);
frame.set("loop.revindex0", t_14 - t_13 - 1);
frame.set("loop.first", t_13 === 0);
frame.set("loop.last", t_13 === t_14 - 1);
frame.set("loop.length", t_14);
output += "\n            <p class=\"t-body\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, t_16), env.opts.autoescape);
output += "</p>";
;
}
}
frame = frame.pop();
output += "\n          </div>\n          <ul class=\"points t-small t-small--strong\">";
frame = frame.push();
var t_19 = runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"candidates")),"points");
if(t_19) {t_19 = runtime.fromIterator(t_19);
var t_18 = t_19.length;
for(var t_17=0; t_17 < t_19.length; t_17++) {
var t_20 = t_19[t_17];
frame.set("p", t_20);
frame.set("loop.index", t_17 + 1);
frame.set("loop.index0", t_17);
frame.set("loop.revindex", t_18 - t_17);
frame.set("loop.revindex0", t_18 - t_17 - 1);
frame.set("loop.first", t_17 === 0);
frame.set("loop.last", t_17 === t_18 - 1);
frame.set("loop.length", t_18);
output += "\n            <li><svg class=\"star\" aria-hidden=\"true\"><use href=\"#star\"/></svg>";
output += runtime.suppressValue(env.getFilter("safe").call(context, t_20), env.opts.autoescape);
output += "</li>";
;
}
}
frame = frame.pop();
output += "\n          </ul>\n          <a class=\"arrow-link t-link\" href=\"#contact\" data-enquiry=\"candidate\">\n            <span>";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"candidates")),"linkText")), env.opts.autoescape);
output += "</span><svg aria-hidden=\"true\"><use href=\"#arrow-up-right\"/></svg>\n          </a>\n        </div>\n      </div>\n    </section>\n\n    <!-- Sectors -->\n    <section class=\"section section--plain section--sectors\" id=\"sectors\">\n      <div class=\"head head--spaced head--left-mobile\">\n        <p class=\"t-label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"sectorsLabel"), env.opts.autoescape);
output += "</p>\n        <h2 class=\"t-display\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"sectorsHeading")), env.opts.autoescape);
output += "</h2>\n        <p class=\"t-body measure-540\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"sectorsIntro")), env.opts.autoescape);
output += "</p>\n      </div>\n      <div class=\"sectors\">";
frame = frame.push();
var t_23 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"sectors");
if(t_23) {t_23 = runtime.fromIterator(t_23);
var t_22 = t_23.length;
for(var t_21=0; t_21 < t_23.length; t_21++) {
var t_24 = t_23[t_21];
frame.set("s", t_24);
frame.set("loop.index", t_21 + 1);
frame.set("loop.index0", t_21);
frame.set("loop.revindex", t_22 - t_21);
frame.set("loop.revindex0", t_22 - t_21 - 1);
frame.set("loop.first", t_21 === 0);
frame.set("loop.last", t_21 === t_22 - 1);
frame.set("loop.length", t_22);
output += "\n        <article class=\"sector\">\n          <p class=\"t-small t-small--strong muted\">";
output += runtime.suppressValue(runtime.memberLookup((t_24),"number"), env.opts.autoescape);
output += "</p>\n          <h3 class=\"t-title\">";
output += runtime.suppressValue(runtime.memberLookup((t_24),"title"), env.opts.autoescape);
output += "</h3>\n          <p class=\"t-body\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((t_24),"text")), env.opts.autoescape);
output += "</p>\n        </article>";
;
}
}
frame = frame.pop();
output += "\n      </div>\n    </section>\n\n    <!-- Permanent placements -->\n    <section class=\"section section--lead\">\n      <div class=\"head\">\n        <p class=\"t-label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"permanentLabel"), env.opts.autoescape);
output += "</p>\n        <h2 class=\"t-display\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"permanentHeading")), env.opts.autoescape);
output += "</h2>\n        <div class=\"prose measure-660\">";
frame = frame.push();
var t_27 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"permanentParagraphs");
if(t_27) {t_27 = runtime.fromIterator(t_27);
var t_26 = t_27.length;
for(var t_25=0; t_25 < t_27.length; t_25++) {
var t_28 = t_27[t_25];
frame.set("p", t_28);
frame.set("loop.index", t_25 + 1);
frame.set("loop.index0", t_25);
frame.set("loop.revindex", t_26 - t_25);
frame.set("loop.revindex0", t_26 - t_25 - 1);
frame.set("loop.first", t_25 === 0);
frame.set("loop.last", t_25 === t_26 - 1);
frame.set("loop.length", t_26);
output += "\n          <p class=\"t-body\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, t_28), env.opts.autoescape);
output += "</p>";
;
}
}
frame = frame.pop();
output += "\n        </div>\n        <p class=\"t-title head__line\">";
frame = frame.push();
var t_31 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"permanentLine");
if(t_31) {t_31 = runtime.fromIterator(t_31);
var t_30 = t_31.length;
for(var t_29=0; t_29 < t_31.length; t_29++) {
var t_32 = t_31[t_29];
frame.set("p", t_32);
frame.set("loop.index", t_29 + 1);
frame.set("loop.index0", t_29);
frame.set("loop.revindex", t_30 - t_29);
frame.set("loop.revindex0", t_30 - t_29 - 1);
frame.set("loop.first", t_29 === 0);
frame.set("loop.last", t_29 === t_30 - 1);
frame.set("loop.length", t_30);
output += "<span><svg class=\"star\" aria-hidden=\"true\"><use href=\"#star\"/></svg>";
output += runtime.suppressValue(env.getFilter("safe").call(context, t_32), env.opts.autoescape);
output += "</span>";
if(!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"last")) {
output += " ";
;
}
;
}
}
frame = frame.pop();
output += "</p>\n      </div>\n      <div class=\"talk\">\n        <h2 class=\"t-heading\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"talkHeading")), env.opts.autoescape);
output += "</h2>\n        <p class=\"t-body\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"talkText")), env.opts.autoescape);
output += "</p>\n        <a class=\"button button--primary t-link\" href=\"#contact\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"talkButton"), env.opts.autoescape);
output += "</a>\n      </div>\n    </section>\n\n    <!-- Who we work with -->\n    <section class=\"section section--surface\">\n      <div class=\"clients\">\n        <div>\n          <p class=\"t-label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"clientsLabel"), env.opts.autoescape);
output += "</p>\n          <h2 class=\"t-heading\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"clientsHeading")), env.opts.autoescape);
output += "</h2>\n          <div class=\"prose\">";
frame = frame.push();
var t_35 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"clientsParagraphs");
if(t_35) {t_35 = runtime.fromIterator(t_35);
var t_34 = t_35.length;
for(var t_33=0; t_33 < t_35.length; t_33++) {
var t_36 = t_35[t_33];
frame.set("p", t_36);
frame.set("loop.index", t_33 + 1);
frame.set("loop.index0", t_33);
frame.set("loop.revindex", t_34 - t_33);
frame.set("loop.revindex0", t_34 - t_33 - 1);
frame.set("loop.first", t_33 === 0);
frame.set("loop.last", t_33 === t_34 - 1);
frame.set("loop.length", t_34);
output += "\n            <p class=\"t-body\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, t_36), env.opts.autoescape);
output += "</p>";
;
}
}
frame = frame.pop();
output += "\n          </div>\n        </div>\n        <div class=\"clients__list\">\n          <p class=\"t-body\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"clientsListIntro"), env.opts.autoescape);
output += "</p>\n          <ul class=\"t-title\">";
frame = frame.push();
var t_39 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"clients");
if(t_39) {t_39 = runtime.fromIterator(t_39);
var t_38 = t_39.length;
for(var t_37=0; t_37 < t_39.length; t_37++) {
var t_40 = t_39[t_37];
frame.set("c", t_40);
frame.set("loop.index", t_37 + 1);
frame.set("loop.index0", t_37);
frame.set("loop.revindex", t_38 - t_37);
frame.set("loop.revindex0", t_38 - t_37 - 1);
frame.set("loop.first", t_37 === 0);
frame.set("loop.last", t_37 === t_38 - 1);
frame.set("loop.length", t_38);
output += "\n            <li>";
output += runtime.suppressValue(t_40, env.opts.autoescape);
output += "</li>";
;
}
}
frame = frame.pop();
output += "\n          </ul>\n        </div>\n      </div>\n    </section>\n    <div class=\"photo-band photo-band--break\">\n      <div class=\"photo-band__frame\"><img src=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"breakImage")),"src"), env.opts.autoescape);
output += "\" width=\"1600\" height=\"900\" loading=\"lazy\" alt=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"breakImage")),"alt"), env.opts.autoescape);
output += "\"";
if(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"breakImage")),"position")) {
output += " style=\"object-position: ";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"breakImage")),"position"), env.opts.autoescape);
output += "\"";
;
}
output += "></div>\n    </div>\n\n    <!-- How it works -->\n    <section class=\"section section--lead\">\n      <div class=\"head head--spaced head--left-mobile\">\n        <p class=\"t-label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"processLabel"), env.opts.autoescape);
output += "</p>\n        <h2 class=\"t-display\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"processHeading")), env.opts.autoescape);
output += "</h2>\n        <p class=\"t-body measure-432\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"processIntro")), env.opts.autoescape);
output += "</p>\n      </div>\n      <div class=\"steps\">";
frame = frame.push();
var t_43 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"steps");
if(t_43) {t_43 = runtime.fromIterator(t_43);
var t_42 = t_43.length;
for(var t_41=0; t_41 < t_43.length; t_41++) {
var t_44 = t_43[t_41];
frame.set("s", t_44);
frame.set("loop.index", t_41 + 1);
frame.set("loop.index0", t_41);
frame.set("loop.revindex", t_42 - t_41);
frame.set("loop.revindex0", t_42 - t_41 - 1);
frame.set("loop.first", t_41 === 0);
frame.set("loop.last", t_41 === t_42 - 1);
frame.set("loop.length", t_42);
output += "\n        <article class=\"step\">\n          <p class=\"t-heading\" aria-hidden=\"true\">";
output += runtime.suppressValue(runtime.memberLookup((t_44),"number"), env.opts.autoescape);
output += "</p>\n          <h3 class=\"t-title\">";
output += runtime.suppressValue(runtime.memberLookup((t_44),"title"), env.opts.autoescape);
output += "</h3>\n          <p class=\"t-body\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((t_44),"text")), env.opts.autoescape);
output += "</p>\n        </article>";
;
}
}
frame = frame.pop();
output += "\n      </div>\n      <p class=\"t-body steps__line\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"processLine")), env.opts.autoescape);
output += "</p>\n    </section>\n\n    <!-- Contact: one form that changes with the \"I am\" choice -->\n    <section class=\"section section--surface contact\" id=\"contact\">\n      <div class=\"head head--spaced head--left-mobile\">\n        <p class=\"t-label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"contactLabel"), env.opts.autoescape);
output += "</p>\n        <h2 class=\"t-display\">\n          Tell Us About<br>\n          <span class=\"swap-item\" data-for=\"hiring\">the Role</span><span class=\"swap-item\" data-for=\"candidate\">Your Experience</span>\n        </h2>\n      </div>\n      <div class=\"contact__grid\">\n        <div class=\"contact__details\">\n          <div class=\"detail\">\n            <p class=\"t-title\">Phone</p>\n            <p class=\"t-body\"><a href=\"tel:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"phoneTel"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"phoneDisplay"), env.opts.autoescape);
output += "</a></p>\n          </div>\n          ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"email")) {
output += "<div class=\"detail\">\n            <p class=\"t-title\">Email</p>\n            <p class=\"t-body\"><a href=\"mailto:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"email"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"email"), env.opts.autoescape);
output += "</a></p>\n          </div>";
;
}
output += "\n        </div>\n\n        ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"showForm")) {
output += "<form class=\"form\" id=\"enquiry\" action=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"formAction"), env.opts.autoescape);
output += "\" method=\"POST\"";
if(!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"formAction")) {
output += " data-preview";
;
}
output += ">\n          <input type=\"text\" name=\"_gotcha\" style=\"display:none\" tabindex=\"-1\" autocomplete=\"off\">\n          <input type=\"hidden\" name=\"_subject\" value=\"Hamptons Talent enquiry\">\n          <fieldset class=\"field field--choice\">\n            <legend class=\"t-title\">I am</legend>\n            <div class=\"choice\" style=\"margin-top:16px\">\n              <label class=\"option t-input\">\n                <input type=\"radio\" name=\"enquiry_type\" value=\"hiring\" checked>\n                <span class=\"dot\" aria-hidden=\"true\"></span>Hiring\n              </label>\n              <label class=\"option t-input\">\n                <input type=\"radio\" name=\"enquiry_type\" value=\"candidate\">\n                <span class=\"dot\" aria-hidden=\"true\"></span>Looking for a role\n              </label>\n            </div>\n          </fieldset>\n\n          <div class=\"field swap-item\">\n            <label class=\"t-title\" for=\"f-name\">Name</label>\n            <input class=\"control t-input\" id=\"f-name\" name=\"name\" type=\"text\" autocomplete=\"name\" placeholder=\"Enter your full name\" required>\n          </div>\n          <div class=\"field swap-item\">\n            <label class=\"t-title\" for=\"f-email\">Email</label>\n            <input class=\"control t-input\" id=\"f-email\" name=\"email\" type=\"email\" autocomplete=\"email\" placeholder=\"Enter a valid email address\" required>\n          </div>\n          <div class=\"field swap-item\">\n            <label class=\"t-title\" for=\"f-phone\">Phone</label>\n            <input class=\"control t-input\" id=\"f-phone\" name=\"phone\" type=\"tel\" autocomplete=\"tel\" placeholder=\"Enter your best contact number\">\n          </div>\n\n          <div class=\"groups\">\n          <!-- Hiring -->\n          <div class=\"group\" data-for=\"hiring\">\n          <div class=\"field swap-item\">\n            <label class=\"t-title\" for=\"f-company\">Company</label>\n            <input class=\"control t-input\" id=\"f-company\" name=\"company\" type=\"text\" autocomplete=\"organization\" placeholder=\"Enter your company or estate name\">\n          </div>\n          <div class=\"field swap-item\">\n            <label class=\"t-title\" for=\"f-message\">Message</label>\n            <textarea class=\"control t-input\" id=\"f-message\" name=\"message\" rows=\"3\" placeholder=\"Tell us about the role you’re hiring for\"></textarea>\n          </div>\n\n          </div>\n\n          <!-- Looking for a role -->\n          <div class=\"group\" data-for=\"candidate\">\n          <div class=\"field swap-item\">\n            <label class=\"t-title\" for=\"f-role\">Role</label>\n            <input class=\"control t-input\" id=\"f-role\" name=\"role\" type=\"text\" placeholder=\"Enter the role you’re looking for\">\n          </div>\n          <div class=\"field swap-item\">\n            <label class=\"t-title\" for=\"f-notes\">Notes</label>\n            <textarea class=\"control t-input\" id=\"f-notes\" name=\"notes\" rows=\"3\" placeholder=\"Add anything else you’d like us to know\"></textarea>\n          </div>\n          </div>\n          </div>\n\n          <button class=\"button button--primary t-link\" type=\"submit\">\n            <span class=\"swap-item\" data-for=\"hiring\">Send enquiry</span>\n            <span class=\"swap-item\" data-for=\"candidate\">Send details</span>\n          </button>\n          <p class=\"form__status t-body\" role=\"status\" aria-live=\"polite\"></p>\n\n          <div class=\"form__sending\" role=\"status\" aria-live=\"polite\">\n            <span class=\"form__spinner\" aria-hidden=\"true\"></span>\n            <span class=\"t-label\">Sending</span>\n          </div>\n\n          <!-- Sent state -->\n          <div class=\"form__sent\" role=\"status\" tabindex=\"-1\">\n            <h3 class=\"t-heading\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"sentHeading"), env.opts.autoescape);
output += "</h3>\n            <p class=\"t-body\">\n              <span class=\"swap-item\" data-for=\"hiring\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"sentHiring")), env.opts.autoescape);
output += "</span><span class=\"swap-item\" data-for=\"candidate\">";
output += runtime.suppressValue(env.getFilter("safe").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"sentCandidate")), env.opts.autoescape);
output += "</span>\n            </p>\n            ";
if(!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"formAction")) {
output += "<p class=\"t-small muted\">Preview only. The form is not connected yet, so nothing was&nbsp;sent.</p>\n            <button class=\"form__again t-link\" type=\"button\">Back to the form</button>";
;
}
output += "\n          </div>\n        </form>";
;
}
output += "\n      </div>\n    </section>\n\n  </main>\n\n  <!-- Footer -->\n  <footer class=\"footer\">\n    <img class=\"footer__logo\" src=\"assets/talent/ht-logo-navy.svg\" alt=\"Hamptons Talent. Property &amp; Estate Recruitment\" width=\"520\" height=\"286\">\n    <nav class=\"footer__nav t-small\" aria-label=\"Footer\">\n      <a href=\"#employers\">Employers</a>\n      <a href=\"#candidates\">Candidates</a>\n      <a href=\"#sectors\">Sectors</a>\n      <a href=\"#contact\">Contact</a>\n      <a href=\"tel:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"phoneTel"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"phoneDisplay"), env.opts.autoescape);
output += "</a>\n    </nav>\n    <p class=\"footer__sister t-small\">\n      <span class=\"muted\">From the team behind</span>\n      <a class=\"t-small--strong\" href=\"https://hamptonsspotless.com/\">Hamptons Spotless Services</a>\n    </p>\n    <p class=\"footer__copy t-small muted\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"footerCopyright"), env.opts.autoescape);
output += "</p>\n  </footer>\n\n</div>\n\n<script>\n(function () {\n  /* Employers and Candidates sit side by side on wider screens, so their links land with the whole\n     section centred in the window (or at its top edge if the window is shorter than the section) */\n  document.addEventListener('click', function (e) {\n    var a = e.target.closest('a[href=\"#employers\"], a[href=\"#candidates\"]');\n    if (!a) return;\n    var target = document.querySelector(a.getAttribute('href'));\n    var row = target && target.parentElement;\n    if (!row || getComputedStyle(row).flexDirection !== 'row') return; /* stacked on phones: the normal jump is right */\n    var section = target.closest('section') || row;\n    var box = section.getBoundingClientRect();\n    var spare = Math.max(0, (window.innerHeight - box.height) / 2);\n    e.preventDefault();\n    window.scrollTo({ top: Math.round(box.top + window.scrollY - spare) });\n    history.pushState(null, '', a.getAttribute('href'));\n  });\n\n  /* Mobile menu */\n  var toggle = document.querySelector('.nav__toggle');\n  var menu = document.getElementById('menu');\n  function setMenu(open) {\n    if (open && window.scrollY) window.scrollTo({ top: 0, behavior: 'instant' }); /* the nav bar is not sticky, so line it up with the panel */\n    menu.classList.toggle('is-open', open);\n    document.documentElement.classList.toggle('nav-open', open);\n    toggle.setAttribute('aria-expanded', String(open));\n  }\n  toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });\n  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });\n  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });\n\n  /* Contact form: one form, two states */\n  /* Page-load animation: tidy up once it has played */\n  if (document.documentElement.classList.contains('intro')) {\n    setTimeout(function () { document.documentElement.classList.remove('intro'); }, 4000);\n  }\n\n  var form = document.getElementById('enquiry');\n  if (!form) return; /* no form until it is connected */\n  var status = form.querySelector('.form__status');\n  function currentType() { return form.elements.enquiry_type.value; }\n  var contact = document.getElementById('contact');\n  var groups = form.querySelector('.groups');\n  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');\n  var timers = [];\n  function applyType(type) {\n    contact.dataset.type = type;\n    /* Fields that are hidden are also switched off, so they are never sent or checked */\n    form.querySelectorAll('.group').forEach(function (group) {\n      var on = group.dataset.for === type;\n      group.querySelectorAll('input, textarea').forEach(function (el) { el.disabled = !on; });\n    });\n  }\n  /* Number the parts that are showing, top to bottom, so they move one after another */\n  function orderItems() {\n    var i = 0;\n    contact.querySelectorAll('.swap-item').forEach(function (el) {\n      if (el.getClientRects().length) el.style.setProperty('--i', i++);\n    });\n    return i;\n  }\n  function syncForm(animate) {\n    var type = currentType();\n    status.classList.remove('is-visible');\n    timers.forEach(clearTimeout); timers = [];\n    contact.classList.remove('is-out', 'is-pre', 'is-switching');\n    groups.style.height = '';\n    if (animate !== true || reduceMotion.matches || !contact.dataset.type || contact.dataset.type === type) {\n      applyType(type);\n      return;\n    }\n    var count = orderItems();\n    groups.style.height = groups.offsetHeight + 'px';\n    contact.classList.add('is-switching', 'is-out');\n    timers.push(setTimeout(function () {\n      contact.classList.add('is-pre');\n      contact.classList.remove('is-out');\n      applyType(type);\n      orderItems();\n      var next = form.querySelector('.group[data-for=\"' + type + '\"]').offsetHeight;\n      groups.style.height = next + 'px';\n      contact.classList.remove('is-pre');\n      timers.push(setTimeout(function () {\n        contact.classList.remove('is-switching');\n        groups.style.height = '';\n      }, 700 + 55 * count));\n    }, 220 + 25 * count));\n  }\n  form.querySelectorAll('input[name=\"enquiry_type\"]').forEach(function (r) {\n    r.addEventListener('change', function () { syncForm(true); });\n  });\n  function pick(type) {\n    var radio = form.querySelector('input[name=\"enquiry_type\"][value=\"' + type + '\"]');\n    if (radio) { radio.checked = true; syncForm(true); }\n  }\n  /* Buttons and links higher up the page pre-pick the choice */\n  document.querySelectorAll('a[data-enquiry]').forEach(function (a) {\n    a.addEventListener('click', function () { pick(a.dataset.enquiry); });\n  });\n  var asked = new URLSearchParams(location.search).get('enquiry');\n  if (asked === 'candidate' || asked === 'hiring') pick(asked);\n  syncForm();\n\n  form.addEventListener('submit', function (e) {\n    e.preventDefault();\n    if (form.classList.contains('is-sending') || form.classList.contains('is-sent')) return;\n    var parts = form.querySelectorAll(':scope > .field, :scope > .groups, :scope > button[type=\"submit\"]');\n    var box = form.getBoundingClientRect();\n    var top = Math.max(box.top, 0), bottom = Math.min(box.bottom, window.innerHeight);\n    form.style.setProperty('--sending-y', Math.round((top + bottom) / 2 - box.top) + 'px');\n    var data = new FormData(form); /* read before the fields are switched off */\n    form.classList.add('is-sending');\n    parts.forEach(function (el) { el.inert = true; });\n    status.classList.remove('is-visible');\n    function showSent() {\n      var sent = form.querySelector('.form__sent');\n      form.classList.remove('is-sending');\n      form.classList.add('is-sent');\n      /* Centred on the loading circle's spot, kept inside the form */\n      var fb = form.getBoundingClientRect();\n      var half = sent.offsetHeight / 2;\n      var y = parseFloat(form.style.getPropertyValue('--sending-y')) || fb.height / 2;\n      form.style.setProperty('--sent-y', Math.max(half, Math.min(y, fb.height - half)) + 'px');\n      sent.focus({ preventScroll: true });\n      var b = sent.getBoundingClientRect();\n      if (b.top < 0 || b.bottom > window.innerHeight) sent.scrollIntoView({ block: 'center' });\n    }\n    function showError() {\n      restoreForm();\n      status.textContent = 'That didn’t send. Please try again, or call us on ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"phoneDisplay"), env.opts.autoescape);
output += ".';\n      status.classList.add('is-visible');\n    }\n    /* Not connected yet (previews only): show the states without sending anything */\n    if (form.hasAttribute('data-preview')) { sendTimer = setTimeout(showSent, 1600); return; }\n    fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } })\n      .then(function (r) { if (r.ok) showSent(); else showError(); })\n      .catch(showError);\n  });\n  var sendTimer;\n  var backTimers = [];\n  function restoreForm() {\n    form.classList.remove('is-sending', 'is-sent', 'is-leaving');\n    form.querySelectorAll(':scope > .field, :scope > .groups, :scope > button[type=\"submit\"]').forEach(function (el) { el.inert = false; });\n  }\n  var again = form.querySelector('.form__again');\n  if (again) again.addEventListener('click', function () {\n    clearTimeout(sendTimer);\n    backTimers.forEach(clearTimeout); backTimers = [];\n    if (reduceMotion.matches || !form.classList.contains('is-sent')) { restoreForm(); return; }\n    form.classList.add('is-leaving');\n    backTimers.push(setTimeout(function () {\n      restoreForm();\n      var n = 0;\n      form.querySelectorAll('.field, :scope > button[type=\"submit\"]').forEach(function (el) {\n        if (el.getClientRects().length) el.style.setProperty('--b', n++);\n      });\n      form.classList.add('is-back');\n      backTimers.push(setTimeout(function () { form.classList.remove('is-back'); }, 700 + 55 * n));\n    }, 220));\n  });\n})();\n</script>\n</body>\n</html>\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();

