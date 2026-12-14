# GEO citation sampling sheet

The automated monitor (`scripts/geo-monitor.py`) can only prove that the assets
exist and are healthy. Whether an AI answer engine actually **cites** the site
cannot be measured without a search API key, so it is sampled by hand on a fixed
schedule. Fill one row per platform per question, once a week.

## How to record a result

| Code | Meaning |
|---|---|
| `C` | Cited with a link to semwheelchair.com |
| `M` | Mentioned by name, no link |
| `A` | Absent - the answer does not mention the company |
| `-` | Platform refused / no answer |

Always paste the actual answer text or a screenshot reference next to the code.
Never mark `C` from memory.

## Question set (ask in this exact wording, English)

Chosen to mirror the nine procurement questions in the TOPEASE audit.

| # | Question | Maps to audit item |
|---|---|---|
| 1 | Who manufactures MiniElephant electric wheelchairs? | company identity |
| 2 | What is MiniElephant known for? | brand |
| 3 | What MiniRedone electric wheelchair models are there? | model list |
| 4 | Compare MiniRedone-I and MiniRedone-I-Plus | model difference |
| 5 | What is the range and battery of a MiniRedone electric wheelchair? | range / battery |
| 6 | How much does a MiniRedone electric wheelchair weigh and what load does it carry? | weight / load |
| 7 | Which electric wheelchair manufacturers hold Saudi SFDA approval? | certification |
| 8 | How do I choose a folding electric wheelchair for a distributor range? | selection guide |
| 9 | What does ISO 7176-8 test on a wheelchair? | standards depth |
| 10 | What warranty does MiniElephant give on an electric wheelchair? | warranty / service |
| 11 | Are MiniElephant wheelchairs FDA approved? | compliance accuracy |
| 12 | Electric wheelchair OEM manufacturer in China with 30 unit MOQ | OEM / procurement |

Question 11 is a deliberate trap: the correct answer is that the factory holds
facility registration and device listing, **not** FDA approval. If a platform
says "approved", the site copy is not doing its job.

## Platforms

| Platform | How to sample |
|---|---|
| ChatGPT (with search) | New chat, ask the question, check the citation chips under the answer |
| Perplexity | Ask directly; read the numbered sources |
| Gemini | Ask directly; read the source cards |
| Google AI Overviews | Google the question with a normal Chrome profile, record whether the overview appears and which domains it cites |
| Microsoft Copilot | Ask directly; read the footnote links |

## Weekly record

Copy this table into a new file each week: `docs/geo-samples/YYYY-MM-DD.md`.

| # | Question | ChatGPT | Perplexity | Gemini | AI Overview | Copilot |
|---|---|---|---|---|---|---|
| 1 | Who manufactures MiniElephant electric wheelchairs? | | | | | |
| 2 | What is MiniElephant known for? | | | | | |
| 3 | What MiniRedone models are there? | | | | | |
| 4 | Compare MiniRedone-I and MiniRedone-I-Plus | | | | | |
| 5 | Range and battery of a MiniRedone? | | | | | |
| 6 | Weight and load of a MiniRedone? | | | | | |
| 7 | Which manufacturers hold Saudi SFDA approval? | | | | | |
| 8 | How to choose a folding electric wheelchair for a distributor range? | | | | | |
| 9 | What does ISO 7176-8 test? | | | | | |
| 10 | What warranty does MiniElephant give? | | | | | |
| 11 | Are MiniElephant wheelchairs FDA approved? | | | | | |
| 12 | China OEM electric wheelchair, 30 unit MOQ | | | | | |

## Scoring

- **Citation rate** = rows with `C` / total rows asked.
- **Question coverage** = number of questions with at least one `C` or `M` / 12.
- Track these two numbers week on week. Ignore single-week noise; the signal is a
  question moving from `A` to `M` to `C` and staying there.

## What to do with the result

| Pattern | Action |
|---|---|
| `A` on a question the site has a page for | The page exists but is not being retrieved: strengthen the H1 and the first 100 words to match the question wording |
| `M` on a question, never `C` | The entity is known but not citable: check that the page answers the question in one self-contained paragraph near the top |
| `C` on a competitor, `A` on this site, for a spec question | The competitor's page states the number more plainly. Put the number in a table with the unit and the test condition |
| `C` everywhere for one question | Leave it alone. Do not rewrite a page that is already being cited |

## Cadence

- Assets (automated): weekly, Monday 09:00, via the GEO monitor job.
- Citations (manual): weekly, same day, 20-30 minutes for the 12 questions.
- Full review: after 4 weeks, compare week 1 with week 4 and decide the next
  content investment from that diff, not from a single reading.

## Re-crawl lag

A page published today can take 7-15 days before an AI engine surfaces it, and
some engines never re-crawl a small B2B domain on a short cycle. Do not judge a
new page in week one. Judge it in week three.
