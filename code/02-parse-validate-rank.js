// Parse the AI answer, validate it, combine with the rule score -> priority 0-100 and tier
const results = [];
const base = $('Clean and pre-score leads').all();
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

for (let i = 0; i < items.length; i++) {
  const company = base[i]?.json || {};
  let raw = String(items[i].json.output ?? items[i].json.text ?? '{}');
  raw = raw.replace(/```json/gi, '').replace(/```/g, '').trim();
  const start = raw.indexOf('{'), end = raw.lastIndexOf('}');
  if (start >= 0 && end > start) raw = raw.slice(start, end + 1);

  let ai = null, parse_ok = true;
  try { ai = JSON.parse(raw); } catch (e) { parse_ok = false; }
  let score = Number(ai?.company_fit_score);
  if (!Number.isFinite(score) || score < 1 || score > 5) { parse_ok = false; score = 0; }
  score = Math.round(score);

  const rule = Number(company.rule_score) || 0;
  // 50% AI fit (1-5 -> 0-50) + 50% rule score (0-50)
  const priority = parse_ok ? clamp(Math.round(score * 10 + rule), 0, 100) : Math.round(rule);
  const tier = !parse_ok ? 'REVIEW' : priority >= 75 ? 'HOT' : priority >= 55 ? 'WARM' : 'COLD';

  results.push({ json: {
    company_name: company.company_name, city: company.city, address: company.address,
    phone: company.phone, email: company.email, website: company.website, domain: company.domain,
    category: company.category, rating: company.rating, reviews_count: company.reviews_count,
    flags: company.flags,
    company_fit_score: parse_ok ? score : '',
    company_fit_reason: parse_ok ? String(ai.company_fit_reason || '').slice(0, 300) : 'AI answer could not be read. Review this lead by hand.',
    pain_point: parse_ok ? String(ai.likely_pain_point || '').slice(0, 200) : '',
    best_channel: parse_ok ? String(ai.best_channel || '').toLowerCase() : '',
    outreach_message: parse_ok ? String(ai.outreach_message || '').slice(0, 500) : '',
    rule_score: rule, priority_score: priority, tier,
    status: 'New', scraped_at: company.scraped_at
  }});
}
return results;
