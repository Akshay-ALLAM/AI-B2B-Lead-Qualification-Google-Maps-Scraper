// Clean, validate and pre-score the raw Apify places
const seen = new Set();
const out = [];
const clean = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const domainOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
const phoneOf = (p) => { const d = clean(p).replace(/[^\d+]/g, ''); return d.length >= 8 ? d : ''; };
const scrape_date = new Date().toISOString().slice(0, 10);
let skipped_closed = 0, skipped_dupe = 0;

for (const item of items) {
  const list = Array.isArray(item.json) ? item.json : [item.json];
  for (const p of list) {
    if (!p || !p.title) continue;
    if (p.permanentlyClosed || p.temporarilyClosed) { skipped_closed++; continue; }
    const company_name = clean(p.title);
    const city = clean(p.city);
    const key = (company_name + '|' + clean(p.address)).toLowerCase();
    if (seen.has(key)) { skipped_dupe++; continue; }
    seen.add(key);

    const rating = Number(p.totalScore) || 0;
    const reviews = Number(p.reviewsCount) || 0;
    const website = clean(p.website);
    const phone = phoneOf(p.phone || p.phoneUnformatted);
    const email = clean(p.email).toLowerCase();

    // Rule score out of 50: demand signals (reviews), quality (rating), reachability (website, phone, email)
    let rule = 0;
    rule += reviews >= 200 ? 20 : reviews >= 100 ? 16 : reviews >= 50 ? 12 : reviews >= 20 ? 7 : reviews > 0 ? 3 : 0;
    rule += rating >= 4.5 ? 10 : rating >= 4.0 ? 8 : rating >= 3.5 ? 5 : rating > 0 ? 2 : 0;
    rule += website ? 10 : 0;
    rule += phone ? 6 : 0;
    rule += email ? 4 : 0;

    const flags = [];
    if (!website) flags.push('no_website');
    if (!phone) flags.push('no_phone');
    if (reviews < 20) flags.push('few_reviews');
    if (rating && rating < 3.5) flags.push('low_rating');

    out.push({ json: {
      company_name, city,
      address: clean(p.address), phone, email, website,
      domain: domainOf(website),
      category: clean(p.categoryName),
      rating: rating || '', reviews_count: reviews || '',
      rule_score: rule, flags: flags.join(', '),
      scraped_at: scrape_date
    }});
  }
}
if (out.length === 0) return [];

return out;
