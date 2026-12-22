# Stage 1 documentary research brief — The Titans

You are compiling the documentary record for one person. You are NOT interpreting them.
No archetypes, no psychology, no adjectives of character. Repo root: /home/user/archetypes-v2.
Your only output file is `research/titans/<slug>/01-documentary.json`, plus a final report.
Touch nothing under src/.

Read first: `research/01-titans-protocol.md` (stage 1), and one finished example for
format and rigour: `research/titans/sam-altman/01-documentary.json` (keys: slug,
verifiedOn, methodNote, sources, events, quotes, lore, relationships, counterevidence,
conflictingAccounts, unknowns — copy the exact field names of each entry).

## How to open sources
WebSearch is available. To open a page, use `curl -sL --max-time 25 -A "Mozilla/5.0
(X11; Linux x86_64) AppleWebKit/537.36 Chrome/126 Safari/537.36" <url>` and extract text
(python html stripping in your own scratch dir). Hosts that work from here:
en.wikipedia.org (use `?action=raw`), fortune.com, techcrunch.com,
www.technologyreview.com, openai.com, www.anthropic.com, blogs.microsoft.com,
nvidianews.nvidia.com, arxiv.org, www.folklore.org, darioamodei.com; sometimes time.com,
www.npr.org, news.stanford.edu. Refused by the network, do not try and do not ask:
web.archive.org, reuters.com, apnews.com, theguardian.com, bbc.com, wired.com,
theverge.com, businessinsider.com, nytimes.com and most others. A page you did not open
is `fetched: false`, and its note says how you know of it (search excerpt, relay by
another outlet, Wikipedia citation). Never invent a URL: if you do not have the real
one, set `url` to "" and say so. Never write a quotation from memory.

## What to collect (aim: 55–70 events, 80+ sources, at least two-thirds opened)
- Dated events across the whole life: origins, education, the work itself (papers,
  products, companies, deals), institutional roles, money and control, public
  commitments and whether they were kept, conflicts, legal and regulatory matters with
  their OUTCOME or current status, the most recent year in detail (today is 2026-12-22).
- Each event: one claim, no more than the source says; `status` one of established /
  reported / self-reported / alleged / disputed; `legalOutcome` where relevant; a `note`
  with hedges and what was not opened.
- `quotes`: only verbatim text you saw on an opened page; note whether the page is the
  original or a relay.
- `lore`: stories commonly told about the person that the record complicates or does
  not support.
- `counterevidence`: facts that cut against the usual admiring account AND facts that
  cut against the usual critical account. Both, in earnest.
- `conflictingAccounts`: where sources disagree, each version with its source.
- `relationships`: documented ones only (teacher, partner, rival, successor, funder).
- `unknowns`: what you could not establish.

## Hard rules
- Separate the person from the institution: say whose act each act was.
- Allegations are allegations: who made them, where, the response, the status.
- Private life (family, health, relationships, religion, sexuality) only where the
  person has made it public themselves and it bears on the public record; never name
  private individuals; no rumours of any kind; nothing about espionage or hidden motives
  beyond what an official body has formally stated.
- Use Wikipedia as a finding aid; flag every event that rests on it alone.
- Do not use any paid API or service.
- Use your own scratch directory (given in your task) — the scratchpad root is shared.

## Final report (under 300 words)
Counts (events, sources, opened); the five things a portrait must not get wrong; the
main conflicts between accounts; what you could not open that matters most.
