// Writes the pages from data.mjs.  Run: node build.mjs
import fs from 'node:fs';
import * as D from './data.mjs';
import LOGO from './logo.mjs';
const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const img=(src,alt,w,h,x='')=>`<img src="${src}.webp" srcset="${src}-s.webp 640w, ${src}.webp 1400w" sizes="(max-width:800px) 92vw, 50vw" alt="${e(alt)}" width="${w}" height="${h}" ${x}>`;
const lay=(src,alt,o={})=>`<figure class="photo ${o.c||''}"><div class="lay" ${o.r?`style="aspect-ratio:${o.r}"`:''}>${img(src,alt,o.w||1400,o.h||1050,o.x||'loading="lazy"')}</div>${o.cap===0?'':`<figcaption>${e(o.cap||alt)}</figcaption>`}</figure>`;
const zoom=(src,cap,o={})=>`<button type="button" class="zoom" data-src="${src}.webp" data-cap="${e(cap)}">${lay(src,cap,{...o,cap:0})}</button>`;

const ABOUT=[['company','About the Company'],['founder','Founder'],['mission','Mission and Vision'],['why','Why Choose AP Civilworks'],['awards','Awards and Recognition'],['team','Meet the Team']];
const NAV=[['index','Home'],['about','About Us',ABOUT],['services','Our Services',D.SERVICES],['process','Our Process'],['portfolio','Our Portfolio'],['partners','Our Partners']];
const mark=`<svg class="mark" viewBox="0 0 875 396" role="img" aria-label="AP Civilworks">
<defs><pattern id="stone" patternUnits="userSpaceOnUse" width="560" height="560"><image href="img/marble.jpg" width="560" height="560"/></pattern>
<linearGradient id="g1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a5208"/><stop offset=".22" stop-color="#f3c04c"/><stop offset=".45" stop-color="#ffe58f"/><stop offset=".62" stop-color="#d18f22"/><stop offset=".85" stop-color="#ffd768"/><stop offset="1" stop-color="#b87413"/></linearGradient>
<linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd768"/><stop offset=".35" stop-color="#b87413"/><stop offset=".6" stop-color="#ffe58f"/><stop offset="1" stop-color="#8a5208"/></linearGradient>
<clipPath id="sweep"><rect x="0" y="0" width="875" height="396"/></clipPath></defs>
<g class="draw">${[...LOGO.stone,...LOGO.gold,LOGO.swoosh].map(d=>`<path pathLength="1" d="${d}"/>`).join('')}</g>
<g class="stone">${LOGO.stone.map((d,i)=>`<path style="--i:${i}" d="${d}"/>`).join('')}</g>
<g class="tower">${LOGO.gold.map(d=>`<path d="${d}"/>`).join('')}</g><g clip-path="url(#sweep)"><path class="swoosh" d="${LOGO.swoosh}"/></g></svg>`;

