/* AP Civilworks, simple site. Every page works on its own; with script on, pages change behind five marble tiles. */
{
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,base=new URL('.',document.baseURI).href,ease='cubic-bezier(.2,.8,.2,1)';
let watchers=[],ticks=[];
const see=(els,fn,o)=>{const io=new IntersectionObserver(es=>es.forEach(e=>fn(e,io)),o);els.forEach(x=>io.observe(x));watchers.push(io)};

/* a photo is laid like a floor: cut into pieces, dropped in one by one, joints closing */
async function lay(box){const im=$('img',box);if(!im)return;try{await im.decode()}catch{}
  const W=box.clientWidth,H=box.clientHeight,nw=im.naturalWidth,nh=im.naturalHeight;if(!W||!nw){box.classList.remove('wait');return}
  $$(':scope>div',box).forEach(d=>d.remove());box.classList.add('wait');
  const c=W>420?4:3,r=Math.max(2,Math.round(c*H/W)),k=Math.max(W/nw,H/nh),bw=nw*k,bh=nh*k,ox=(W-bw)/2,oy=(H-bh)/2,g=document.createElement('div');
  g.style.gridTemplate=`repeat(${r},1fr)/repeat(${c},1fr)`;const run=[];
  for(let y=0;y<r;y++)for(let x=0;x<c;x++){const t=document.createElement('i');t.style.cssText=`background-image:url("${im.currentSrc||im.src}");background-size:${bw}px ${bh}px;background-position:${ox-x*W/c}px ${oy-y*H/r}px`;g.append(t);
    const s=((x*7+y*13)%5-2);run.push(t.animate([{opacity:0,transform:`translate(${s*5}px,-34px) rotate(${s*2.2}deg) scale(.96)`},{opacity:1,offset:.35},{transform:'scale(.965)',offset:.75},{opacity:1,transform:'none'}],{duration:760,delay:(x+y)*85,easing:ease,fill:'both'}).finished)}
  box.append(g);try{await Promise.all(run)}catch{}box.classList.remove('wait');g.remove()}

function start(){
  watchers.forEach(w=>w.disconnect());watchers=[];ticks=[];
  const main=$('#main'),id=main.dataset.page;$$('.yr').forEach(y=>y.textContent=new Date().getFullYear());
  $$('#nav>ul>li>a').forEach(a=>a.getAttribute('href')==id+'.html'?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));

  if(!calm&&'IntersectionObserver'in window){const all=$$('.lay',main);all.forEach(b=>b.classList.add('wait'));
    see(all,(e,io)=>{if(e.isIntersecting){io.unobserve(e.target);lay(e.target)}},{threshold:.12});
    see($$('[data-n]',main),(e,io)=>{if(!e.isIntersecting)return;io.unobserve(e.target);const n=+e.target.dataset.n,x=e.target.dataset.x||'',t0=performance.now();const f=t=>{const p=Math.min(1,(t-t0)/1100);e.target.textContent=Math.round(n*(1-(1-p)**3))+x;p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)},{threshold:.6})}

  /* home: the service under the pointer shows its photo */
  const pick=$('.pick',main);if(pick){const box=$('.lay',pick),im=$('img',box),cap=$('figcaption',pick);const set=a=>{if(a.classList.contains('on'))return;$$('a',pick).forEach(b=>b.classList.toggle('on',b==a));im.srcset='';im.src=a.dataset.src+'.webp';im.alt=cap.textContent=a.dataset.cap;calm||lay(box)};
    pick.addEventListener('pointerover',e=>{const a=e.target.closest('a[data-src]');a&&e.pointerType=='mouse'&&set(a)});pick.addEventListener('focusin',e=>e.target.dataset.src&&set(e.target))}

  /* process: the floor follows the step being read */
  const stage=$('.stage',main);if(stage){const li=$$('.steps li',main),f=()=>{const m=innerHeight*(innerWidth<721?.9:.55);let n=0;li.forEach((l,i)=>{if(l.getBoundingClientRect().top<m)n=i+1});n=Math.max(1,n);stage.dataset.step=n;li.forEach((l,i)=>l.classList.toggle('on',i==n-1))};ticks.push(f);f()}

  /* about: mark the section being read */
  const jump=$$('.jump a',main);if(jump.length)see(jump.map(a=>$(a.getAttribute('href'))),e=>e.isIntersecting&&jump.forEach(a=>{const on=a.getAttribute('href')=='#'+e.target.id;a.classList.toggle('on',on);if(on){const p=a.parentNode;p.scrollTo({left:a.offsetLeft-p.clientWidth/2+a.offsetWidth/2,behavior:calm?'auto':'smooth'})}}),{rootMargin:'-45% 0px -54% 0px'});

  /* portfolio filter */
  const fl=$('.filter',main);if(fl)fl.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('button',fl).forEach(x=>x.setAttribute('aria-pressed',x==b));$$('#grid>li').forEach(l=>{l.hidden=!!b.dataset.k&&l.dataset.f!=b.dataset.k;if(!l.hidden&&!calm&&!$('.wait',l)&&$('.lay',l))lay($('.lay',l))})};

  form()}

