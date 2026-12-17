/* Builds every page from content.js. Each page sets <body data-page="...">. */
(function(){
  var D = window.PORTFOLIO;
  var PAGE = document.body.getAttribute('data-page') || 'home';

  var esc = function(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]}); };
  var ext = function(u){ return /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ''; };
  // **bold** and [text](url)
  var fmt = function(s){
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,function(m,t,u){ return '<a href="'+u+'"'+ext(u)+'>'+t+'</a>'; });
  };
  var $ = function(s,el){return (el||document).querySelector(s)};
  var $$ = function(s,el){return Array.prototype.slice.call((el||document).querySelectorAll(s))};

  var ICONS = {
    linkedin:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z"/></svg>',
    youtube:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8zM10 15V9l5.2 3z"/></svg>',
    facebook:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46H16.6V4.5A21 21 0 0 0 14.3 4.4c-2.3 0-3.8 1.4-3.8 3.9v2.2H8v3h2.5V21z"/></svg>',
    instagram:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/></svg>',
    email:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.5 6l8.5 7 8.5-7" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
  };

  /* ---------- shared pieces ---------- */
  var NAV = [
    {id:'home', label:'Home', href:'index.html'},
    {id:'research', label:'Research & Projects', href:'research.html'},
    {id:'service', label:'Service & Leadership', href:'service.html'},
    {id:'speaking', label:'Speaking & Writing', href:'speaking.html'},
    {id:'awards', label:'Awards', href:'awards.html'},
    {id:'gallery', label:'Gallery', href:'gallery.html'}
  ];
  var email = (D.connect.filter(function(c){return c.kind==='email'})[0]||{});

  function nav(){
    return '<nav class="nav" aria-label="Main"><div class="wrap">'
      + '<a class="brand" href="index.html">'+esc(D.name)+'</a>'
      + '<button class="menu-btn" type="button" id="menuBtn" aria-expanded="false" aria-controls="navList">Menu</button>'
      + '<ul id="navList">'+NAV.map(function(n){return '<li><a href="'+n.href+'"'+(n.id===PAGE?' aria-current="page"':'')+'>'+esc(n.label)+'</a></li>'}).join('')+'</ul>'
      + '<a class="btn small nav-cta" href="index.html#contact">Contact me</a>'
      + '</div></nav>';
  }
  function footer(){
    return '<footer><div class="wrap"><span>© '+esc(D.name)+'</span><span>Every photo of a patient or participant is shared with their permission.</span></div></footer>';
  }
  function head(kicker,title,lead,meta){
    return '<div class="sec-head">'+(kicker?'<p class="eyebrow">'+esc(kicker)+'</p>':'')+'<h2>'+esc(title)+'</h2>'+(meta?'<p class="meta">'+fmt(meta)+'</p>':'')+(lead?'<p class="lead">'+fmt(lead)+'</p>':'')+'</div>';
  }
  function pageHead(kicker,title,lead){
    return '<header class="page-head"><div class="wrap"><p class="eyebrow">'+esc(kicker)+'</p><h1>'+esc(title)+'</h1>'+(lead?'<p class="lead">'+fmt(lead)+'</p>':'')+'</div></header>';
  }
  function photo(it,group){
    var media = it.video
      ? '<video src="'+esc(it.video)+'" controls playsinline preload="metadata"></video>'
      : '<button class="zoom" type="button" data-group="'+group+'" data-t="'+esc(it.caption||'')+'"><img src="'+esc(it.image)+'" alt="'+esc(it.alt||it.caption||'')+'" loading="lazy"'+(it.pos?' style="object-position:'+esc(it.pos)+'"':'')+'></button>';
    return '<figure class="photo">'+media+(it.caption?'<figcaption>'+fmt(it.caption)+(it.link?' <a href="'+esc(it.link)+'"'+ext(it.link)+'>Open</a>':'')+'</figcaption>':'')+'</figure>';
  }
  var gcount = 0;
  // one strong photo per project: galleries show only their first item; the rest live on the Gallery page
  function block(b){
    switch(b.type){
      case 'p': return '<p>'+fmt(b.text)+'</p>';
      case 'h': return '<h4 class="bh">'+esc(b.text)+'</h4>';
      case 'note': return '<p class="note">'+fmt(b.text)+'</p>';
      case 'callout': return '<div class="callout"><p>'+fmt(b.text)+'</p></div>';
      case 'stat': return '<div class="stat"><b class="big">'+esc(b.value)+'</b><p>'+fmt(b.text)+'</p></div>';
      case 'list': return '<div class="blist">'+(b.title?'<h4>'+esc(b.title)+(b.note?' <span>'+esc(b.note)+'</span>':'')+'</h4>':'')+'<ul>'+b.items.map(function(x){return '<li>'+fmt(x)+'</li>'}).join('')+'</ul></div>';
      case 'gallery':
        var first = b.items[0], side = (b.side||[]).map(block).join('');
        return '<div class="split'+(first?'':' noimg')+'">'+(first?photo(first,'g'+(gcount++)):'')+(side?'<div class="side">'+side+'</div>':'')+'</div>';
    }
    return '';
  }
  var blocks = function(list){ return '<div class="blocks">'+list.map(block).join('')+'</div>'; };
  function contactCards(){
    return '<div class="contact">'+D.connect.map(function(c){return '<a class="card" href="'+esc(c.url)+'"'+ext(c.url)+'>'+ICONS[c.kind]+'<b>'+esc(c.label)+'</b><span>'+esc(c.handle)+'</span></a>'}).join('')+'</div>';
  }

  /* ---------- pages ---------- */
  var P = {};

  P.home = function(){
    var H = D.hero, h = '';
    h += '<section class="hero"><div class="wrap"><div>'
       + '<p class="eyebrow">'+esc(H.kicker)+'</p><h1>'+esc(D.name)+'</h1>'
       + '<div class="lines">'+H.lines.map(function(l){return '<p>'+fmt(l)+'</p>'}).join('')+'</div>'
       + '<div class="actions"><a class="btn" href="'+esc(H.cv)+'" download>Download CV</a><a class="btn ghost" href="#contact">Contact me</a></div>'
       + '</div><div class="portrait"><img src="'+esc(H.photo)+'" alt="'+esc(H.photoAlt)+'" style="object-position:'+esc(H.photoPos)+'"></div></div></section>';

    h += '<section class="soft" id="about"><div class="wrap">'+head('About','Education and goals')
       + '<div class="two"><div class="card"><ul class="glance">'+D.glance.map(function(g){return '<li><b>'+esc(g.label)+'</b><span>'+fmt(g.value)+'</span></li>'}).join('')+'</ul></div>'
       + '<div class="card"><p class="eyebrow" style="margin-bottom:12px">Statement of purpose</p><p class="statement">'+fmt(D.statement)+'</p></div></div></div></section>';

    h += '<section id="highlights"><div class="wrap">'+head('Highlights','What I have built','Three projects that show how I work. Each one has a full page with photos and results.')
       + '<div class="cards c3">'+D.highlights.map(function(x){
           return '<article class="card hl"><div class="img"><img src="'+esc(x.image)+'" alt="'+esc(x.alt)+'" loading="lazy"></div>'
             + '<h3>'+esc(x.title)+'</h3><p class="role">'+esc(x.role)+'</p>'
             + '<dl><dt>What I did</dt><dd>'+fmt(x.did)+'</dd><dt>Result</dt><dd>'+fmt(x.result)+'</dd></dl>'
             + '<a class="more-link" href="'+esc(x.link)+'">See more →</a></article>';
         }).join('')+'</div></div></section>';

    h += '<section class="soft" id="awards"><div class="wrap">'+head('Recognition','Top awards')
       + '<div class="card"><ul class="list">'+D.topAwards.map(function(a){return '<li><b>'+esc(a.title)+'</b><span>'+esc(a.meta)+'</span></li>'}).join('')+'</ul>'
       + '<a class="more-link" href="awards.html">See all awards and certificates →</a></div></div></section>';

    h += '<section id="contact"><div class="wrap">'+head('Contact','Let’s talk','The fastest way to reach me is email or LinkedIn.')
       + '<p><a class="email-big" href="'+esc(email.url)+'">'+esc(email.handle)+'</a></p><div style="margin-top:28px">'+contactCards()+'</div></div></section>';
    return h;
  };

  P.research = function(){
    var R = D.research, h = '';
    h += pageHead('Research & Projects','Research & Projects',R.lead);
    h += '<section id="research" style="padding-top:40px"><div class="wrap">'
       + '<div class="card"><h3 style="margin-bottom:16px">Conferences</h3><ul class="confs">'+R.conferences.map(function(c){
           return '<li><div><b>'+esc(c.name)+'</b><span>'+esc(c.where)+'</span></div><div><b class="res">'+esc(c.result)+'</b>'+(c.note?'<span>'+esc(c.note)+'</span>':'')+'</div></li>';
         }).join('')+'</ul></div>'
       + R.projects.map(function(p){
           return '<article class="card project"><p class="kick">'+esc(p.kicker)+'</p><h3>'+esc(p.title)+'</h3>'+(p.meta?'<p class="pmeta">'+fmt(p.meta)+'</p>':'')+'<div style="margin-top:20px">'+blocks(p.blocks)+'</div></article>';
         }).join('')
       + '</div></section>';
    h += '<section class="soft" id="neurosynapse"><div class="wrap">'+head('Passion project','NeuroSynapse','',D.neurosynapse.meta)+'<div class="card">'+blocks(D.neurosynapse.blocks)+'</div></div></section>';
    h += '<section id="bioboost"><div class="wrap">'+head('Passion project','BioBoost NeuroNutri · Seeds for Hope','',D.bioboost.meta)+'<div class="card">'+blocks(D.bioboost.blocks)+'</div></div></section>';
    return h;
  };

  P.service = function(){
    var S = D.service, Y = S.youthgen, h = '';
    var role = function(r){ return '<article class="card"><h3>'+esc(r.title)+'</h3><p class="when">'+esc(r.dates)+'</p><p class="body">'+fmt(r.text)+'</p></article>'; };
    var firsts = (S.photoGroups||[]).map(function(g){ return g.photos[0]; });
    h += pageHead('Service & Leadership','Service, Leadership & Teamwork',S.lead);
    h += '<section style="padding-top:40px"><div class="wrap">'+head('','Community service')
       + '<div class="cards c3">'+S.volunteering.map(role).join('')+'</div>'
       + '<div class="grid g3" style="margin-top:24px">'+firsts.map(function(p){return photo(p,'svc')}).join('')+'</div>'
       + '<a class="more-link" href="gallery.html#service">More photos in the gallery →</a></div></section>';
    h += '<section class="soft"><div class="wrap">'+head('','Leadership')
       + '<article class="card"><div class="split">'+photo({image:Y.image,caption:Y.caption,alt:Y.alt},'yg')+'<div class="side"><h3>'+esc(Y.title)+'</h3><p class="when">'+fmt(Y.meta)+'</p><p class="body">'+fmt(Y.text)+'</p></div></div></article>'
       + '<div class="cards c2" style="margin-top:20px">'+S.leadership.map(role).join('')+'</div></div></section>';
    var T = D.teamwork, tp = T.blocks.filter(function(b){return b.type==='p'}), tg = T.blocks.filter(function(b){return b.type==='gallery'})[0];
    h += '<section id="teamwork"><div class="wrap">'+head('','Teamwork',T.lead)
       + '<article class="card"><div class="split">'+(tg?photo(tg.items[0],'tw'):'')+'<div class="side blocks">'+tp.map(block).join('')+'<a class="more-link" href="gallery.html#teamwork">More teamwork photos →</a></div></div></article></div></section>';
    return h;
  };

  P.speaking = function(){
    var M = D.mic, W = D.writing, A = D.art, h = '';
    h += pageHead('Speaking & Writing','Speaking, Writing & Art',M.lead);
    h += '<section style="padding-top:40px" id="speaking"><div class="wrap">'+head('','On the microphone and on stage')
       + '<div class="cards c2">'+M.highlights.map(function(x){
           return '<div class="card"><h3>'+esc(x.title)+'</h3><p class="body">'+esc(x.text)+'</p>'+(x.filter?'<a class="more-link" href="awards.html?f='+x.filter+'#certificates">See the certificates →</a>':'')+'</div>';
         }).join('')+'</div>'
       + '<div class="grid" style="margin-top:24px">'+[M.photos[0],M.photos[1],D.onstage.photos[5],D.onstage.photos[1]].filter(Boolean).map(function(p){return photo(p,'mic')}).join('')+'</div>'
       + '<a class="more-link" href="gallery.html#stage">More moments on stage →</a></div></section>';
    h += '<section class="soft" id="writing"><div class="wrap">'+head('','Writing',W.lead)+'<div class="card">'+blocks(W.blocks)
       + (W.link?'<p style="margin-top:22px"><a class="btn" href="'+esc(W.link.url)+'" target="_blank" rel="noopener">'+esc(W.link.label)+'</a></p>':'')+'</div></div></section>';
    h += '<section id="art"><div class="wrap">'+head('','Art & Photography',A.lead)
       + '<div class="card"><div class="split">'+(A.items[0]?photo(A.items[0],'art'):'')+'<div class="side"><p class="body" style="color:var(--ink-2)">'+esc(A.note||'')+'</p>'
       + (A.link?'<p style="margin-top:18px"><a class="btn" href="'+esc(A.link.url)+'" target="_blank" rel="noopener">'+esc(A.link.label)+'</a></p>':'')+'</div></div></div></div></section>';
    return h;
  };

  P.awards = function(){
    var count = function(id){ return D.certificates.filter(function(c){return c.cat===id}).length; }, h = '';
    h += pageHead('Awards','Awards & Recognition','Selected honors first, then press features, then the certificates themselves. Tap any certificate to read it.');
    h += '<section style="padding-top:40px"><div class="wrap">'+head('','Selected honors')
       + '<div class="card"><ul class="list">'+D.honors.map(function(x){return '<li><b>'+esc(x.title)+'</b><span>'+esc(x.meta)+'</span></li>'}).join('')+'</ul></div></div></section>';
    h += '<section class="soft"><div class="wrap">'+head('','Featured')
       + '<div class="card"><ul class="list">'+D.featured.map(function(f){return '<li>'+(f.url?'<a href="'+esc(f.url)+'"'+ext(f.url)+'><b>'+esc(f.title)+' ↗</b></a>':'<b>'+esc(f.title)+'</b>')+'<span>'+esc(f.meta)+'</span></li>'}).join('')+'</ul></div></div></section>';
    h += '<section id="certificates"><div class="wrap">'+head('','Certificates')
       + '<div class="chips" role="group" aria-label="Filter certificates"><button class="chip" type="button" data-f="all" aria-pressed="true">All<span>'+D.certificates.length+'</span></button>'
       + D.certFilters.map(function(f){return '<button class="chip" type="button" data-f="'+f.id+'" aria-pressed="false">'+esc(f.label)+'<span>'+(count(f.id)+(f.id==='recitation'?count('child'):0))+'</span></button>'}).join('')+'</div>'
       + '<div class="grid">'+D.certificates.map(function(c){
           var meta = c.issuer+(c.year?' · '+c.year:'');
           return '<div class="cert" data-f="'+c.cat+'"><button class="zoom" type="button" data-group="certs" data-t="'+esc(c.title+' · '+meta)+'"><img src="'+esc(c.image)+'" alt="'+esc('Certificate: '+c.title+', '+meta)+'" loading="lazy"></button><h3>'+esc(c.title)+'</h3><p class="issuer">'+esc(meta)+'</p><p class="desc">'+esc(c.text)+'</p></div>';
         }).join('')+'</div></div></section>';
    return h;
  };

  P.gallery = function(){
    var groups = [], h = '';
    var research = []; D.research.projects.forEach(function(p){ p.blocks.forEach(function(b){ if(b.type==='gallery') research = research.concat(b.items.filter(function(i){return !/certs\//.test(i.image)})); }); });
    var proj = []; [D.neurosynapse, D.bioboost].forEach(function(x){ x.blocks.forEach(function(b){ if(b.type==='gallery') proj = proj.concat(b.items); }); });
    groups.push({id:'research', label:'Research', items:research});
    groups.push({id:'projects', label:'NeuroSynapse and BioBoost', items:proj});
    groups.push({id:'service', label:'Community service', items:[].concat.apply([], (D.service.photoGroups||[]).map(function(g){return g.photos})).concat([{image:D.service.youthgen.image,caption:D.service.youthgen.caption,alt:D.service.youthgen.alt}])});
    var tg = D.teamwork.blocks.filter(function(b){return b.type==='gallery'})[0];
    groups.push({id:'teamwork', label:'Teamwork', items:tg?tg.items:[]});
    groups.push({id:'stage', label:'Speaking and on stage', items:D.mic.photos.concat(D.onstage.photos)});
    groups.push({id:'art', label:'Art', items:D.art.items});
    h += pageHead('Gallery','Moments','Photos from my research, projects, service and time on stage. Tap any photo to enlarge it.');
    h += '<section style="padding-top:40px"><div class="wrap">'+groups.filter(function(g){return g.items.length}).map(function(g){
           return '<h2 class="grp" id="'+g.id+'">'+esc(g.label)+'</h2><div class="grid">'+g.items.map(function(p){return photo(p,'gal-'+g.id)}).join('')+'</div>';
         }).join('')+'</div></section>';
    return h;
  };

  document.body.insertAdjacentHTML('afterbegin', nav());
  $('#main').innerHTML = (P[PAGE]||P.home)();
  document.body.insertAdjacentHTML('beforeend', footer());
  document.title = (PAGE==='home' ? D.name : (NAV.filter(function(n){return n.id===PAGE})[0]||{}).label + ' · ' + D.name);

  /* ---------- mobile menu ---------- */
  var mb = $('#menuBtn'), nl = $('#navList');
  mb.addEventListener('click',function(){ var o = nl.classList.toggle('open'); mb.setAttribute('aria-expanded', o?'true':'false'); });
  nl.addEventListener('click',function(e){ if(e.target.closest('a')){ nl.classList.remove('open'); mb.setAttribute('aria-expanded','false'); } });

  /* ---------- certificate filters ---------- */
  var chips = $$('.chip'), certs = $$('.cert');
  function filter(f){
    chips.forEach(function(c){c.setAttribute('aria-pressed',c.dataset.f===f?'true':'false')});
    certs.forEach(function(c){ c.hidden = !(f==='all' || c.dataset.f===f || (f==='recitation' && c.dataset.f==='child')); });
  }
  chips.forEach(function(c){c.addEventListener('click',function(){filter(c.dataset.f)})});
  var qf = (location.search.match(/[?&]f=([a-z]+)/)||[])[1]; if(qf && chips.length) filter(qf);

  /* ---------- lightbox ---------- */
  document.body.insertAdjacentHTML('beforeend','<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Enlarged image"><button class="lb-btn lb-close" type="button" id="lbClose">Close</button><button class="lb-btn lb-prev" type="button" id="lbPrev">Prev</button><button class="lb-btn lb-next" type="button" id="lbNext">Next</button><img id="lbImg" alt=""><div class="lb-cap"><span id="lbT"></span></div></div>');
  var lb=$('#lb'), img=$('#lbImg'), T=$('#lbT'), group=[], idx=0, opener=null;
  function show(i){ idx=(i+group.length)%group.length; var b=group[idx], im=$('img',b); img.src=im.src; img.alt=im.alt; T.textContent=b.dataset.t||''; var multi=group.length>1; $('#lbPrev').hidden=!multi; $('#lbNext').hidden=!multi; }
  function open(b){ opener=b; group=$$('.zoom[data-group="'+b.dataset.group+'"]').filter(function(x){return !x.closest('[hidden]')}); show(group.indexOf(b)); lb.classList.add('open'); document.body.style.overflow='hidden'; $('#lbClose').focus(); }
  function close(){ lb.classList.remove('open'); document.body.style.overflow=''; img.removeAttribute('src'); if(opener) opener.focus(); }
  $$('.zoom').forEach(function(b){ b.addEventListener('click',function(){open(b)}); });
  $('#lbClose').addEventListener('click',close);
  $('#lbPrev').addEventListener('click',function(){show(idx-1)});
  $('#lbNext').addEventListener('click',function(){show(idx+1)});
  lb.addEventListener('click',function(e){ if(e.target===lb) close(); });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape' && lb.classList.contains('open')) close();
    if(!lb.classList.contains('open')) return;
    if(e.key==='ArrowLeft') show(idx-1); else if(e.key==='ArrowRight') show(idx+1);
  });
})();