const page=(id,title,desc,body)=>{const at=NAV.map(([p,n,sub])=>`<li${sub?' class="has"':''}><a href="${p}.html"${p==id?' aria-current="page"':''}>${n}</a>${sub?`<button type="button" class="more" aria-expanded="false" aria-label="${n} submenu"></button><ul>${sub.map(s=>`<li><a href="${p}.html#${s[0]}">${e(s[1])}</a></li>`).join('')}</ul>`:''}</li>`).join('');
fs.writeFileSync(id+'.html',`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${e(title)}</title>
<meta name="claude:search" content="Company website for AP Civilworks, a tile, marble, granite and stone fixing contractor in Mumbai. Separate pages for about, services, process, portfolio, partners and contact. Black, white marble and gold. The logo draws itself on the home page and photos are laid tile by tile. Includes 31 projects with filters and an email enquiry form.">
<meta name="description" content="${e(desc)}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#000000">
<meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(desc)}">
<link rel="icon" href="img/logo-white.png">
<link rel="preload" href="font/saira.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <a class="brand" href="index.html" aria-label="AP Civilworks, home"><img src="img/logo-white.png" alt="AP Civilworks" width="700" height="430"></a>
  <button type="button" id="menu" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav" aria-label="Main"><ul>${at}</ul><a class="btn" href="contact.html">Contact Us</a></nav>
</header>
<main id="main" data-page="${id}">
${body}
</main>
<footer>
  <div class="wrap foot">
    <div><img src="img/logo-white.png" alt="AP Civilworks" width="700" height="430" loading="lazy"></div>
    <nav aria-label="Footer"><ul>${NAV.map(n=>`<li><a href="${n[0]}.html">${n[1]}</a></li>`).join('')}<li><a href="contact.html">Contact Us</a></li></ul></nav>
    <ul>${D.SERVICES.map(s=>`<li><a href="services.html#${s[0]}">${s[1]}</a></li>`).join('')}</ul>
    <div><a href="mailto:${D.EMAIL}">${D.EMAIL}</a><address>${D.ADDRESS.join('<br>')}</address></div>
    <p>© <span class="yr">2026</span> ${D.SITE}</p>
  </div>
</footer>
<div id="cover" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
<dialog id="box" aria-label="Photo"><img alt=""><p></p><div><button type="button" data-d="-1">Previous</button><button type="button" data-d="1">Next</button><button type="button" data-d="0">Close</button></div></dialog>
<script src="main.js"></script>
</body>
</html>
`)};
const cta=(h,p)=>`<section class="cta"><div class="wrap"><div><h2>${h}</h2><p>${p}</p></div><a class="btn" href="contact.html">Send an Enquiry</a></div></section>`;
const head=(h,p,pic)=>`<section class="head${pic?' pic':''}"><div class="wrap"><div><h1>${h}</h1><p>${p}</p></div>${pic||''}</div></section>`;
const tile=c=>`<li${c.tile?` style="background:${c.tile}"`:''}>${c.logo?`<img src="img/clients/${c.logo}.webp" alt="${e(c.name)}" width="${c.w}" height="${c.h}" style="width:${c.s}%" loading="lazy">`:`<span>${e(c.name)}</span>`}</li>`;
const card=([id,n,d,a,f,ph])=>{const cap=[n,d,a].filter(Boolean).join(', ');const inner=ph?`<div class="lay"><img src="img/projects/${id}-s.webp" alt="" loading="lazy"></div>`:`<div class="blank" aria-hidden="true">${e(n)}</div>`;
 return `<li data-f="${e(f)}">${ph?`<button type="button" class="zoom" data-src="img/projects/${id}.webp" data-cap="${e(cap)}">${inner}<b>${e(n)}</b><span>${e([d,a].filter(Boolean).join(', '))}</span></button>`:`<div>${inner}<b>${e(n)}</b><span>${e([d,a].filter(Boolean).join(', '))}</span></div>`}</li>`};
// any photos placed in img/team/ appear in Meet the Team, first one large, in file-name order
const crew=fs.readdirSync('img/team').filter(f=>/\.(jpe?g|png|webp)$/i.test(f)).sort().map(f=>'img/team/'+encodeURI(f));
const plain=(src,c='')=>`<figure class="photo ${c}"><div class="lay"${c?' style="aspect-ratio:16/9"':''}><img src="${src}" alt="The AP Civilworks team on site" loading="lazy"></div></figure>`;
const count=D.PROJECTS.length, best=D.CLIENTS.filter(c=>c.tier=='best'), belt=D.CLIENTS.filter(c=>c.logo);
const ceremony=['img/awards/ceremony',`${D.FOUNDER.split(' ').slice(0,2).join(' ')} receiving the trophy and certificate from Viceroy Properties`];

