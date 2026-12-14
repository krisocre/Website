/* Run after building the platform and blog pages.
   Production: node set-live-domain.cjs https://reviewremoval.ca */
const fs = require('node:fs');
const path = require('node:path');
const {applyPositioning}=require('./apply-service-positioning.cjs');
const { reviewCover } = require('./blog/review-guide-visuals-post.cjs');

const input = process.argv[2];
if (!input) { console.error('Usage: node set-live-domain.cjs https://your-domain.example'); process.exit(1); }
let parsed;
try { parsed = new URL(input); } catch { console.error('Enter a complete HTTPS origin.'); process.exit(1); }
if (parsed.protocol !== 'https:' || parsed.pathname !== '/' || parsed.search || parsed.hash || parsed.username || parsed.password) {
  console.error('Use an HTTPS origin only, with no path, query, credentials or fragment.');
  process.exit(1);
}
const origin = parsed.origin;
const root = __dirname;
const frenchHome = 'suppression-avis-google.html';
const dataCatalogue = 'blog/data/index.html';
const publicPath = file => file === 'index.html' || file === dataCatalogue ? file.slice(0, -'index.html'.length) : file;
const isBlogPost = file => file.startsWith('blog/') && !file.endsWith('/index.html');
const homeAlternates = { 'en-CA': `${origin}/`, 'fr-CA': `${origin}/${frenchHome}`, 'x-default': `${origin}/` };
require('./build-editorial-page.cjs')();
require('./build-legal-pages.cjs')(origin);
const industryArticles = new Map(require('./blog/industry-review-removal-post.cjs')
  .map(article => [`blog/${article.slug}.html`, article]));
const pages = [
  'index.html', frenchHome, 'review-removal-canada.html', 'about.html', 'terms-of-service.html', 'privacy-policy.html', 'editorial-policy.html',
  'blog/index.html', dataCatalogue, 'blog/google-review-moderation-2019-2025.html',
  'blog/canadian-tourism-google-reviews-2023.html', 'blog/review-removal-questions-answered.html', 'blog/review-report-evidence-checklist.html', 'blog/google-review-removal-rating-impact-study.html',
  ...require('./google-guides.cjs').map(guide => guide.file),
  'google-review-case-tracker.html',
  'blog/google-review-removal-denominator-audit.html', 'blog/google-review-risk-score-denominator-study.html',
  'blog/google-review-removal-appeals-data.html', 'blog/google-review-removal-time-data.html',
  'blog/google-review-removal-local-ranking-study.html',
  'blog/google-reviews-without-text-data-study.html',
  'blog/google-review-removal-physiotherapy-clinics.html',
  ...require('./blog/case-guides-post.cjs').articles.map(article => `blog/${article.slug}.html`),
  ...require('./knowledge-src/catalogue.cjs').newEntries.map(entry=>entry.file),
  ...industryArticles.keys()
];
const escapeAttr = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const marker = /\n[ \t]*<!-- production URL metadata start -->[\s\S]*?<!-- production URL metadata end -->/g;
const googleTagMarker = /\n  <!-- Google tag \(gtag\.js\) -->[\s\S]*?<!-- \/Google tag \(gtag\.js\) -->/;
const {applyToHtml: applyMeasurement} = require('./install-measurement.cjs');
const assessmentShortcut = '<a class="assessment-shortcut" href="/#quote"><span>Free Assessment</span><span aria-hidden="true">→</span></a>';
const shareImages = {
  'blog/google-review-removal-physiotherapy-clinics.html': 'blog/assets/physio-google-rating-comparison.webp'
};
const shareImageAlts = {
  'blog/google-review-removal-physiotherapy-clinics.html': 'Fictional physiotherapy clinics with 3.6 and 5.0 stars from 30 ratings each'
};
const decodeEntities = value => value.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>');
const organization = {
  '@type': 'Organization', '@id': `${origin}/#organization`, name: 'ReviewRemoval', url: origin,
  logo: `${origin}/assets/reviewremoval-logo.svg`,
  description: 'Google review removal assistance for businesses across Canada.'
};

