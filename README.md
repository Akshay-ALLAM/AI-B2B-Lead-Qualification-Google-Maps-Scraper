# AI B2B Lead Qualification & Google Maps Scraper

An AI-powered lead research workflow built with **n8n, Apify, Mistral AI, Google Sheets, JSON parsing, and append-or-update logic**.

The workflow takes a target city and business category, collects Google Maps business leads through Apify, cleans the results, asks Mistral AI to score company fit and generate an outreach opener, then stores the qualified leads in Google Sheets.

> This is a portfolio automation demo. Screenshots and sample records are redacted or fabricated, and the workflow export is scrubbed for public GitHub use.

---

## Demo

Narrated walkthrough (AI voice): [English](demo/walkthrough-en.mp4) | [Français, voix IA](demo/walkthrough-fr.mp4)

![n8n workflow overview](screenshots/workflow-overview.png)

The workflow canvas shows the full automation path from search setup to Apify extraction, AI qualification, and Google Sheets storage.

### Output Example

![Blurred Google Sheets output with qualified B2B leads](screenshots/google-sheets-output.jpg)

The output example shows a Google Sheets lead table with blurred lead rows. Do not publish real prospect data, phone numbers, emails, or private customer lists.

---

## Problem

Building a B2B prospect list manually is slow. A person has to search Google Maps, open each business profile, copy contact fields, check whether the company fits the offer, and write a first outreach message.

That process is repetitive, difficult to scale, and easy to make inconsistent.

---

## Solution

This automation creates a lightweight AI lead research layer:

1. Define the target city, country, business sector, and max results.
2. Run an Apify Google Maps actor from n8n.
3. Normalize business fields into a clean lead schema.
4. Ask Mistral AI to score company fit and explain the reason.
5. Parse the AI response into structured fields.
6. Append or update the lead row in Google Sheets.

---

## Use Case

The workflow is useful for freelancers, agencies, SaaS teams, consultants, and local service providers who need a repeatable way to build prospect lists before manual outreach.

Example searches:

| Sector | Example Search |
| --- | --- |
| Construction | `roofers London` |
| Real estate | `real estate agencies Dubai` |
| Healthcare | `dental clinics New York` |
| Hospitality | `restaurants Paris` |
| IT services | `software companies Berlin` |
| Beauty and wellness | `spas Los Angeles` |
| Automotive | `garages Manchester` |

If a business has a Google Maps listing, this workflow can collect it, score it, and prepare a first-touch outreach opener.

---

## Workflow Export

Full public-safe n8n export:

- [workflow.json](workflow.json)

The workflow file keeps the real node structure and routing logic, but private Apify tokens, Google Sheet IDs, tab IDs, credential IDs, and n8n instance IDs are replaced with `YOUR_*` placeholders.

---

## Workflow Overview

![Public-safe architecture diagram](screenshots/public-safe-architecture.svg)

```text
Manual Trigger
      |
      v
Set city, sector, country, max results
      |
      v
Apify Google Maps scraper
      |
      v
Clean business fields
      |
      v
Mistral AI qualification
      |
      v
Parse AI JSON output
      |
      v
Append or update Google Sheets row
```

---

## Evidence

### Static Workflow Canvas

![n8n workflow canvas](screenshots/workflow-overview.png)

### Google Sheets Output

![Google Sheets output](screenshots/google-sheets-output.jpg)

---

## Workflow Logic

| Step | Node | Purpose |
| --- | --- | --- |
| 1 | Manual Trigger | Starts the workflow for testing |
| 2 | Edit Fields | Sets city, industry keyword, country, and result limit |
| 3 | HTTP Request | Calls the Apify Google Maps scraper actor |
| 4 | Code in JavaScript | Normalizes Apify output into clean lead fields |
| 5 | AI Agent | Scores company fit and drafts an outreach opener |
| 6 | Code in JavaScript1 | Parses AI output and merges it with lead data |
| 7 | Google Sheets | Appends or updates the qualified lead row |

---

## Google Sheet Columns

Create a sheet tab with these headers in row 1:

```text
company_name | city | address | phone | email | website | category | rating | reviews_count | company_fit_score | company_fit_reason | outreach_message | status
```

The workflow uses `company_name` as the match key for append-or-update behavior. Running the same search again updates the existing row instead of creating a duplicate.

---

## Important Design Decision

The workflow stores qualified leads in Google Sheets instead of sending outreach automatically.

This keeps the automation useful for research and prioritization while avoiding unsolicited automated sending. A human can review the AI score, fit reason, and outreach opener before deciding which leads to contact.

---

## Sample Data

Sample files are included to show the expected structure without exposing real prospect data.

- [Sample lead output](sample-data/sample-leads.csv)

All sample company names, contact details, scores, and messages are fabricated.

---

## Tech Stack

| Area | Tool |
| --- | --- |
| Automation | n8n |
| Scraping source | Apify Google Maps actor |
| AI model | Mistral AI |
| Data cleanup | n8n Code nodes |
| Storage | Google Sheets |
| Workflow pattern | API call, AI scoring, JSON parsing, append-or-update |

---

## Repository Structure

```text
AI-B2B-Lead-Qualification-Google-Maps-Scraper/
|-- README.md
|-- LICENSE
|-- workflow.json
|-- docs/
|   |-- SECURITY.md
|   |-- SETUP.md
|   `-- WORKFLOW_EXPORT_CHECKLIST.md
|-- sample-data/
|   `-- sample-leads.csv
`-- screenshots/
    |-- google-sheets-output.jpg
    |-- public-safe-architecture.svg
    `-- workflow-overview.png
```

---

## Privacy & Security

This public repository is sanitized.

- Real Apify tokens are not included.
- Google Sheet IDs and tab IDs are replaced with placeholders.
- n8n credential IDs and instance IDs are removed or replaced.
- Lead rows in screenshots are blurred.
- Sample data is fabricated.
- No API keys, OAuth tokens, cookies, or credentials are included.

See [SECURITY.md](docs/SECURITY.md) for the public-safety checklist.

---

## Setup

To rebuild or import this workflow, configure these inside n8n:

- Apify API token
- Mistral AI credential
- Google Sheets credential
- Target city, country, and business category
- Google Sheet and tab for storing leads

Full setup notes are available in [SETUP.md](docs/SETUP.md).

---

## What This Project Demonstrates

- API-driven Google Maps lead scraping with Apify
- AI lead scoring with Mistral
- Structured JSON parsing inside n8n Code nodes
- Google Sheets used as a lightweight CRM
- Deduplication through append-or-update by `company_name`
- Human-reviewed outreach drafting
- Public-safe workflow publishing with placeholders

---

## Limitations

- This is a portfolio automation demo, not a production lead-generation platform.
- Lead data from Google Maps or Apify should be reviewed for accuracy before outreach.
- The workflow does not verify email deliverability.
- The AI-generated outreach opener should be reviewed by a human before use.
- Real prospect data should not be published in screenshots or sample files.

---

## Future Improvements

- Add multi-city batch mode.
- Add scheduled weekly runs.
- Add email enrichment through a third-party enrichment API.
- Add human review status before outreach.
- Push qualified leads into HubSpot, Pipedrive, Airtable, or Notion.

---

## Author

Built by Akshay Allam as an AI automation portfolio project.

## License

MIT License.
