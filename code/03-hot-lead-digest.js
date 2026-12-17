// One email with all HOT leads of this run (none -> stop, no empty email)
const hot = items.map(i => i.json).filter(l => l.tier === 'HOT')
  .sort((a, b) => b.priority_score - a.priority_score);
if (hot.length === 0) return [];
const esc = (s) => String(s ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const rows = hot.slice(0, 15).map(l =>
  `<tr><td><b>${esc(l.company_name)}</b><br>${esc(l.city)} - ${esc(l.category)}</td>` +
  `<td>${esc(l.priority_score)}</td><td>${esc(l.company_fit_reason)}</td></tr>`).join('');
const html = `<p>${hot.length} hot lead(s) found in this run. Review them in the sheet before any contact.</p>` +
  `<table border="1" cellpadding="6" style="border-collapse:collapse"><tr><th>Lead</th><th>Priority</th><th>Why</th></tr>${rows}</table>`;
return [{ json: { subject: `Hot leads: ${hot.length} new`, html } }];
