const groups = [
  ['policies', 'Google review policies', 'Find the rule that fits the words, relationship or conduct in a review.', 20, ['../google-review-removal-policy', 'google-review-from-former-employee']],
  ['removal', 'Review removal guides', 'Choose the right reporting route and decide what evidence to preserve.', 25, ['../remove-fake-google-reviews','google-review-wrong-business-location','report-google-review-photo','google-review-extortion-demand','review-report-evidence-checklist']],
  ['appeals', 'Appeals and escalations', 'Read a decision, prepare an eligible appeal and follow a case already in progress.', 15, ['report-google-review-appeal','google-review-removal-appeals-data']],
  ['legal', 'Canadian legal and privacy resources', 'Identify privacy, jurisdiction and recordkeeping questions before sharing sensitive material.', 15, ['google-review-shares-private-information']],
  ['industry', 'Industry-specific guides', 'See how evidence and confidentiality change across Canadian business settings.', 20, ['google-review-removal-real-estate-agents','google-review-removal-renovation-contractors','google-review-removal-physiotherapy-clinics','google-review-removal-optometry-clinics','google-review-removal-law-firms','remove-fake-google-reviews-hvac-companies','is-google-review-removal-worth-it-med-spas','report-google-reviews-child-care-centres','fake-google-reviews-wedding-venues']],
  ['questions', 'General Google review questions', 'Get a direct answer about writing, reading and managing Google reviews.', 30, ['review-removal-questions-answered','customer-edited-google-review-after-reply','google-reviews-after-buying-a-business']],
  ['troubleshooting', 'Google review troubleshooting', 'Trace a missing review, an unexpected display or a Business Profile access problem.', 20, ['google-reviews-not-showing']],
  ['research', 'Original research and statistics', 'Examine public datasets, denominators, methods and downloadable results.', 5, ['google-review-removal-denominator-audit','google-review-risk-score-denominator-study','google-review-removal-time-data','google-review-removal-local-ranking-study','google-reviews-without-text-data-study']],
  ['cases', 'Documented case studies', 'Follow the evidence in published court decisions, regulatory records, research and documented incidents.', 20, []],
  ['tools', 'Free Google review tools', 'Check evidence, track a report, model a rating or scrutinize a rate calculation.', 5, ['../google-review-removal-checker','../google-review-case-tracker','google-review-removal-rating-impact-study']],
].map(([key,name,description,target,legacy]) => ({key,name,description,target,legacy:legacy.map(p=>p+'.html')}));
const supplements = [
  {key:'news',name:'Google review news and updates',description:'Dated changes from Google, with their scope and implications for businesses.',legacy:[]},
  {key:'archive',name:'More research from the archive',description:'Read historical Google Maps moderation figures and Canadian tourism survey data in context.',legacy:['google-review-moderation-2019-2025.html','canadian-tourism-google-reviews-2023.html']},
  {key:'services',name:'Professional removal services',description:'Compare the free assessment, Canadian pricing and the steps in a managed reporting case.',legacy:['../google-review-removal-cost-canada.html','../google-review-removal-process.html','../review-removal-canada.html']}
];
const newEntries = [...groups,...supplements].flatMap(group => {
  if (['research','services','archive'].includes(group.key)) return [];
  return require('./'+group.key+'.cjs').map(entry => ({...entry,group:group.key,file:'blog/'+entry.slug+'.html'}));
});
const bySlug = new Map(newEntries.map(entry=>[entry.slug,entry]));
module.exports = {groups,supplements,newEntries,bySlug};
