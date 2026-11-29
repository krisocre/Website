// Shared by the journal, search metadata and image sitemap.
const sources = [
  'private-information-post.cjs',
  'employment-location-post.cjs',
  'demand-photo-post.cjs',
  'ownership-edit-post.cjs'
];

const articles = sources.flatMap(source => require('./' + source)).map(article => ({
  published: '2026-11-28',
  dateLabel: 'November 28, 2026',
  checkedLabel: 'November 2026',
  serviceHref: '/#quote',
  ...article
}));

module.exports = { articles, sources };
