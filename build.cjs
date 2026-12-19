const fs = require('node:fs');
const path = require('node:path');
const data = require('./policies.json');
const SUPPORT_URL = ''; // Paste your official https://discord.gg/... invite here.
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function render(kind, title, intro, sections) {
  const other = kind === 'privacy' ? 'terms' : 'privacy';
  const otherTitle = other === 'terms' ? 'Terms of Service' : 'Privacy Policy';
  const nav = [['terms','Terms of Service'],['privacy','Privacy Policy']].map(([k,t]) =>
    `<a href="${k}.html"${k === kind ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  const toc = [], body = [];
  sections.forEach(([heading,...parts], index) => {
    const n = index + 1, num = String(n).padStart(2,'0'), id = `section-${n}`;
    toc.push(`<a href="#${id}"><span>${num}</span>${esc(heading)}</a>`);
    let content = parts.map(part => Array.isArray(part)
      ? '<ul>' + part.map(item => `<li>${esc(item)}</li>`).join('') + '</ul>'
      : `<p>${esc(part)}</p>`).join('');
    if (heading === 'Contact Us') content += SUPPORT_URL.startsWith('https://')
      ? `<p class="support">Support server: <a href="${esc(SUPPORT_URL)}">Join the support server</a></p>`
      : '<p class="support">Support server: <span>Invite link not yet provided</span></p>';
    body.push(`<section id="${id}"><h2><span>${num}</span>${esc(heading)}</h2>${content}</section>`);
  });
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#101422"><title>${title} | VELTRIX</title><link rel="stylesheet" href="style.css"></head>
<body><header><div class="bar"><a class="brand" href="index.html"><span class="mark">V</span>VELTRIX</a><nav aria-label="Legal documents">${nav}</nav></div></header>
<main><div class="hero"><div class="eyebrow">VELTRIX / LEGAL</div><h1>${title}</h1><p>${intro}</p><div class="date">Last updated · December 19, 2026</div></div>
<div class="layout"><aside><div class="toc"><strong>On this page</strong>${toc.join('')}</div></aside><article>${body.join('')}<a class="next" href="${other}.html">Read ${otherTitle} →</a></article></div></main>
<footer>© 2026 VELTRIX Development Team <span>Legal documents</span></footer></body></html>`;
}
const privacy = render('privacy','Privacy Policy','By adding or using VELTRIX on your Discord server, you acknowledge that you have read and understood this Privacy Policy. This policy explains what information VELTRIX may collect, how it is used, and how you can request its deletion.',data.privacy);
const terms = render('terms','Terms of Service','By inviting or using VELTRIX on your Discord server, you agree to these Terms of Service.',data.terms);
for (const [name, html] of [['index.html',privacy],['privacy.html',privacy],['terms.html',terms]])
  fs.writeFileSync(path.join(__dirname,name),html);
