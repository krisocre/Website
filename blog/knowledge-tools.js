(() => {
  const panel = document.querySelector('[data-tool]');
  if (!panel) return;
  const result = panel.querySelector('.kc-result');
  function rate(group) {
    const n = panel.querySelector('[name="total' + group + '"]').valueAsNumber;
    const r = panel.querySelector('[name="removed' + group + '"]').valueAsNumber;
    if (![n,r].every(Number.isSafeInteger) || n < 1 || r < 0 || r > n) return null;
    return 100*r/n;
  }
  const format = new Intl.NumberFormat('en-CA',{maximumFractionDigits:2});
  function compare() {
    const a=rate('A'), b=rate('B');
    if (a===null || b===null) return 'Use whole numbers. Each group needs at least one report and removals cannot exceed its total.';
    const comparison = panel.querySelector('[name="matched"]').checked
      ? 'B minus A: ' + format.format(b-a) + ' percentage points.'
      : 'Compare the shares separately until you have confirmed matching definitions above.';
    return 'Group A: '+format.format(a)+'% removed\nGroup B: '+format.format(b)+'% removed\n'+comparison;
  }
  const steps = {
    pending:'Wait for the initial decision. Keep the original report and check its status in the Reviews Management Tool.',
    eligible:'Open the eligible decision. Match the passage to a specific rule and explain what each supporting record establishes before using the one-time appeal.',
    escalated:'Check the existing appeal and the email associated with the profile. Preserve the case reference for any follow-up.',
    closed:'Read the decision and retain it with the original report. Google describes a one-time appeal for an eligible review.'
  };
  function brief() {
    const selected = [...panel.querySelectorAll('input:checked')].map(input => input.value);
    return 'Google review case brief\nIssue: ' + panel.querySelector('[name="ground"]').value +
      '\nEvidence on hand: ' + (selected.join(', ') || 'None selected yet') +
      '\nNext step: ' + steps[panel.querySelector('[name="status"]').value] +
      '\nCase notes to complete privately: review URL, decision date, exact passage, policy and what the record shows.';
  }
  const read = panel.dataset.tool==='brief' ? brief : compare;
  const update = () => { result.textContent=read(); };
  panel.addEventListener('input',update);
  panel.querySelector('[data-save]')?.addEventListener('click',() => {
    const url=URL.createObjectURL(new Blob([brief()],{type:'text/plain;charset=utf-8'}));
    const link=document.createElement('a');
    link.href=url;link.download='google-review-appeal-brief.txt';
    document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
  panel.hidden=false;
  update();
})();
