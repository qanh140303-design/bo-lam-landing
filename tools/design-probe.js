// Run on an open page (from the kit root): opencli browser xem eval "$(cat tools/design-probe.js)"
// Returns the site's measured fonts, type sizes, colors (hex) and build clues.
(() => {
  const hex = (c) => {
    const m = c && c.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/);
    if (!m) return null;
    if (m[4] !== undefined && +m[4] < 0.5) return null; // skip see-through overlays
    return '#' + [m[1], m[2], m[3]].map(n => (+n).toString(16).padStart(2, '0')).join('').toUpperCase();
  };
  const els = [...document.querySelectorAll('body, header, section, footer, div, h1, h2, h3, p, a, button, li, span')].slice(0, 1500);
  const tally = (f, n = 8) => {
    const m = {};
    els.forEach(e => { const v = f(getComputedStyle(e)); if (v) m[v] = (m[v] || 0) + 1; });
    return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, n).map(x => x[0]);
  };
  const type = (sel) => {
    const e = document.querySelector(sel);
    if (!e) return null;
    const s = getComputedStyle(e);
    return { text: e.innerText.trim().slice(0, 80), font: s.fontFamily.split(',')[0].replace(/"/g, ''), size: s.fontSize, weight: s.fontWeight, lineHeight: s.lineHeight, letterSpacing: s.letterSpacing, color: hex(s.color) };
  };
  const html = document.documentElement.outerHTML;
  const has = (re) => re.test(html);
  const twClasses = [...document.querySelectorAll('[class]')].filter(e => /\b(?:px|py|mt|mb|gap|text|bg|rounded)-[\w[\]/.#-]+/.test(e.getAttribute('class'))).length;
  return {
    title: document.title,
    description: document.querySelector('meta[name=description]')?.content || null,
    lang: document.documentElement.lang || null,
    h1: type('h1'), h2: type('h2'), body: type('p'), button: type('button, a[class*=button], a[class*=btn]'),
    fonts: tally(s => s.fontFamily.split(',')[0].replace(/"/g, '').trim(), 5),
    textColors: tally(s => hex(s.color)),
    backgrounds: tally(s => hex(s.backgroundColor)),
    pageBg: hex(getComputedStyle(document.body).backgroundColor) || hex(getComputedStyle(document.documentElement).backgroundColor),
    radius: tally(s => s.borderRadius !== '0px' ? s.borderRadius : null, 4),
    builtWith: Object.entries({
      Framer: has(/framerusercontent|data-framer/), Webflow: has(/data-wf-|webflow\.com/), WordPress: has(/wp-content/), Shopify: has(/cdn\.shopify/), Wix: has(/wixstatic/), Squarespace: has(/squarespace/),
      'Next.js': has(/_next\/static|__NEXT_DATA__/), Nuxt: has(/__nuxt|_nuxt\//), Astro: has(/astro-island|data-astro/), Tailwind: twClasses > 30,
      GSAP: !!window.gsap || has(/gsap/i), Lenis: has(/lenis/i), 'Three.js': !!window.THREE || has(/three(\.module)?(\.min)?\.js/), Spline: has(/spline/i), Lottie: has(/lottie/i)
    }).filter(x => x[1]).map(x => x[0]),
    sections: document.querySelectorAll('section').length,
    pageHeight: document.documentElement.scrollHeight
  };
})()