function form(){const f=$('#form');if(!f)return;const said=$('#said'),btn=$('#send'),to=f.dataset.to,F=['name','company','email','phone','service','site','message'];
  try{const s=JSON.parse(sessionStorage.apForm||'{}');F.forEach(k=>s[k]&&(f.elements[k].value=s[k]))}catch{}
  const err=k=>{const i=f.elements[k],v=i.value.trim(),m=k=='email'?(!v?'Enter your email so we can reply.':/^\S+@\S+\.\S+$/.test(v)?'':'Check the email address. It should look like name@company.com.'):k=='name'?(v?'':'Enter your name.'):v?'':'Tell us a little about the work.';$(`#${k}-e`).textContent=m;m?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid');return m};
  f.oninput=e=>{if(e.target.getAttribute('aria-invalid'))err(e.target.name);try{sessionStorage.apForm=JSON.stringify(Object.fromEntries(F.map(k=>[k,f.elements[k].value])))}catch{}};
  const mail=()=>{const v=k=>f.elements[k].value.trim(),b=[['Name','name'],['Company','company'],['Email','email'],['Phone','phone'],['Service','service'],['Site','site']].filter(x=>v(x[1])).map(x=>`${x[0]}: ${v(x[1])}`).join('\n')+`\n\n${v('message')}`;return`mailto:${to}?subject=${encodeURIComponent('Website enquiry from '+v('name'))}&body=${encodeURIComponent(b)}`};
  const byMail=t=>{said.textContent=t+' ';const a=document.createElement('a');a.href=mail();a.textContent='Open the email';said.append(a,` or write to ${to}.`)};
  f.onsubmit=async e=>{e.preventDefault();const bad=['name','email','message'].filter(err);if(bad.length){f.elements[bad[0]].focus();return}if(f.elements.botcheck.value)return;
    if(!f.dataset.key){byMail('Your email app should open with the enquiry filled in. If it does not:');location.href=mail();return}
    btn.disabled=true;btn.textContent='Sending…';said.textContent='';
    try{const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:f.dataset.key,subject:'Website enquiry from '+f.elements.name.value,from_name:'AP Civilworks website',...Object.fromEntries(F.map(k=>[k,f.elements[k].value]))})});if(!(await r.json()).success)throw 0;
      const m=f.elements.email.value;f.reset();try{delete sessionStorage.apForm}catch{}said.textContent=`Enquiry sent. We will reply to ${m}.`}catch{byMail('The enquiry could not be sent. Check your connection, or email it instead:')}
    btn.disabled=false;btn.textContent='Send Enquiry'};
  $('#copy').onclick=async e=>{const b=e.target;try{await navigator.clipboard.writeText(to);b.textContent='Email Copied'}catch{b.textContent='Select the address above to copy it'}setTimeout(()=>b.textContent='Copy Email',2200)}}

/* menu */
const nav=$('#nav'),mb=$('#menu'),menu=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu';document.documentElement.style.overflow=o?'hidden':''};
mb.onclick=()=>menu(!nav.classList.contains('open'));$$('.more').forEach(b=>b.onclick=()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!='true'));
addEventListener('keydown',e=>{if(e.key=='Escape'){menu(false);document.activeElement.closest?.('.has')&&document.activeElement.blur()}});
let q=false;addEventListener('scroll',()=>{if(!q){q=true;requestAnimationFrame(()=>{q=false;ticks.forEach(f=>f())})}},{passive:true});

