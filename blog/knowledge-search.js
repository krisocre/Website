(() => {
  const query=document.getElementById('kc-query');
  if (!query) return;
  const groups=[...document.querySelectorAll('.kc-group')];
  const normal=text=>text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const vocabulary=[
    ['fake','fraudulent','fabricated'],['missing','vanished','disappeared','not showing'],
    ['picture','photo','image'],['appeal','escalation'],['cost','price','pricing','fees'],
    ['turnaround','timeline','processing time','removal time'],['privacy','private','personal information']
  ];
  const records=groups.map(group=>({
    group, count:group.querySelector('.kc-count'),
    items:[...group.querySelectorAll('li')].map(li=>({li,text:normal([li.textContent,li.dataset.summary,group.querySelector('summary strong').textContent].join(' '))}))
  }));
  const status=document.getElementById('kc-status');
  const initial=status.textContent;
  const ignored=new Set(['how','can','the','why','to','a','is','my','do','i','does','of','for','on','are','and','me','it']);
  let saved;
  function showDestination() {
    const aliases={'industry-guides':'industry','field-guides':'removal'};
    const key=location.hash.slice(1);
    const group=groups.find(g=>g.id===(aliases[key]||key));
    if(group){group.open=true;group.scrollIntoView({block:'start'});}
  }
  function filter() {
    const raw=normal(query.value.trim());
    const phrase=raw.replace(/how long (?:does|can|will|should) (?:it|a review) take/g,'turnaround')
      .replace(/not showing(?: up)?/g,'missing ');
    const parts=phrase.split(/[^a-z0-9]+/).filter(Boolean);
    const words=parts.filter(w=>!ignored.has(w));
    const terms=(words.length?words:parts).map(word=>vocabulary.find(set=>set.includes(word)) || [word]);
    if(raw && !saved) saved=new Map(groups.map(g=>[g,g.open]));
    let hits=0;
    for(const {group,count,items} of records) {
      let visible=0;
      for(const {li,text} of items) {
        li.hidden=!!raw && !terms.every(alternatives=>alternatives.some(term=>text.includes(term)));
        if(!li.hidden) visible++;
      }
      group.hidden=visible===0;
      hits+=visible;
      count.textContent=String(visible);
      if(raw) group.open=visible>0;
      else if(saved) group.open=saved.get(group);
    }
    if(!raw) saved=null;
    status.textContent=raw?(hits?hits+' matching '+(hits===1?'resource.':'resources.'):'No matches. Try a shorter phrase, such as appeal, missing or privacy.'):initial;
  }
  query.closest('.kc-search').hidden=false;
  query.addEventListener('input',filter);
  document.querySelector('[data-clear]').addEventListener('click',()=>{query.value='';filter();query.focus();});
  showDestination();
  window.addEventListener('hashchange',showDestination);
})();