/* home */
page('index','AP Civilworks | Tile, Marble, Granite and Stone Fixing, Mumbai',`AP Civilworks fixes tile, marble, granite and stone for developers in Mumbai and across India. ${count} completed projects.`,`
<section class="hero"><div>${mark}<img class="word" src="img/word-white.png" alt="" width="600" height="47">
  <h1>Where Vision Meets Construction</h1>
  <p class="go"><a class="btn" href="contact.html">Send an Enquiry</a><a class="btn line" href="portfolio.html">See Our Work</a></p></div></section>
<section class="intro"><div class="wrap">
  <h2>We fix tile, marble, granite and stone for the people who build Mumbai</h2>
  <dl><div><dt>Completed projects</dt><dd data-n="${count}">${count}</dd></div><div><dt>Clients</dt><dd data-n="${D.CLIENTS.length}">${D.CLIENTS.length}</dd></div><div><dt>Years, company</dt><dd data-n="20" data-x="+">20+</dd></div><div><dt>Years, founder</dt><dd data-n="34" data-x="+">34+</dd></div></dl>
</div></section>
<section class="svc"><div class="wrap">
  <h2>Our Services</h2>
  <div class="pick"><ul>${D.SERVICES.map((s,i)=>`<li><a href="services.html#${s[0]}" data-src="img/service/${s[3]}" data-cap="${e(s[4])}"${i==1?' class="on"':''}>${s[1]}</a></li>`).join('')}</ul>${lay('img/service/marble',D.SERVICES[1][4])}</div>
</div></section>
<section class="flow"><div class="wrap"><h2>Our Process</h2>
  <ol>${D.STEPS.map(s=>`<li><b>${s[0]}</b></li>`).join('')}</ol>
  <p><a class="link" href="process.html">See how a floor is laid</a></p></div></section>
<section class="work"><div class="wrap">
  <div class="bar"><h2>Our Portfolio</h2><a class="link" href="portfolio.html">All ${count} projects</a></div>
  <div class="lead">${zoom('img/tagore/3','96 Tagore, Santacruz: lobby with the reception wall and marble floor')}<div><h3>96 Tagore</h3><p>Notandas Realty, Santacruz</p><p>Lobby floor, reception wall, entrance columns, boundary wall and paving.</p><a class="link" href="portfolio.html#tagore">See the photos</a></div></div>
  <ul class="cards four">${D.FEATURED.map(f=>card(D.PROJECTS.find(p=>p[0]==f))).join('')}</ul>
</div></section>
<section class="logos"><div class="wrap bar"><h2>Our Partners</h2><a class="link" href="partners.html">All ${D.CLIENTS.length} partners</a></div>
  <div class="belt"><ul class="tiles">${belt.map(tile).join('')}</ul><ul class="tiles" aria-hidden="true">${belt.map(tile).join('')}</ul></div></section>
<section class="prize"><div class="wrap two">${lay(...ceremony)}<div><h2>Contractor of the Month</h2><p>Awarded by Viceroy Properties in August 2025, along with The Key Contributor Award.</p><a class="link" href="about.html#awards">All awards</a></div></div></section>
${D.TESTIMONIALS.length?`<section class="say"><div class="wrap"><h2>Client Testimonials</h2><ul>${D.TESTIMONIALS.map(t=>`<li><blockquote>${e(t[0])}</blockquote><b>${e(t[1])}</b><span>${e(t[2])}</span></li>`).join('')}</ul></div></section>`:''}
${cta('Have a floor, a wall or a facade to set?','Tell us the site and the stone. We will reply by email.')}`);

