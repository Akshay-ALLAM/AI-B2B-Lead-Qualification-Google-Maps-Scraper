# AI B2B Lead Qualification (Google Maps) - v2

An n8n workflow that finds local businesses on Google Maps, cleans the data, scores each one with **rules plus Mistral AI**, ranks them into **HOT / WARM / COLD**, saves them to Google Sheets without duplicates, and sends **one email** listing the hot leads.

> Portfolio project. All sample businesses, phone numbers, emails and websites are fictional (`.test` domains). The workflow export is cleaned for public use: no tokens, sheet IDs or credentials.

![Dashboard overview](screenshots/dashboard-overview.jpg)

## What v2 adds

| | v1 | v2 |
|---|---|---|
| Trigger | Manual | Manual **or every Monday 8am** |
| Offer | Placeholder text in the prompt | One `offer` field in the settings node |
| Data cleaning | Field mapping only | Drops closed businesses and duplicates, cleans phone, email, website domain, adds flags |
| Scoring | AI score 1 to 5 | **Rule score (0-50) + AI fit (1-5) = priority 0-100**, tier HOT / WARM / COLD |
| AI output | Score, reason, message | Adds likely pain point and best channel (email, phone, website form) |
| Bad AI answer | Row with empty score | Detected, row marked `REVIEW`, never silently scored |
| Duplicates | By company name | By company name **and** city, on re-runs the row is updated |
| Alert | None | One digest email with the hot leads, no email when there are none |
| Reliability | None | Retry on the Apify call and the AI step |

## How it works

1. **Search settings** - city, sector keyword, country, max results, and the offer you sell.
2. **Apify Google Maps search** - runs the Google Maps actor (retries up to 3 times).
3. **Clean and pre-score leads** (`code/01-clean-and-prescore.js`) - removes closed and duplicate places, normalises phone, email and domain, and computes the rule score.
4. **AI qualifies each lead** - Mistral reads only the supplied data and returns strict JSON using a written rubric.
5. **Parse, validate and rank** (`code/02-parse-validate-rank.js`) - reads the JSON (also when wrapped in markdown), rejects scores outside 1-5, then computes priority and tier.
6. **Save lead to sheet** - append or update, matched on company and city.
7. **Hot-lead digest** (`code/03-hot-lead-digest.js`) and **Email hot leads** - one summary email for the run.

## Scoring

Rule score, out of 50:

| Signal | Points |
|---|---|
| Reviews: 200+ / 100+ / 50+ / 20+ / 1+ | 20 / 16 / 12 / 7 / 3 |
| Rating: 4.5+ / 4.0+ / 3.5+ / below | 10 / 8 / 5 / 2 |
| Has website | 10 |
| Has phone | 6 |
| Has email | 4 |

`priority = AI fit (1-5) x 10 + rule score`, capped at 100. **HOT** is 75 and above, **WARM** 55 to 74, **COLD** below 55. If the AI answer cannot be read, the tier is `REVIEW` and a person decides.

The scoring code was tested offline on sample inputs, including a closed business, a duplicate, an AI answer wrapped in markdown and an unreadable AI answer.

## Dashboard

![Charts](screenshots/dashboard-charts.jpg)
![Lead list](screenshots/dashboard-table.jpg)

The dashboard shows 60 fictional leads from `sample-data/sample-leads.csv`: tiers, average priority per city, hot leads per sector, score spread, and a filterable lead list.

## Human in the loop

The workflow never contacts anyone. Outreach openers are stored in the sheet for a person to review. Check local rules on prospecting (for example consent rules for phone prospecting of individuals in France) before any real use.

## Files

```text
workflow.json            n8n export (v2, no credentials)
code/                    the three Code nodes as plain files
sample-data/             60 fictional scored leads
docs/                    SETUP.md, SECURITY.md, export checklist
screenshots/             dashboard and Google Sheet screenshots
demo/                    narrated walkthrough videos (AI voice)
```

## Setup

1. Import `workflow.json` into n8n.
2. Create a Google Sheet tab `Leads` with the 21 columns in `docs/SETUP.md`.
3. Add credentials in n8n: Mistral, Google Sheets, Gmail. Put your Apify token in the `Authorization` header of the Apify node.
4. Fill `Search settings` (city, sector, country, max results, one-sentence offer) and the recipient in `Email hot leads`.
5. Run it manually once, then enable the Monday schedule.

## Stack

n8n, Apify (Google Maps actor), Mistral AI, Google Sheets, Gmail, JavaScript Code nodes.

## Limitations

- Google Maps data can be incomplete or out of date. Review leads before contacting anyone.
- Emails come only from what Maps lists. There is no email verification.
- The AI sees only name, category, rating, reviews and website status, so it cannot judge anything else.

---

## En bref (FR)

Workflow n8n qui trouve des entreprises locales sur Google Maps, nettoie les données, les note avec des règles et l'IA (Mistral), les classe en **HOT / WARM / COLD**, les enregistre dans Google Sheets sans doublon et envoie **un seul email** avec les leads chauds. Toutes les données d'exemple sont fictives. Aucun contact n'est envoyé automatiquement : une personne relit chaque message avant tout envoi.

Auteur : Akshay ALLAM
