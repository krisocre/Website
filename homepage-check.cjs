// Local HTTP/browser regression checks. All submission traffic is mocked.
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const assert=require('node:assert/strict'),puppeteer=require('puppeteer');
const {turnstileApiFixture,isTurnstileApi,completeSecurityCheck}=require('./turnstile-test-fixture.cjs');
const root=__dirname,output=path.join(root,'.seo-private','homepage-cro');
fs.mkdirSync(output,{recursive:true});
// Rebuild against an in-memory filesystem: preserve the design without rewriting pages.
const vm=require('node:vm'),createRequire=require('node:module').createRequire;
const virtualFiles=new Map(),source=path.join(root,'apply-google-focus.cjs'),localRequire=createRequire(source);
const virtualFs={...fs,readFileSync:(file,...args)=>virtualFiles.has(path.resolve(file))?virtualFiles.get(path.resolve(file)):fs.readFileSync(file,...args),writeFileSync:(file,value)=>virtualFiles.set(path.resolve(file),value)};
const originalHome=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(let run=0;run<2;run++)vm.runInNewContext(fs.readFileSync(source,'utf8'),{require:name=>name==='node:fs'?virtualFs:localRequire(name),__dirname:root,console:{log(){}}},{filename:source});
assert.equal(virtualFiles.get(path.join(root,'index.html'))||originalHome,originalHome,'Google-focus rebuilds must preserve the homepage exactly');
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.jpg':'image/jpeg','.webp':'image/webp','.png':'image/png','.avif':'image/avif'};
const server=http.createServer((req,res)=>{
 if(req.method!=='GET'){res.writeHead(405).end();return;}
 const url=new URL(req.url,'http://localhost'),file=path.resolve(root,'.'+(url.pathname==='/'?'/index.html':decodeURIComponent(url.pathname)));
 if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 fs.readFile(file,(err,bytes)=>{if(err){res.writeHead(404).end();return;}res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});res.end(bytes);});
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+server.address().port+'/';let browser;const results=[];
 try{
  browser=await puppeteer.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
  const errors=[],posts=[];
  async function checkMobileMenu(page){
   await page.focus('.menu-toggle');await page.keyboard.press('Enter');
   assert.equal(await page.$eval('.primary-nav a',link=>link===document.activeElement),true,'Keyboard opening focuses the first menu link');
   await page.keyboard.press('ArrowDown');
   assert.equal(await page.$eval('.primary-nav a:nth-of-type(2)',link=>link===document.activeElement),true);
   await page.keyboard.press('Escape');
   assert.equal(await page.$eval('.menu-toggle',button=>button===document.activeElement&&button.getAttribute('aria-expanded')==='false'),true);
   await page.keyboard.press('Enter');
   await page.focus('.primary-nav [href="#quote"]');
   await page.keyboard.press('Enter');
   await page.waitForFunction(()=>location.hash==='#quote'&&document.activeElement.id==='quote-title');
  }
  async function newPage(width=390, blockController=false){
   const page=await browser.newPage();await page.setViewport({width,height:width<=680?844:900});
   await page.setRequestInterception(true);
   page.on('request', request => {
    const url = request.url();
    if (request.method() !== 'GET') {
     posts.push(url);
     return request.abort();
    }
    if (blockController && new URL(url).pathname === '/script.js') return request.abort();
    if (isTurnstileApi(url)) {
     return request.respond({status:200,contentType:'text/javascript',body:turnstileApiFixture});
    }
    return url.startsWith(base) || url.startsWith('data:') ? request.continue() : request.abort();
   });
   page.on('pageerror',e=>errors.push(e.message));return page;
  }
  const page=await newPage();
  for(const [width,height] of [[1920,900],[1440,900],[1280,720],[1024,768],[768,900],[390,844],[375,667],[320,568]]){
   await page.setViewport({width,height});await page.goto(base,{waitUntil:'load'});
   await page.evaluate(()=>document.fonts.ready);
   const layout=await page.evaluate(()=>{
    const cta=document.querySelector('.hero-actions .button').getBoundingClientRect(),form=document.querySelector('form').getBoundingClientRect(),summary=document.querySelector('.quote-summary').getBoundingClientRect();
    return {width:innerWidth,height:document.documentElement.scrollHeight,overflow:document.documentElement.scrollWidth>innerWidth+1,ctaTop:cta.top,ctaBottom:cta.bottom,viewportHeight:innerHeight,formTop:form.top,summaryTop:summary.top,brokenImages:[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src),animated:document.getAnimations().filter(a=>a.playState==='running'&&!a.effect.target.matches('.platform-track')).length};
   });
   assert.equal(layout.overflow,false,'Overflow at '+width);assert.ok(layout.ctaTop>=0&&layout.ctaBottom<layout.viewportHeight,'Primary CTA must be visible at '+width);assert.deepEqual(layout.brokenImages,[]);assert.equal(layout.animated,0,'No unrelated homepage animations');
   assert.ok(await page.$eval('.hero-secondary',e=>e.getBoundingClientRect().height>=44),'Pricing link has a 44px tap target');
   const testimonial=await page.$eval('.hero-testimonial',e=>({name:e.querySelector('figcaption strong').textContent.trim(),quote:e.querySelector('blockquote').textContent.trim()}));
   assert.equal(testimonial.name,'Luke Hapher');assert.equal(testimonial.quote,'“A great team to have on your side.”');
   assert.equal(await page.$$eval('.hero-testimonial figure',e=>e.length),1,'Only Luke appears in the testimonial card');
   assert.equal(await page.$eval('.testimonial-quote em',e=>e.textContent),'have on your side.');
   assert.equal(await page.$('.hero-testimonial [tabindex], .hero-testimonial button'),null,'A static testimonial has no carousel controls');
   assert.equal(await page.$eval('.testimonial-overall',e=>e.getAttribute('aria-label')),'Overall customer rating: 4.9 out of 5 from 2,000 ratings');
   assert.equal(await page.$eval('.testimonial-rating-count',e=>e.textContent.trim()),'2,000 customer ratings');
   const portrait=await page.$eval('.testimonial-avatar',e=>({circle:getComputedStyle(e).borderRadius,width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height}));
   assert.equal(portrait.circle,'50%');assert.equal(portrait.width,portrait.height,'Portrait frame stays circular at every viewport');
   assert.equal(await page.evaluate(()=>performance.getEntriesByType('resource').filter(r=>/shop-owner.*\.(?:webp|jpg)/.test(r.name)).length),0,'Retired hero photograph is not downloaded');
   const banner=await page.$eval('.platform-banner',e=>{
    const rect=e.getBoundingClientRect();
    return {height:rect.height,links:e.querySelectorAll('.platform-list:not([aria-hidden]) a').length,rows:new Set([...e.querySelectorAll('.platform-list li')].map(n=>Math.round(n.getBoundingClientRect().top))).size,lists:e.querySelectorAll('.platform-list:not([aria-hidden])').length,visible:scrollY===0&&rect.top>=0&&rect.bottom<=innerHeight&&e.contains(document.elementFromPoint(rect.width/2,rect.top+rect.height/2))};
   });
   assert.equal(await page.$$eval('.platform-banner',e=>e.length),1);assert.equal(banner.lists,1);assert.equal(banner.links,7);assert.equal(banner.rows,1,'Banner remains one row');assert.ok(banner.height<=72,'No stacked banner');
   assert.ok(banner.visible,`Press banner is visible without scrolling at ${width} × ${height}`);
   await page.$eval('.testimonial-avatar img',img=>img.scrollIntoView({block:'center',behavior:'instant'}));
   await page.waitForFunction(()=>{const img=document.querySelector('.testimonial-avatar img');return img.complete&&img.naturalWidth===480&&img.naturalHeight===600;});
   await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
   if(width<=680)assert.ok(layout.formTop<layout.summaryTop,'Mobile form precedes summary');
   assert.equal(await page.$eval('.hero-actions .button',e=>e.getAttribute('href')),'#quote');
   assert.equal(await page.$$eval('.assessment-steps>li',e=>e.length),3);
   assert.equal(await page.$('#assessment-form details'),null,'The comment does not require opening optional details');
   assert.deepEqual(await page.$eval('#assessment-comment',e=>({required:e.required,name:e.name,visible:e.getClientRects().length>0,afterLink:!!(document.querySelector('[name="business_url"]').compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING),beforeQuantity:!!(e.compareDocumentPosition(document.querySelector('#formQuantity'))&Node.DOCUMENT_POSITION_FOLLOWING)})),{required:false,name:'reason',visible:true,afterLink:true,beforeQuantity:true},'Optional comment is visible immediately after the profile link');
   if([1440,390].includes(width)){
    await page.screenshot({path:path.join(output,'home-'+width+'.png'),fullPage:true});
    await page.screenshot({path:path.join(output,'hero-'+width+'.png')});
   }
   if(width<=680){
    await page.click('.menu-toggle');assert.equal(await page.$eval('.primary-nav',e=>e.classList.contains('is-open')),true);
    await page.click('.primary-nav .nav-contact');await page.waitForFunction(()=>location.hash==='#quote');
    assert.equal(await page.$eval('.menu-toggle',e=>e.getAttribute('aria-expanded')),'false');
   }else await page.click('.hero-actions .button');
   // Use instant positioning for a deterministic screenshot after the actual link click.
   await page.evaluate(()=>{document.documentElement.style.scrollBehavior='auto';document.querySelector('#quote').scrollIntoView();});
   if(width===390)await page.screenshot({path:path.join(output,'assessment-390.png')});
   results.push(layout);
  }
  await page.setViewport({width:390,height:844});
  await page.goto(base,{waitUntil:'load'});
  const rejectMeasurement=await page.$('#measurement-preferences:not([hidden]) [data-choice="reject"]');
  if(rejectMeasurement) await rejectMeasurement.click();
  await checkMobileMenu(page);
  const backToTop=await page.$('.site-footer a[href="#top"]');
  await backToTop.evaluate(link=>link.scrollIntoView({block:'center',behavior:'instant'}));
  await backToTop.click();
  await page.waitForFunction(()=>location.hash==='#top'&&scrollY===0);
  // The banner has no visible control; hover/focus and reduced motion keep links usable.
  await page.setViewport({width:768,height:900});
  await page.goto(base,{waitUntil:'load'});
  const tickerDelta=()=>page.$eval('.platform-track',async e=>{const before=e.getBoundingClientRect().left;await new Promise(r=>setTimeout(r,160));return e.getBoundingClientRect().left-before;});
  assert.ok(await tickerDelta() < -1,'Platform banner actually moves');
  assert.equal(await page.$('.platform-toggle'),null,'Pause button is removed');
  await page.$eval('.platform-banner',e=>e.scrollIntoView({block:'center',behavior:'instant'}));
  await page.hover('.platform-banner');assert.ok(Math.abs(await tickerDelta())<.1,'Hover pauses movement');
  const duplicateLink = await page.$('.platform-list[aria-hidden] a');
  assert.equal(await duplicateLink.evaluate(link=>link.tabIndex),-1,'Repeated press links are outside the tab order');
  await page.$eval('.platform-track',track=>{const animation=track.getAnimations()[0];animation.currentTime=animation.effect.getTiming().duration-800;});
  await duplicateLink.evaluate(link=>link.addEventListener('click',event=>{event.preventDefault();link.dataset.clicked='true';},{once:true}));
  await duplicateLink.click();
  assert.equal(await duplicateLink.evaluate(link=>link.dataset.clicked),'true','The article link opens from the visible loop copy');
  await page.mouse.move(0,0);assert.ok(await tickerDelta() < -1,'Leaving the banner resumes movement');
  await page.$eval('.platform-track',e=>{e.getAnimations()[0].currentTime=20000;});
  await page.focus('.platform-list a');
  assert.ok(await page.$eval('.platform-list a',e=>{const link=e.getBoundingClientRect(),viewport=e.closest('.platform-window').getBoundingClientRect();return link.left>=viewport.left&&link.right<=viewport.right;}),'Keyboard focus reveals the platform link even halfway through the loop');
  await page.$eval('.platform-list a',e=>e.blur());
  await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
  assert.equal(await page.$eval('.platform-track',e=>getComputedStyle(e).animationName),'none');
  assert.equal(await page.$eval('.platform-list[aria-hidden]',e=>getComputedStyle(e).display),'none');
  await page.emulateMediaFeatures([]);
  await page.goto(base,{waitUntil:'load'});
  const rejectCookies=await page.$('#measurement-preferences:not([hidden]) [data-choice="reject"]');
  if(rejectCookies)await rejectCookies.click();
  assert.equal(await page.$eval('.calculator [data-qty-step="-1"]',e=>e.disabled),true);
  assert.equal(await page.$eval('#pricing .eyebrow',e=>e.textContent.trim()),'Christmas special');
  assert.equal(await page.$eval('body',body=>(body.innerText.match(/Christmas special/gi)??[]).length),1);
  assert.deepEqual(await page.$$eval('.calculator [data-quote]',quotes=>quotes.map(quote=>quote.textContent)),['$25','$150','$175']);
  await page.click('.calculator [data-review-count="5"]');
  assert.equal(await page.$eval('.calculator [aria-pressed="true"]',e=>e.dataset.reviewCount),'5');
  assert.equal(await page.$eval('#formQuantity',e=>e.value),'5');
  await page.click('.calculator [data-qty-step="1"]');
  assert.equal(await page.$eval('#priceQuantity',e=>e.value),'6');
  await page.focus('#priceQuantity');
  await page.keyboard.down('Control');await page.keyboard.press('a');await page.keyboard.up('Control');await page.keyboard.press('Backspace');
  assert.equal(await page.$eval('#priceQuantity',e=>e.value),'','Deleting the previous count leaves room for typing');
  assert.equal(await page.$eval('#formQuantity',e=>e.value),'6','A partial edit does not change the form');
  await page.keyboard.type('12');
  assert.equal(await page.$eval('#formQuantity',e=>e.value),'12');
  assert.equal(await page.$eval('.calculator [data-quote="total"]',e=>e.textContent),'$2,100');
  await page.focus('.calculator [data-review-count="3"]');await page.keyboard.press('Enter');
  assert.equal(await page.$eval('#formQuantity',e=>e.value),'3');
  assert.deepEqual(await page.$$eval('[data-quote="start"]',e=>e.map(n=>n.textContent)),['$75','$75']);
  assert.deepEqual(await page.$$eval('[data-quote="success"]',e=>e.map(n=>n.textContent)),['$450','$450']);
  assert.deepEqual(await page.$$eval('[data-quote="total"]',e=>e.map(n=>n.textContent)),['$525','$525']);
  await page.$eval('#formQuantity',e=>{e.value='0';e.dispatchEvent(new Event('change',{bubbles:true}));});
  assert.equal(await page.$eval('#priceQuantity',e=>e.value),'1');
  await page.$eval('#formQuantity',e=>{e.value='51';e.dispatchEvent(new Event('change',{bubbles:true}));});
  assert.equal(await page.$eval('#priceQuantity',e=>e.value),'50');
  assert.equal(await page.$eval('.calculator [data-qty-step="1"]',e=>e.disabled),true);
  assert.equal(await page.$eval('form',f=>f.checkValidity()),false,'Empty request must be invalid');
  await completeSecurityCheck(page);
  const body=await page.evaluate(()=>{
   const f=document.querySelector('form');f.querySelector('[name="full_name"]').value='Test Person';f.querySelector('[name="business_name"]').value='Test Canadian Business';f.querySelector('[name="email_address"]').value='test@example.com';f.querySelector('[name="business_url"]').value='https://example.com/review';
   document.querySelector('#formQuantity').value='3';document.querySelector('#formQuantity').dispatchEvent(new Event('change',{bubbles:true}));
   f.querySelector('[name="reason"]').value='Documented test concern https://example.com/specific-review';
   window.__attempts=[];window.__mockMode='error';
   window.fetch=async(url,options)=>{window.__attempts.push({url,body:options.body.toString()});if(window.__mockMode==='error')throw Error('mock transport failure');return {ok:true,json:async()=>({result:'success',notification_sent:window.__mockMode!=='notification-failure'})};};
   f.requestSubmit();return {method:f.method,action:f.action};
  });
  assert.equal(body.method,'post');assert.match(body.action,/script\.google\.com\/macros\/s\/.+\/exec$/);
  await page.waitForSelector('#form-message.is-error');
  assert.equal(await page.$eval('.submit-button',e=>e.disabled),false);
  assert.equal(await page.$eval('[name="full_name"]',e=>e.value),'Test Person','Retry retains details');
  await completeSecurityCheck(page);
  await page.evaluate(()=>{window.__mockMode='success';document.querySelector('form').requestSubmit();});
  await page.waitForSelector('#submission-success:not([hidden])');
  const attempts=await page.evaluate(()=>window.__attempts);assert.equal(attempts.length,2);
  const sent=new URLSearchParams(attempts[1].body);assert.equal(sent.get('review_count'),'3');assert.equal(sent.get('contact_detail'),'test@example.com');
  assert.equal(sent.get('review_links'),null);assert.match(sent.get('reason'),/Documented test concern https:\/\/example\.com\/specific-review/);assert.match(sent.get('reason'),/\[Submission acknowledgement\]/);assert.equal(sent.get('terms_version'),'2026-12-05');
  assert.match(sent.get('selected_plan'),/\$75 upfront/);assert.match(sent.get('selected_plan'),/\$150 per successful removal/);
  assert.match(sent.get('selected_plan'),/\$525 if all removed/);
  await page.goto(base,{waitUntil:'load'});
  await completeSecurityCheck(page);
  await page.evaluate(()=>{
   const f=document.querySelector('form');for(const [name,value] of Object.entries({full_name:'Test',business_name:'Test',email_address:'test@example.com',business_url:'https://example.com'}))f.elements[name].value=value;
   window.fetch=async()=>({ok:true,json:async()=>({result:'success',notification_sent:false})});f.requestSubmit();
  });
  await page.waitForSelector('#submission-success:not([hidden])');assert.match(await page.$eval('#success-copy',e=>e.textContent),/saved, but the notification email was not sent/);
  await page.goto(base+'suppression-avis-google.html',{waitUntil:'load'});
  const frenchHome = await page.$eval('html', element => ({
    language: element.lang,
    overflow: element.scrollWidth > window.innerWidth + 1,
    englishLink: document.querySelector('.site-language').getAttribute('href')
  }));
  assert.deepEqual(frenchHome, {language:'fr-CA', overflow:false, englishLink:'/'});
  assert.deepEqual(await page.$$eval('.calculator [data-quote]',quotes=>quotes.map(quote=>quote.textContent.replace(/\s+/g,' '))),['25 $','150 $','175 $']);
  await checkMobileMenu(page);
  await completeSecurityCheck(page);
  await page.evaluate(() => {
    const form = document.querySelector('#assessment-form');
    for (const [name, value] of Object.entries({full_name:'Test',business_name:'Test Montréal',email_address:'test@example.com'})) {
      form.elements[name].value = value;
    }
    window.fetch = async (_, options) => {
      window.__frenchSubmission = options.body.toString();
      return {ok:true,json:async()=>({result:'success',notification_sent:true})};
    };
    form.requestSubmit();
  });
  await page.waitForSelector('#submission-success:not([hidden])');
  const frenchPayload = new URLSearchParams(await page.evaluate(() => window.__frenchSubmission));
  assert.equal(frenchPayload.get('terms_language'),'fr-CA');
  assert.equal(frenchPayload.get('review_count'),'1');
  const slowPage=await newPage(390,true);
  await slowPage.goto(base,{waitUntil:'load'});
  assert.equal(await slowPage.$eval('.submit-button',button=>button.disabled),true);
  await slowPage.$eval('#formQuantity',field=>{field.value='12';});
  await slowPage.addScriptTag({path:path.join(root,'script.js')});
  assert.equal(await slowPage.$eval('.submit-button',button=>button.disabled),false);
  assert.equal(await slowPage.$eval('#formQuantity',field=>field.value),'12');
  assert.equal(await slowPage.$eval('#priceQuantity',field=>field.value),'12');
  assert.equal(await slowPage.$eval('.calculator [data-quote="total"]',node=>node.textContent),'$2,100');
  await slowPage.close();
  await page.setJavaScriptEnabled(false);await page.goto(base,{waitUntil:'load'});
  assert.equal(await page.$$eval('.hero-testimonial figure',e=>e.length),1,'The testimonial remains in static HTML');
  assert.equal(await page.$eval('.testimonial-person strong',e=>e.textContent),'Luke Hapher');
  assert.equal(await page.$$eval('.platform-list',e=>e.length),1,'One list without JavaScript');
  assert.equal(await page.$$eval('.platform-list a',e=>e.length),7,'All press links remain accessible without JavaScript');
  assert.equal(await page.$eval('.submit-button',button=>button.disabled),true);
  assert.equal(await page.$eval('form',f=>f.method),'post');assert.equal(await page.$eval('form',f=>f.noValidate),false);assert.match(await page.$eval('noscript',n=>n.textContent),/enable JavaScript to send your request/);
  assert.equal(await page.$$eval('title',n=>n.length),1);assert.equal(await page.$$eval('link[rel="canonical"]',n=>n.length),1);
  assert.deepEqual(errors,[]);assert.deepEqual(posts,[],'Never send a real POST');
  fs.writeFileSync(path.join(output,'layout-results.json'),JSON.stringify(results,null,2));
  console.log('PASS: eight homepage sizes with the press banner visible without scrolling; one static testimonial; English and French quote forms with mocked Turnstile; legal payload and no-JS notice; zero real submissions.');
 }finally{if(browser)await browser.close();server.closeAllConnections();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1;});