/* about */
page('about','About Us | AP Civilworks','About AP Civilworks: the company, its founder, mission and vision, awards and team.',`
${head('About Us','A Mumbai contractor for tile, marble, granite and stone, trusted by developers for over two decades.')}
<nav class="jump" aria-label="On this page"><div class="wrap">${ABOUT.map(a=>`<a href="#${a[0]}">${a[1]}</a>`).join('')}</div></nav>
<section id="company"><div class="wrap two"><div><h2>About the Company</h2><p>AP Civilworks works on residential and commercial projects, industrial construction, interiors, renovation and infrastructure, with tile, marble and stone fixing as its trade.</p><p>With over two decades of experience and projects across India, the focus stays on quality workmanship, timely execution and reliable solutions.</p><p class="big">We don't just build structures. We build lasting relationships.</p></div>${lay('img/tagore/3','Lobby at 96 Tagore, Santacruz',{x:''})}</div></section>
<section id="founder" class="marble"><div class="wrap two"><img class="bust" src="img/founder.webp" alt="${e(D.FOUNDER)}, founder of AP Civilworks" width="842" height="674"><div><h2>${e(D.FOUNDER)}</h2><p class="role">Founder</p><p>More than 34 years in construction, and a company built on trust, integrity and customer satisfaction.</p><p>He believes in creating spaces that stand the test of time.</p></div></div></section>
<section id="mission" class="mv"><div class="wrap"><div><h2>Mission</h2><p>To deliver high-quality, reliable and cost-effective construction solutions through professional workmanship, transparency and customer satisfaction.</p></div><div><h2>Vision</h2><p>To become a trusted name in India's construction industry by delivering innovative, sustainable and high-quality projects that create lasting value.</p></div></div></section>
<section id="why"><div class="wrap"><h2>Why Choose AP Civilworks</h2><dl class="why">${D.WHY.map(w=>`<div><dt>${w[0]}</dt><dd>${w[1]}</dd></div>`).join('')}</dl></div></section>
<section id="awards" class="dark"><div class="wrap"><h2>Awards and Recognition</h2><div class="aw">${zoom(...ceremony)}<ul>${D.AWARDS.map(a=>`<li><button type="button" class="zoom" data-src="img/awards/${a[3]}.webp" data-cap="${e(`${a[1]}, ${a[2]}, ${a[0]}`)}"><img src="img/awards/${a[3]}-s.webp" alt="" loading="lazy"><b>${a[1]}</b><span>${a[2]}, ${a[0]}</span></button></li>`).join('')}</ul></div></div></section>
<section id="team"><div class="wrap"><h2>Meet the Team</h2>${crew.length?plain(crew[0],'wide')+(crew.length>1?`<div class="crew">${crew.slice(1).map(x=>plain(x)).join('')}</div>`:''):lay('img/awards/team','The AP Civilworks site team with their certificates',{c:'wide',r:'16/9'})}${D.TEAM.length?`<ul class="people">${D.TEAM.map(t=>`<li><b>${e(t[0])}</b><span>${e(t[1])}</span></li>`).join('')}</ul>`:''}</div></section>
${cta('Work with us','Send the details of your site and we will reply by email.')}`);

/* services */
page('services','Our Services | AP Civilworks','Tile and marble installation, granite and stone works, stone cladding, flooring and specialised fixing in Mumbai and across India.',`
${head('Our Services','Six trades, one team.')}
<div class="rows">${D.SERVICES.map((s,i)=>`<section id="${s[0]}"><div class="wrap two">${lay('img/service/'+s[3],s[4],i?{}:{x:''})}<div><h2>${s[1]}</h2><p>${s[2]}</p><a class="link" href="contact.html" data-service="${s[1]}">Ask about ${s[1].toLowerCase()}</a></div></div></section>`).join('')}</div>
${cta('Not sure which one you need?','Describe the space and we will suggest the right approach.')}`);

/* process */
page('process','Our Process | AP Civilworks','How AP Civilworks lays a floor: level, dry lay, fix, inlay and polish.',`
${head('Our Process','Five stages, in the same order every time. Scroll and watch one floor get laid.')}
<section class="steps"><div class="wrap">
  <div class="stage" data-step="0" aria-hidden="true"><div class="floor"><em></em>${Array.from({length:20},(_,i)=>`<i style="--n:${i};--x:${((i*37)%11-5)*2.2}px;--y:${((i*53)%9-4)*2.4}px;--r:${((i*29)%9-4)*1.5}deg;background-position:${(i*61)%100}% ${(i*43)%100}%"></i>`).join('')}<s></s><u></u></div></div>
  <ol>${D.STEPS.map(s=>`<li><h2>${s[0]}</h2><p>${s[1]}</p></li>`).join('')}</ol>
</div></section>
${cta('Ready to start with step one?','Send us the site and the area to be laid.')}`);

