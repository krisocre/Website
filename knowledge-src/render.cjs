const fs = require('node:fs');
const path = require('node:path');
const {groups,supplements,newEntries} = require('./catalogue.cjs');
const toolMarkup = require('./tool-markup.cjs');
const snippets = require('./descriptions.cjs');
const directory = path.join(__dirname,'../blog');
const esc = text => String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plain = text => text.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&#39;|&rsquo;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();
const title = 'Google Review Knowledge Centre | ReviewRemoval Canada';
const readableDate = iso => new Intl.DateTimeFormat('en-CA',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(iso+'T12:00:00Z'));
const description = 'Find sourced answers about Google review policies, reporting, appeals and Canadian privacy questions. Explore original research, case studies and free tools.';
function getLegacy(href) {
  const html = fs.readFileSync(path.join(directory,href),'utf8');
  return {href,title:plain(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)[1]),summary:plain(html.match(/<meta name="description" content="([^"]+)"/)[1])};
}
function metadata(entry) {
  if (snippets[entry.slug]) return snippets[entry.slug];
  const sentences = entry.answer.match(/[^.!?]+[.!?]+(?:[”’])?|[^.!?]+$/g) || [entry.answer];
  let result='';
  for (const sentence of sentences) {
    const next=(result+' '+sentence.trim()).trim();
    if (esc(next).length>181) break;
    result=next;
  }
  if (esc(result).length>=80) return result;
  throw Error('Write a concise standalone description in descriptions.cjs for '+entry.slug);
}
function head(t,d,extra='') {
  return `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#17353e"><title>${esc(t)}</title><meta name="description" content="${esc(d)}"><link rel="icon" href="../favicon.svg" type="image/svg+xml"><link rel="alternate" type="application/rss+xml" title="ReviewRemoval Knowledge Centre" href="../feed.xml"><link rel="stylesheet" href="../styles.css"><link rel="stylesheet" href="blog.css"><link rel="stylesheet" href="knowledge.css"><script src="../script.js?v=20261112-chatgpt-ads" defer></script>${extra}</head>`;
}
function groupRecords() {
  return [...groups,...supplements].map(group=>{
    const records=[...group.legacy.map(getLegacy),...newEntries.filter(e=>e.group===group.key).map(e=>({href:e.slug+'.html',title:e.title,summary:e.answer}))];
    if(group.target && records.length!==group.target) throw Error(group.key+' count '+records.length+' != '+group.target);
    return {...group,records};
  });
}
function hub(list,header,footer) {
  const rows=list.map(group=>`<details class="kc-group" id="${group.key}"><summary><span><strong>${esc(group.name)}</strong><small>${esc(group.description)}</small></span><span class="kc-count">${group.records.length}</span></summary><ul>${group.records.map(r=>`<li data-summary="${esc(r.summary)}"><a href="${esc(r.href)}">${esc(r.title)}</a></li>`).join('')}</ul></details>`).join('\n');
  return head(title,description,'<script src="knowledge-search.js" defer></script>')+`<body class="blog-page"><div id="top"></div>${header}<main class="knowledge-centre" id="main">
  <header class="kc-hero"><div class="wrap"><p class="kc-eyebrow">ReviewRemoval · Canada</p><h1>Google Review <em>Knowledge Centre</em></h1><p class="kc-deck">What qualifies for removal? What evidence matters? Find the rule, check the source and choose your next step.</p><div class="kc-search" hidden><label for="kc-query">Search the knowledge centre</label><div><input type="search" id="kc-query" data-clarity-mask="true" placeholder="Try missing reviews or appeals"><button type="button" data-clear>Clear</button></div></div></div></header>
  <div class="wrap kc-start"><h2>Where are you in the process?</h2><nav aria-label="Start with your situation"><a href="../google-review-removal-policy.html">Check what qualifies ↗</a><a href="review-report-evidence-checklist.html">Prepare a report ↗</a><a href="report-google-review-appeal.html">Challenge a decision ↗</a><a href="../google-review-case-tracker.html">Track an open case ↗</a></nav></div>
  <section class="wrap kc-directory" aria-labelledby="kc-browse"><span id="industry-guides"></span><span id="field-guides"></span><h2 id="kc-browse">Browse by question</h2><p class="kc-info" role="status" id="kc-status" aria-live="polite">Choose a subject to see its resources.</p>${rows}</section>
  <section class="wrap editorial-disclosure"><h2>Who is behind these answers?</h2><p>ReviewRemoval is an independent Canadian review removal service. Each guide links to its sources. Google publishes its own rules and handles reports and appeals. Our research explains where each number comes from, and our worked examples are labelled.</p><a href="../editorial-policy.html">Editorial standards and corrections</a></section></main>${footer}</body></html>\n`;
}
const words = text => new Set(text.toLowerCase().match(/[a-z0-9]+/g)?.filter(x=>x.length>3 && !['this','that','with','your','google','review','reviews','what','does','about','have','from','should','when','business','which'].includes(x)));
function related(entry,group) {
  const terms=words(entry.title+' '+entry.visual.join(' '));
  return group.records.filter(r=>r.href!==entry.slug+'.html').map(r=>({r,score:[...words(r.title)].filter(w=>terms.has(w)).length})).sort((a,b)=>b.score-a.score).slice(0,2).map(({r})=>r);
}
function article(entry,group,header,footer) {
  const meta=metadata(entry);
  const published=entry.published || '2026-11-28';
  const dates='<time datetime="'+published+'">'+readableDate(published)+'</time>'+(entry.updated?' ? Updated <time data-updated datetime="'+entry.updated+'">'+readableDate(entry.updated)+'</time>':'');
  const cover=entry.cover || 'kc-'+entry.slug+'.webp';
  const figure=`<figure class="kc-figure"><img src="assets/${esc(cover)}" width="1200" height="630" alt="${esc(entry.visual.join(' · '))}" decoding="async"></figure>`;
  const blocks=entry.sections.map(([heading,body])=>`<section><h2>${esc(heading)}</h2>${body.split(/\n\s*\n/).map(p=>'<p>'+esc(p)+'</p>').join('')}</section>`).join('\n');
  const links=related(entry,group);
  const nextSteps={
    policies:['../google-review-removal-checker.html','Check a review against the policy'],
    legal:['review-report-evidence-checklist.html','Prepare a redacted evidence file'],
    industry:['../google-review-removal-policy.html','Look up the relevant Google rule'],
    removal:['../google-review-case-tracker.html','Open the case tracker'],
    appeals:['google-review-appeal-brief-builder.html','Prepare a brief for your decision'],
    tools:['report-google-review-appeal.html','Read the reporting and appeal guide'],
    troubleshooting:['google-reviews-not-showing.html','Trace a missing review'],
    questions:['../google-review-removal-policy.html','Read the policy guide'],
    cases:['../google-review-removal-policy.html','Compare the underlying Maps rules'],
    news:['google-review-removal-denominator-audit.html','Explore the original data analysis']
  };
  const [href,title]=nextSteps[entry.group];
  if(!links.some(r=>r.href===href) && href!==entry.slug+'.html') links.push({href,title});
  return head(entry.title,meta,entry.group==='tools'?'<script src="knowledge-tools.js" defer></script>':'')+`<body class="blog-page"><div id="top"></div>${header}<main class="kc-article" id="main"><div class="kc-article-head"><div class="wrap"><nav class="article-breadcrumb" aria-label="Breadcrumb"><a href="../index.html">Home</a><span>/</span><a href="index.html">Knowledge Centre</a><span>/</span><a href="index.html#${group.key}">${esc(group.name)}</a></nav><div class="kc-lead"><div><p class="kc-eyebrow">${esc(entry.kind || group.name)}</p><h1>${esc(entry.title)}</h1><p class="kc-deck">${esc(entry.answer)}</p><p class="article-meta"><a href="../editorial-policy.html">ReviewRemoval editorial team</a> · ${dates}</p></div>${figure}</div></div></div><div class="wrap kc-reading"><article class="article-body">${toolMarkup(entry.slug)}${blocks}<section><h2>Sources</h2><ul>${entry.sources.map(([label,url])=>`<li><a href="${esc(url)}">${esc(label)}</a></li>`).join('')}</ul></section></article><aside class="kc-next"><h2>Continue reading</h2>${links.map(r=>`<a href="${esc(r.href)}">${esc(r.title)}</a>`).join('')}<a href="index.html#${group.key}">All ${esc(group.name.toLowerCase())}</a><hr><a href="../index.html#quote">Request a free assessment ↗</a></aside></div></main>${footer}</body></html>\n`;
}
function build({header,footer}) {
  const list=groupRecords();
  const total=groups.reduce((sum,g)=>sum+g.target,0);
  const urls=list.flatMap(g=>g.records.map(r=>r.href));
  if(new Set(urls).size!==urls.length||total!==175) throw Error('Duplicate resource or unexpected core count');
  const nav=header.replace('>Blog</a>','>Knowledge Centre</a>');
  const foot=footer.replace('>Blog</a>','>Knowledge Centre</a>');
  fs.writeFileSync(path.join(directory,'index.html'),hub(list,nav,foot));
  for(const entry of newEntries) {
    fs.writeFileSync(path.join(directory,entry.slug+'.html'),article(entry,list.find(g=>g.key===entry.group),nav.replace(' aria-current="page"',''),foot));
  }
  console.log('Built Knowledge Centre: '+total+' core resources; '+(urls.length-total)+' additional links.');
}
module.exports={build,metadata};