function addLanguageLink(html, relative) {
  const isFrench = relative === frenchHome;
  const switchLink = isFrench
    ? '<a class="site-language" href="/" lang="en-CA" hreflang="en-CA" aria-label="View site in English"><span class="site-language-full">English</span><span class="site-language-short" aria-hidden="true">EN</span></a>'
    : `<a class="site-language" href="/${frenchHome}" lang="fr-CA" hreflang="fr-CA" aria-label="Voir le site en français"><span class="site-language-full">Français</span><span class="site-language-short" aria-hidden="true">FR</span></a>`;
  return html.replace(/<a class="site-language"[^>]*>[\s\S]*?<\/a>/, '')
    .replace('<button class="menu-toggle"', `${switchLink}<button class="menu-toggle"`)
    .replace(/(href="(?:\.\.\/|\/)?styles\.css)(?:\?v=[^"]+)?"/, '$1?v=20261122-fr-ca"');
}

for (const relative of pages) {
  const file = path.join(root, relative);
  if (!fs.existsSync(file)) { console.error(`Missing ${relative}. Run the build scripts first.`); process.exit(1); }
  let html = fs.readFileSync(file, 'utf8').replace(/\r+\n/g, '\n').replace(/\r/g, '\n').replace(marker, '').replace(googleTagMarker, '').replace(/\n(?:[ \t]*\n)*(?=<\/head>)/, '\n');
  // Link to the canonical homepage; blog/index.html remains the blog's own URL.
  html = relative.startsWith('blog/')
    ? html.replace(/href="\.\.\/index\.html([?#][^"]*)?"/g,(_,suffix)=>`href="/${suffix||''}"`)
    : html.replace(/href="(?:\.\/)?index\.html([?#][^"]*)?"/g,(_,suffix)=>`href="/${suffix||''}"`);
  const hasEditorialDisclosure = /\bclass="[^"]*\beditorial-disclosure\b/.test(html);
  if (isBlogPost(relative) && !hasEditorialDisclosure) {
    html=html.replace('<article class="article-body">','<article class="article-body"><p class="editorial-disclosure">Published by ReviewRemoval. <a href="../editorial-policy.html#authorship" rel="author">Authorship, sources and correction standards</a>.</p>');
  }
  if (['about.html','blog/index.html'].includes(relative) && !hasEditorialDisclosure) {
    html=html.replace('</main>',`<section class="wrap editorial-disclosure"><h2>How our research is checked</h2><p>Read our <a href="${relative.startsWith('blog/')?'../':''}editorial-policy.html">editorial standards, source policy and correction process</a>. Platform-wide figures and mathematical examples do not measure our service outcomes.</p></section></main>`);
  }
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]*)">/)?.[1];
  if (!title || !description || !html.includes('</head>')) { console.error(`Missing metadata in ${relative}`); process.exit(1); }
  const heading = decodeEntities((html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || title)
    .replace(/<br\b[^>]*>/gi, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());
  const canonical = `${origin}/${publicPath(relative)}`;
  const isFrench = relative === frenchHome;
  const alternateTags = relative === 'index.html' || isFrench
    ? Object.entries(homeAlternates).map(([language, url]) => `\n  <link rel="alternate" hreflang="${language}" href="${escapeAttr(url)}">`).join('')
    : '';
  const isGuide = require('./google-guides.cjs').some(guide => guide.file === relative);
  const isArticle = isBlogPost(relative) || isGuide;
  const industryArticle = industryArticles.get(relative);
  const guideCover = relative.startsWith('blog/') ? reviewCover(path.basename(relative, '.html')) : undefined;
  const newCover = industryArticle?.cover || guideCover?.file;
  const shareImagePath = newCover ? `blog/assets/${newCover}` : shareImages[relative] || 'assets/reviewremoval-social.png';
  const shareImage = `${origin}/${shareImagePath}`;
  let schemaTag = '';
  if (relative === 'blog/index.html' && html.includes('class="knowledge-centre"')) {
    const items = [...html.matchAll(/<li data-summary="[^"]*"><a href="([^"]+)">([^<]+)<\/a>/g)].map(([,href,name],i)=>({
      '@type':'ListItem', position:i+1, name:decodeEntities(name), url:new URL(href,canonical).href
    }));
    const collection = {'@context':'https://schema.org','@type':'CollectionPage',name:heading,url:canonical,
      dateModified:'2026-11-28',inLanguage:'en-CA',publisher:{'@id':origin+'/#organization'},
      mainEntity:{'@type':'ItemList',numberOfItems:items.length,itemListElement:items}};
    schemaTag = '\n  <script type="application/ld+json">'+JSON.stringify(collection).replaceAll('<','\\u003c')+'</script>';
  }
  if (relative === dataCatalogue) {
    const collection = {'@context':'https://schema.org','@type':'CollectionPage',name:heading,url:canonical,
      description:decodeEntities(description),inLanguage:'en-CA',publisher:{'@id':origin+'/#organization'}};
    const breadcrumbs = {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
      {'@type':'ListItem',position:1,name:'Home',item:origin+'/'},
      {'@type':'ListItem',position:2,name:'Knowledge Centre',item:origin+'/blog/index.html'},
      {'@type':'ListItem',position:3,name:heading,item:canonical}
    ]};
    schemaTag = [collection,breadcrumbs].map(item=>'\n  <script type="application/ld+json">'+JSON.stringify(item).replaceAll('<','\\u003c')+'</script>').join('');
  }
  if (isFrench) {
    schemaTag = `\n  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [
      { '@type': 'WebPage', '@id': `${canonical}#webpage`, url: canonical, name: decodeEntities(title), description: decodeEntities(description), inLanguage: 'fr-CA', dateModified: '2026-11-24', isPartOf: { '@id': `${origin}/#website` }, mainEntity: { '@id': `${canonical}#service` } },
      { '@type': 'Service', '@id': `${canonical}#service`, url: canonical, name: 'Service de suppression d’avis Google au Canada', serviceType: 'Aide au signalement et au retrait d’avis Google', description: decodeEntities(description), areaServed: { '@type': 'Country', name: 'Canada' }, provider: { '@type': 'Organization', '@id': `${origin}/#organization`, name: 'ReviewRemoval', url: `${origin}/` }, offers: { '@type': 'Offer', price: '25', priceCurrency: 'CAD', url: `${canonical}#pricing`, description: '25 $ CA au départ par avis. 150 $ CA de plus par avis retiré.' } }
    ] }).replaceAll('<', '\\u003c')}</script>`;
  }
  if (relative === 'google-review-case-tracker.html') {
    const schema = { '@context': 'https://schema.org', '@graph': [
      { '@type':'WebPage', '@id':canonical+'#webpage', url:canonical, name:decodeEntities(title), description:decodeEntities(description), dateModified:'2026-11-22', inLanguage:'en-CA', mainEntity:{'@id':canonical+'#tool'} },
      { '@type':'WebApplication', '@id':canonical+'#tool', name:'Google Review Case Tracker', url:canonical, applicationCategory:'BusinessApplication', operatingSystem:'Web browser', isAccessibleForFree:true, offers:{'@type':'Offer',price:'0',priceCurrency:'CAD'}, publisher:{'@id':origin+'/#organization'} }
    ] };
    schemaTag = `\n  <script type="application/ld+json">${JSON.stringify(schema)}</script>`;
  }
  if (relative === 'index.html' || relative === 'review-removal-canada.html' || (relative.startsWith('remove-') && !isGuide)) {
    const isCanada = relative === 'review-removal-canada.html';
    const platform = relative === 'index.html' ? 'Google' : isCanada ? 'Canadian business' : decodeEntities(html.match(/<body data-platform="([^"]+)"/)?.[1] || '');
    if (!platform) { console.error(`Missing platform name in ${relative}`); process.exit(1); }
    const service = {
      '@type': 'Service', '@id': `${canonical}#service`, url: canonical,
      name: isCanada ? 'Google review removal service across Canada' : `${platform} review removal service`,
      serviceType: isCanada ? 'Google review removal assistance' : `${platform} review removal assistance`,
      description: decodeEntities(description),
      areaServed: { '@type': 'Country', name: 'Canada' },
      provider: { '@id': `${origin}/#organization`, '@type': 'Organization', name: 'ReviewRemoval', url: origin }
    };
    if (!isCanada) service.offers = { '@type':'Offer',price:'25',priceCurrency:'CAD',eligibleRegion:'CA',url:`${canonical}#pricing`,description:'CAD $25 upfront per review, plus CAD $150 for each successfully removed review. Taxes and written terms confirmed before paid work.' };
    if (relative === 'index.html') {
      service.name = 'Google review removal service in Canada';
      service.offers = { '@type': 'Offer', price: '25', priceCurrency: 'CAD', eligibleRegion: 'CA',
        description: 'CAD $25 upfront per review, plus CAD $150 for each review successfully removed. Applicable taxes and written terms confirmed before payment.', url: `${origin}/#pricing` };
    }
    const schema = relative === 'index.html'
      ? { '@context': 'https://schema.org', '@graph': [
          organization,
          { '@type': 'WebSite', '@id': `${origin}/#website`, url: `${origin}/`, name: 'ReviewRemoval', alternateName: 'ReviewRemoval.ca', publisher: { '@id': `${origin}/#organization` }, inLanguage: ['en-CA', 'fr-CA'] },
          service,
          { '@type': 'WebPage', '@id': `${origin}/#webpage`, url: `${origin}/`, name: decodeEntities(title),
            description: decodeEntities(description), inLanguage: 'en-CA', dateModified: '2026-11-24',
            isPartOf: { '@id': `${origin}/#website` }, mainEntity: { '@id': `${origin}/#service` } }
        ] }
      : isCanada ? { '@context': 'https://schema.org', '@graph': [service, {
          '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Review removal across Canada', item: canonical }
          ]
        }] }
      : { '@context': 'https://schema.org', '@graph': [service, {
          '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Google review removal', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: platform, item: canonical }
          ]
        }] };
    if(isCanada)schema['@graph'].push({'@type':'WebPage','@id':canonical+'#webpage',url:canonical,name:decodeEntities(title),dateModified:'2026-11-24',inLanguage:'en-CA',mainEntity:{'@id':canonical+'#service'}});
    schemaTag = `\n  <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`;
  }
  let articleTimeTags = "";
  if (isArticle) {
    const published = html.match(/<time datetime="([0-9-]+)"/)?.[1];
    if (!published) { console.error(`Missing article publication date in ${relative}`); process.exit(1); }
    const citations = [...new Set([...html.matchAll(/<a href="(https:\/\/[^\"]+)"/g)].map(match => decodeEntities(match[1])))];
    const schema = {
      '@context': 'https://schema.org', '@type': relative.startsWith('blog/') ? 'BlogPosting' : 'Article', '@id': `${canonical}#article`,
      mainEntityOfPage: canonical, headline: heading,
      description: decodeEntities(description), datePublished: published,
      dateModified: html.match(/<time data-updated datetime="([0-9-]+)"/)?.[1] || published,
      author: { '@type': 'Organization', name: 'ReviewRemoval', url: `${origin}/about.html` },
      publisher: { '@type': 'Organization', name: 'ReviewRemoval', url: origin },
      isAccessibleForFree: true, inLanguage: 'en-CA', citation: citations
    };
    articleTimeTags = `\n  <meta property="article:published_time" content="${schema.datePublished}">\n  <meta property="article:modified_time" content="${schema.dateModified}">`;
    schema.image = shareImage;
    schema.publisher = { ...organization };
    schema.url = canonical;
    if(relative==='blog/google-reviews-without-text-data-study.html'){
      schema.mainEntity={'@id':canonical+'#dataset'};
      schema.articleSection='Original research / Google review text coverage';
      schema.image=['google-text-coverage-ratings','google-text-coverage-frames','google-text-coverage-places'].map(name=>({'@id':`${origin}/blog/assets/${name}.png#image`}));
    }
    if(relative==='blog/google-review-removal-local-ranking-study.html'){
      schema.mainEntity={'@id':canonical+'#dataset'};
      schema.articleSection='Original research / Google review removal and local rankings';
      schema.image=['google-ranking-rating-bands','google-ranking-high-rating-categories','google-ranking-frames'].map(name=>({'@id':`${origin}/blog/assets/${name}.png#image`}));
    }
    if(relative==='blog/google-review-removal-time-data.html'){
      schema.mainEntity={'@id':canonical+'#dataset'};
      schema.articleSection='Original research / Google notice timing';
      schema.image=['google-notice-category-medians','google-notice-receipt-mix','google-notice-median-tail-examples'].map(name=>({'@id':`${origin}/blog/assets/${name}.png#image`}));
    }
    if(relative==='blog/google-review-removal-appeals-data.html'){
      schema.mainEntity={'@id':canonical+'#dataset'};
      schema.articleSection='Original research / Google Maps appeals';
      schema.image=['google-maps-appeals-direction','google-maps-appeals-receipt-share','google-maps-appeals-median-hours'].map(name=>({'@id':`${origin}/blog/assets/${name}.png#image`}));
    }
    if(relative==='blog/google-review-risk-score-denominator-study.html'){
      schema.mainEntity={'@id':canonical+'#dataset'};
      schema.articleSection='Original research / Google risk metrics';
      schema.image=['google-risk-deleted-share','google-risk-identification-bounds','google-risk-same-subset'].map(name=>({'@id':`${origin}/blog/assets/${name}.png#image`}));
    }
    if (relative === 'blog/google-review-removal-denominator-audit.html') {
      schema.mainEntity = { '@id': `${canonical}#dataset` };
      schema.articleSection = 'Original research / Google removal data';
      schema.image = [
        ['google-removal-reasons-denominators','Google review removal reason rates, 2024–2025; denominator: all contributed reviews'],
        ['google-removal-metric-changes','Nominal changes in eight separate Google Maps metrics, calculated from rounded displays'],
        ['google-removal-source-corrections','Google reporting corrections: superseded and revised 2024 place-edit values']
      ].map(([name,caption]) => ({ '@type':'ImageObject', '@id':`${origin}/blog/assets/${name}.png#image`,
        contentUrl:`${origin}/blog/assets/${name}.png`, url:`${origin}/blog/assets/${name}.png`,
        width:1200,height:720,caption,creditText:'ReviewRemoval; underlying disclosures: Google',
        creator:{'@type':'Organization',name:'ReviewRemoval',url:`${origin}/`},
        license:'https://creativecommons.org/licenses/by/4.0/',acquireLicensePage:`${canonical}#downloads`
      }));
    }
    schemaTag = `\n  <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`;
    const breadcrumbs = {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name: 'Research and guides', item: `${origin}/blog/index.html` },
        { '@type': 'ListItem', position: 3, name: heading, item: canonical }
      ]
    };
    schemaTag += `\n  <script type="application/ld+json">${JSON.stringify(breadcrumbs).replaceAll('<', '\\u003c')}</script>`;
    if (require('./knowledge-src/catalogue.cjs').bySlug.get(path.basename(relative,'.html'))?.group === 'tools') {
      const app={'@context':'https://schema.org','@type':'WebApplication',url:canonical,name:heading,applicationCategory:'BusinessApplication',operatingSystem:'Any',isAccessibleForFree:true,offers:{'@type':'Offer',price:'0',priceCurrency:'CAD'}};
      schemaTag+='\n  <script type="application/ld+json">'+JSON.stringify(app).replaceAll('<','\\u003c')+'</script>';
    }
    if (relative === 'google-review-removal-checker.html') {
      schemaTag += `\n  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebApplication',
        name: 'Google review removal checker', url: canonical, applicationCategory: 'BusinessApplication', operatingSystem: 'Web browser',
        isAccessibleForFree: true, browserRequirements: 'JavaScript for the interactive review check and worksheets',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'CAD' },
        description: 'Get a Google review policy estimate and evidence checklist after up to two follow-up questions. A separate case worksheet is available.',
        publisher: { '@id': `${origin}/#organization` } }).replaceAll('<', '\\u003c')}</script>`;
    }
  }
  if (['about.html','editorial-policy.html'].includes(relative)) {
    const pageSchema={'@context':'https://schema.org','@graph':[organization,{'@type':relative==='about.html'?'AboutPage':'WebPage','@id':canonical+'#webpage',url:canonical,name:decodeEntities(title),description:decodeEntities(description),inLanguage:'en-CA',isPartOf:{'@id':origin+'/#website'},about:{'@id':origin+'/#organization'},...(relative==='editorial-policy.html'?{datePublished:'2026-10-27',dateModified:'2026-10-27'}:{})},{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:origin+'/'},{'@type':'ListItem',position:2,name:decodeEntities(title.replace(/ \| ReviewRemoval$/,'')),item:canonical}]}]};
    // The editorial source shell supplies dates; the production graph supplies its canonical identity.
    if(relative==='editorial-policy.html')html=html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g,'');
    schemaTag=`\n  <script type="application/ld+json">${JSON.stringify(pageSchema).replaceAll('<','\\u003c')}</script>`;
  }
  const imageAlt = industryArticle?.coverAlt || guideCover?.alt || shareImageAlts[relative] || (isFrench ? 'ReviewRemoval, aide au retrait des avis Google' : 'ReviewRemoval: review concerns, handled for you');
  const tags = `\n  <!-- production URL metadata start -->\n  <link rel="canonical" href="${escapeAttr(canonical)}">${alternateTags}\n  <meta name="robots" content="index, follow, max-image-preview:large">\n  <meta property="og:type" content="${isArticle ? 'article' : 'website'}">\n  <meta property="og:site_name" content="ReviewRemoval">\n  <meta property="og:locale" content="${isFrench ? 'fr_CA' : 'en_CA'}">\n  <meta property="og:url" content="${escapeAttr(canonical)}">\n  <meta property="og:title" content="${title}">\n  <meta property="og:description" content="${description}">\n  <meta property="og:image" content="${escapeAttr(shareImage)}">\n  <meta property="og:image:width" content="1200">\n  <meta property="og:image:height" content="630">\n  <meta property="og:image:alt" content="${escapeAttr(imageAlt)}">\n  <meta name="twitter:card" content="summary_large_image">\n  <meta name="twitter:title" content="${title}">\n  <meta name="twitter:description" content="${description}">\n  <meta name="twitter:image" content="${escapeAttr(shareImage)}">\n  <meta name="twitter:image:alt" content="${escapeAttr(imageAlt)}">${articleTimeTags}${schemaTag}\n  <!-- production URL metadata end -->`;
  html = applyMeasurement(html.replace('</head>', `${tags}\n</head>`), relative);
  if (relative !== 'index.html' && !isFrench && relative !== 'google-review-removal-cost-canada.html' && !html.includes('class="assessment-shortcut"')) {
    html = html.replace(/\n?[ \t]*<\/body>/, `\n  ${assessmentShortcut}\n</body>`);
  }
  fs.writeFileSync(file, addLanguageLink(applyPositioning(relative,html),relative), 'utf8');
}