/* portfolio */
const areas=[...new Set(D.PROJECTS.map(p=>p[4]))];
page('portfolio','Our Portfolio | AP Civilworks',`${count} completed projects by AP Civilworks, by area, for Lodha, Wadhwa, Sunteck, Notandas, Kolte Patil and others.`,`
${head('Our Portfolio',`${count} successfully completed projects, from Borivali to Fort and beyond Mumbai.`)}
<section id="tagore"><div class="wrap"><div class="bar"><div><h2>96 Tagore</h2><p>Notandas Realty, Santacruz</p></div></div><div class="mosaic">${D.GALLERY.tagore.map((c,i)=>zoom('img/tagore/'+(i+1),c)).join('')}</div></div></section>
${D.ONGOING.length?`<section id="ongoing"><div class="wrap"><h2>Ongoing Projects</h2><ul class="cards">${D.ONGOING.map(o=>card([o[3],o[0],o[1],o[2],'',1])).join('')}</ul></div></section>`:''}
<section id="completed" class="soft"><div class="wrap"><h2>Completed Projects</h2>
  <div class="filter" role="group" aria-label="Filter by area"><button type="button" aria-pressed="true" data-k="">All ${count}</button>${areas.map(a=>`<button type="button" aria-pressed="false" data-k="${e(a)}">${e(a)}</button>`).join('')}</div>
  <ul class="cards" id="grid">${D.PROJECTS.map(card).join('')}</ul></div></section>
${cta('Want your project on this page?','Tell us what you are building.')}`);

/* partners */
page('partners','Our Partners | AP Civilworks','Builders and developers AP Civilworks has worked with, including Lodha, The Wadhwa Group, Notandas Realty, Viceroy Properties and Reliance.',`
${head('Our Partners',`The ${D.CLIENTS.length} builders, developers and companies we have worked with.`)}
<section class="soft"><div class="wrap"><ul class="tiles best">${best.map(tile).join('')}</ul><ul class="tiles rest">${D.CLIENTS.filter(c=>c.tier!='best').map(tile).join('')}</ul></div></section>
${cta('Building something?','We would like to work with you too.')}`);

/* contact */
const f=(id,l,x,req,wide)=>`<div class="f${wide?' all':''}"><label for="${id}">${l}${req?'':' <small>(optional)</small>'}</label>${x}${req?`<p class="err" id="${id}-e"></p>`:''}</div>`;
page('contact','Contact Us | AP Civilworks',`Send an enquiry to AP Civilworks, Borivali West, Mumbai. ${D.EMAIL}`,`
<section class="contact"><div class="wrap"><div><h1>Contact Us</h1><p>Tell us what needs fixing and where. We will reply by email.</p>
  <h2>Email</h2><p class="big"><a href="mailto:${D.EMAIL}">${D.EMAIL}</a></p><button type="button" class="btn line" id="copy">Copy Email</button>
  <h2>Office</h2><address>${D.ADDRESS.join('<br>')}</address></div>
<form id="form" novalidate data-key="${e(D.FORM_KEY)}" data-to="${D.EMAIL}">
${f('name','Full Name','<input id="name" name="name" autocomplete="name" required aria-describedby="name-e">',1)}
${f('company','Company','<input id="company" name="company" autocomplete="organization">')}
${f('email','Email','<input id="email" name="email" type="email" autocomplete="email" required aria-describedby="email-e">',1)}
${f('phone','Phone','<input id="phone" name="phone" type="tel" autocomplete="tel">')}
${f('service','Service Needed',`<select id="service" name="service"><option value="">Choose a service</option>${D.SERVICES.map(s=>`<option>${s[1]}</option>`).join('')}<option>Other</option></select>`)}
${f('site','Site Location','<input id="site" name="site" autocomplete="off">')}
${f('message','Project Description','<textarea id="message" name="message" rows="5" required aria-describedby="message-e"></textarea>',1,1)}
<div class="hp" aria-hidden="true"><label for="web">Leave empty</label><input id="web" name="botcheck" tabindex="-1" autocomplete="off"></div>
<div class="f all"><button class="btn" id="send">Send Enquiry</button><p id="said" role="status"></p></div>
</form></div></section>`);
console.log('Wrote 7 pages.');