/* full-screen photos */
const box=$('#box');let set=[],at=0;const show=i=>{at=(i+set.length)%set.length;const b=set[at],im=$('img',box);im.src=b.dataset.src;im.alt=$('p',box).textContent=b.dataset.cap;$$('[data-d="-1"],[data-d="1"]',box).forEach(x=>x.hidden=set.length<2);box.open||box.showModal()};
box.onclick=e=>{const d=e.target.dataset.d;if(d=='0'||e.target==box)box.close();else if(d)show(at+ +d)};box.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];d&&show(at+d)};

/* changing page */
const cover=$('#cover'),tiles=$$('i',cover),wipe=(a,b,rev)=>Promise.all(tiles.map((t,i)=>t.animate([{transform:`translateY(${a}%)`},{transform:`translateY(${b}%)`}],{duration:480,delay:(rev?4-i:i)*55,easing:'cubic-bezier(.7,0,.2,1)',fill:'both'}).finished));
const cache={},get=u=>cache[u]??=fetch(u).then(r=>{if(!r.ok)throw 0;return r.text()}).catch(e=>{delete cache[u];throw e});
const jumpTo=h=>{const t=h&&document.getElementById(h);t?t.scrollIntoView({behavior:'instant'}):scrollTo({top:0,behavior:'instant'})};
const shut=()=>$$('.has').forEach(l=>{l.classList.add('shut');l.addEventListener('pointerleave',()=>l.classList.remove('shut'),{once:true});l.addEventListener('focusin',()=>l.classList.remove('shut'),{once:true})});
let busy=false;
async function go(file,hash,push,service){if(busy)return;busy=true;menu(false);
  try{const html=get(base+file);if(!calm){cover.style.visibility='visible';await wipe(101,0)}
    const d=new DOMParser().parseFromString(await html,'text/html'),m=d.getElementById('main');if(!m)throw 0;$('#main').replaceWith(document.adoptNode(m));document.title=d.title;
    if(push)try{history.pushState({f:file,h:hash},'',base+file+(hash?'#'+hash:''))}catch{}
    start();if(service&&$('#service'))$('#service').value=service;jumpTo(hash);m.tabIndex=-1;m.style.outline='none';m.focus({preventScroll:true});
    if(!calm){await wipe(0,-101,1);cover.style.visibility='hidden'}}
  catch{location.href=base+file+(hash?'#'+hash:'')}busy=false}
const file=a=>/^([a-z]+\.html)(?:#([\w-]+))?$/.exec(a?.getAttribute('href')||'');
document.addEventListener('click',e=>{const z=e.target.closest('.zoom');if(z){const g=z.closest('.mosaic,.aw,#grid,.cards')||z.parentNode;set=$$('.zoom',g).filter(x=>!x.closest('[hidden]'));show(set.indexOf(z));return}
  const a=e.target.closest('a'),m=file(a);if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a?.target)return;
  if(m){e.preventDefault();a.blur();shut();const now=$('#main').dataset.page+'.html';if(m[1]==now){menu(false);if(m[2])document.getElementById(m[2]).scrollIntoView({behavior:calm?'instant':'smooth'});else scrollTo({top:0,behavior:calm?'instant':'smooth'});document.activeElement.blur()}else go(m[1],m[2],true,a.dataset.service)}
  else if(a?.getAttribute('href')?.startsWith('#')){const t=$(a.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:calm?'instant':'smooth'})}}});
document.addEventListener('pointerover',e=>{const m=file(e.target.closest?.('a'));m&&get(base+m[1]).catch(()=>{})});
try{history.replaceState({f:$('#main').dataset.page+'.html',h:location.hash.slice(1)},'')}catch{}
addEventListener('popstate',e=>{const f=e.state?.f;if(!f)return;if(f!=$('#main').dataset.page+'.html')go(f,e.state.h,false);else jumpTo(e.state.h)});
start();
}
