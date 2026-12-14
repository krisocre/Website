// Audit the published static output, including pages which predate the Knowledge Centre.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {groups,supplements,newEntries} = require('./catalogue.cjs');
const relatedArticles = require('./related.cjs');
const root=path.resolve(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const hub=read('blog/index.html');
const graphs=html=>[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
const collection=graphs(hub).find(x=>x['@type']==='CollectionPage');
const origin=new URL(collection.url).origin;
const sitemap=read('sitemap.xml'),feed=read('feed.xml');
const items=collection.mainEntity.itemListElement;
const seen=new Set();
let core=0;
for(const group of [...groups,...supplements]){
  const expected=[...group.legacy,...newEntries.filter(e=>e.group===group.key).map(e=>e.slug+'.html')];
  if(group.target){assert.equal(expected.length,group.target,group.key);core+=expected.length;}
  const menu=hub.match(new RegExp('<details class="kc-group" id="'+group.key+'">([\\s\\S]*?)</details>'))[1];
  for(const href of expected){
    const url=new URL(href,collection.url);
    assert.ok(!seen.has(url.href),'duplicate '+href);seen.add(url.href);
    assert.ok(menu.includes('href="'+href+'"'),group.key+' '+href);
    assert.ok(items.some(i=>i.url===url.href),url.href);
    assert.ok(sitemap.includes('<loc>'+url.href+'</loc>'),url.href);
    assert.ok(fs.existsSync(path.join(root,url.pathname)),url.pathname);
  }
}
assert.equal(core,175);
assert.equal(items.length,seen.size);
const firstTitles=new Set();
for(const e of newEntries){
  assert.ok(!firstTitles.has(e.title),e.title);firstTitles.add(e.title);
  assert.ok(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.slug));
  assert.ok(e.sections.length>=2 && e.sources.length>=1,e.slug);
  for(const [label,url] of e.sources){assert.ok(label.length>3);assert.equal(new URL(url).protocol,'https:');}
  const html=read(e.file);
  const sidebar=html.match(/<aside class="kc-next">([\s\S]*?)<hr>/)[1];
  const readingLinks=[...sidebar.matchAll(/<a href="([^"]+)"/g)].map(match=>match[1]);
  assert.deepEqual(readingLinks, [...relatedArticles[e.slug], 'index.html#'+e.group], e.slug+' reading choices');
  const body=html.match(/<article class="article-body">([\s\S]*?)<\/article>/)[1];
  assert.ok(!/\]\([^)]*(?:\.html|\/#)/.test(body),e.slug+' unrendered article link');
  const canonical=origin+'/'+e.file;
  assert.ok(feed.includes('<link>'+canonical+'</link>'),e.slug);
  assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/)[1],canonical);
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  const schema=graphs(html);
  const article=schema.find(x=>x['@type']==='BlogPosting');
  assert.ok(article && article.datePublished===(e.published||'2026-11-28') && article.citation.length>=1,e.slug);
  assert.ok(schema.some(x=>x['@type']==='BreadcrumbList'),e.slug);
  if(e.group==='tools') assert.ok(schema.some(x=>x['@type']==='WebApplication'),e.slug);
  const image='assets/kc-'+e.slug+'.webp';
  assert.equal(html.match(/<main\b[\s\S]*?<img src="([^"]+)"/)[1],image);
  const bytes=fs.readFileSync(path.join(root,'blog',image));
  assert.equal(bytes.toString('ascii',8,12),'WEBP',e.slug);
  assert.ok(html.includes('property="og:image" content="'+origin+'/blog/'+image+'"'));
}
console.log('PASS '+core+' distinct core URLs, '+(seen.size-core)+' supplemental resources and '+newEntries.length+' new pages with citations, illustrations, published schema, canonicals, sitemap and feed entries.');