const notFound = path.join(root, '404.html');
if (fs.existsSync(notFound)) fs.writeFileSync(notFound, addLanguageLink(fs.readFileSync(notFound, 'utf8'), '404.html'), 'utf8');

const sitemapEntries = pages.map(relative => {
  const html = fs.readFileSync(path.join(root, relative), 'utf8');
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map(match => JSON.parse(match[1]));
  const modified = schemas.find(schema => ['BlogPosting','Article','CollectionPage'].includes(schema['@type']))?.dateModified
    || schemas.flatMap(schema => schema['@graph'] || []).find(schema => schema['@type'] === 'WebPage')?.dateModified
    || (relative === 'privacy-policy.html' ? schemas.find(schema => schema['@type'] === 'WebPage')?.dateModified : undefined);
  const lastmod = /^\d{4}-\d{2}-\d{2}$/.test(modified || '') ? `<lastmod>${modified}</lastmod>` : '';
  const imageNames=relative==='blog/google-reviews-without-text-data-study.html'?['google-text-coverage-ratings','google-text-coverage-frames','google-text-coverage-places']:relative==='blog/google-review-removal-local-ranking-study.html'?['google-ranking-rating-bands','google-ranking-high-rating-categories','google-ranking-frames']:relative==='blog/google-review-removal-time-data.html'?['google-notice-category-medians','google-notice-receipt-mix','google-notice-median-tail-examples']:relative==='blog/google-review-removal-appeals-data.html'?['google-maps-appeals-direction','google-maps-appeals-receipt-share','google-maps-appeals-median-hours']:relative==='blog/google-review-removal-denominator-audit.html'?['google-removal-reasons-denominators','google-removal-metric-changes','google-removal-source-corrections']:relative==='blog/google-review-risk-score-denominator-study.html'?['google-risk-deleted-share','google-risk-identification-bounds','google-risk-same-subset']:[];
  const imageFiles=imageNames.map(name=>name+'.svg');
  if(relative==='blog/google-review-removal-physiotherapy-clinics.html') imageFiles.push('physio-google-rating-comparison.webp','physio-patient-reviewing-options.webp');
  const industryArticle = industryArticles.get(relative);
  if (industryArticle) imageFiles.push(industryArticle.cover);
  if (industryArticle?.photo) imageFiles.push(industryArticle.photo);
  if (industryArticle?.chartFile) imageFiles.push(industryArticle.chartFile);
  const guideCover = relative.startsWith('blog/') ? reviewCover(path.basename(relative, '.html')) : undefined;
  if (guideCover) imageFiles.unshift(guideCover.file);
  const images=imageFiles.map(file=>`<image:image><image:loc>${origin}/blog/assets/${file}</image:loc></image:image>`).join('');
  return `  <url><loc>${escapeAttr(`${origin}/${publicPath(relative)}`)}</loc>${lastmod}${images}</url>`;
});
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${sitemapEntries.join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(root, 'sitemap.xml'), sitemap, 'utf8');
fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`, 'utf8');
// Publish a crawlable feed of dated blog articles; regenerate it with the canonical domain.
const xml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[char]));
const feedItems = pages.filter(isBlogPost).map(name => {
  const html = fs.readFileSync(path.join(root,name),'utf8');
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match=>JSON.parse(match[1]));
  const article = schemas.find(schema=>schema['@type']==='BlogPosting');
  if (!article) throw new Error(`Missing BlogPosting for feed item ${name}`);
  return { ...article,url:`${origin}/${name}` };
}).sort((a,b)=>b.datePublished.localeCompare(a.datePublished)||a.url.localeCompare(b.url));
const rss = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>ReviewRemoval Research and Guides</title><link>${origin}/blog/index.html</link><description>Original review moderation research and practical reporting guides for Canadian businesses.</description><language>en-CA</language><atom:link href="${origin}/feed.xml" rel="self" type="application/rss+xml"/>${feedItems.map(article=>`<item><title>${xml(article.headline)}</title><link>${xml(article.url)}</link><guid isPermaLink="true">${xml(article.url)}</guid><description>${xml(article.description)}</description><pubDate>${new Date(article.datePublished+'T00:00:00Z').toUTCString()}</pubDate></item>`).join('')}</channel></rss>\n`;
fs.writeFileSync(path.join(root,'feed.xml'),rss,'utf8');
console.log(`Set canonical and social URLs on ${pages.length} pages; wrote sitemap.xml and robots.txt for ${origin}`);
