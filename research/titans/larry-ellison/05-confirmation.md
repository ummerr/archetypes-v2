# Larry Ellison — source-confirmation pass (stage 5)

Date of pass: 2026-12-22. Scope: all 73 records in `src/data/collections/titans/dossiers/larry-ellison.evidence.ts`, plus one read of the prose in `larry-ellison.ts`. Nothing under `src/` was edited.

## What could and could not be opened

Pages were fetched with `curl` and a generic browser User-Agent, then read as text.

| Host | Result |
|---|---|
| fortune.com | Opened (17 articles) |
| techcrunch.com | Opened (5 articles) |
| openai.com | Opened (1 page) |
| en.wikipedia.org | Opened as raw wikitext (about 30 articles). **Tertiary source.** |
| law.justia.com | **Not opened.** Returned HTTP 403 with a Cloudflare "Just a moment..." browser challenge on all three opinions (2003, 2023, 2025). No court opinion was read. |
| www.npr.org, www.cnbc.com | **Not opened.** HTTP 403 "Access Denied" from the sites' own edge. |
| www.axios.com | **Not opened.** HTTP 403 Cloudflare block. |
| www.civilbeat.org | **Not opened.** HTTP 429 (rate-limited) on six attempts spread over the session. |
| www.sec.gov | **Not opened.** HTTP 403 on the one attempt. |
| time.com | One attempt, HTTP 406. Not opened. |

WebFetch could not resolve any host in this session, so everything rests on `curl`. I did not try to get round the bot challenges. WebSearch was used only to find URLs on allowed hosts; nothing in this file rests on a search-result summary, and where a search summary suggested a fact I could not open, it is labelled as such.

Consequence for the priority list: **none of the legal records was checked against a court document or a regulator's document.** The two Delaware matters (e27, e50) and the SEC matter (e13) remain unread at source.

Verdict key: CONFIRMED-OPENED = every material element of the claim was seen on an opened page. PARTLY = the core was seen, but one or more material elements were not on any opened page (listed). CORRECTED = an opened page shows the claim or its note is wrong or missing a hedge. NOT-OPENED = no opened page supports the claim. CONTRADICTED = an opened page says the opposite (none found).

Short URL keys used in the table:

- WP-LE = https://en.wikipedia.org/wiki/Larry_Ellison
- WP-ORCL = https://en.wikipedia.org/wiki/Oracle_Corporation
- WP-LANAI = https://en.wikipedia.org/wiki/L%C4%81na%CA%BBi
- WP-WBD = https://en.wikipedia.org/wiki/Acquisition_of_Warner_Bros._Discovery_by_Paramount_Skydance
- WP-SKY = https://en.wikipedia.org/wiki/Skydance
- F-2020-12 = https://fortune.com/2020/12/15/oracle-larry-ellison-california-texas-hawaii/
- F-2026-11 = https://fortune.com/2026/11/23/oracle-cofounder-larry-ellison-fallen-from-top-10-richest-billionaires-cloud-company-stock-tanks-lost-10-9-billion/
- F-2026-02 = https://fortune.com/2026/02/03/oracle-debt-openai-stock-movement-key-risk-hyperscaler-market/
- TC-TL = https://techcrunch.com/2026/10/11/warner-bros-netflix-paramount-acquisition-timeline-wbd/
- TC-CLOSE = https://techcrunch.com/2026/10/06/paramount-closes-historic-warner-bros-merger-to-form-skydance/

## Table

### Priority 1 — legal proceedings, allegations, findings

| id | verdict | URL actually opened | What the page says that matters |
|---|---|---|---|
| e13 | NOT-OPENED | WP-ORCL and WP-LE opened; neither supports the claim | Both Wikipedia articles say only that Oracle restated earnings twice and settled class actions out of court. No opened page mentions an SEC charge in 1993, double-billing, a $100,000 penalty or a $24 million settlement. sec.gov returned 403. The claim stays search-snippet-only. |
| e24 | PARTLY | WP-ORCL ("Trashgate" section) | Confirms: in 2000 Oracle hired private investigators to look into organisations sympathetic to Microsoft; Oracle was accused of trying to buy trash from a janitor at the Association for Competitive Technology; Ellison publicly defended the hiring (the article has him calling it a "public service"); reports of a $1,200 offer to janitors. Not on the page: the firm's name (IGI), the date June 28, his statements that he had not known of IGI and that Oracle told it to act legally, the Washington-office detail, and the "no charges" note. Wikipedia's Terry Lenzner article (IGI's founder) was opened and does not mention the episode. |
| e25 | PARTLY | WP-LE | Says he sold nearly $1 billion of Oracle stock, the subject of a 2001 insider-trading suit. The month of the sales and the "about a month before the warning" timing are not on the page. |
| e27 | PARTLY | WP-LE only; the opinion at law.justia.com/cases/delaware/court-of-chancery/2003/200-2.html was **not** opened (403 challenge) | Wikipedia has one sentence: his donations to Stanford raised questions about the independence of two Stanford professors who evaluated the case for Oracle. That is consistent with the claim but is not the opinion. Not seen anywhere: Strine's name, the citation, the denial of the committee's motion, or the note's 2004 summary judgment and 2005 affirmance. The note's "NOT confirmed" caveat must stay. |
| e28 | PARTLY (source conflict) | WP-LE | Two passages. One: in 2005 he agreed to settle a four-year-old insider-trading suit by paying $100 million to charity in Oracle's name. The other: a court allowed him to donate $100 million "to his own charitable foundation" without admitting wrongdoing, and a California judge refused to let Oracle pay his legal fees of **$24 million**. The claim says $22 million in plaintiffs' fees. Discrepancies: $22m vs $24m; whose fees; "over five years" and San Mateo court approval not seen. No admission of wrongdoing is confirmed. |
| e29 | NOT-OPENED | none | No opened page mentions Philip Simon, the September 2000 email, the $1.022 billion figure or the 2002 email. Both cited sources (SFGate, CNN Money) are on blocked hosts. |
| e45 | CONFIRMED-OPENED | https://en.wikipedia.org/wiki/2013_America%27s_Cup | International jury found Oracle Team USA had placed bags of lead pellets in its 45-foot catamarans during the 2012 World Series warm-up events; three team members expelled (the article quotes the jury notice excluding Dirk de Ridder from the 34th Cup); $250,000 fine; a one-point penalty for each of the first two races it would otherwise have scored. The date (September 3) was not seen. Nothing on the page concerns Ellison personally. Wikipedia quoting the jury notice, not the notice itself. |
| e49 | PARTLY | https://fortune.com/2016/07/28/oracle-netsuite-merger/ ; https://en.wikipedia.org/wiki/NetSuite | Fortune: $109 per share, $9.3 billion in cash; Ellison owned 39.7% per NetSuite's April 2016 proxy. Wikipedia: Ellison and family owned about 47.4% at end-2014; both boards set up independent committees; T. Rowe said it would not tender; deadline extended to November 4; closed November 7, 2016. Not seen: the majority-of-unaffiliated-shares condition and the 53% tender figure. Note that WP-LE gives his stake as 35%. |
| e50 | NOT-OPENED | none (law.justia.com 2023 and 2025 opinions both 403) | Neither opinion was read. Wikipedia's NetSuite, Ellison and Catz articles were opened and none describes the derivative suit, the May 2023 judgment or the January 2025 affirmance. Every element of this record, including the holdings, still rests on search snippets and law-firm summaries. |
| e57 | CONFIRMED-OPENED | WP-LE | Says the Washington Post reported in May 2022 that Ellison took part in a conference call days after the 2020 election on strategies for challenging the vote; names Hannity, Graham, Sekulow and Bopp (described as an attorney for True the Vote); says the Post cited court documents and a participant. The date November 14 is not on the page. Nothing on the page says what Ellison said. Wikipedia's True the Vote article was opened and does not mention the call. |

### Priority 2 — Lānaʻi

| id | verdict | URL actually opened | What the page says that matters |
|---|---|---|---|
| e42 | PARTLY | WP-LANAI ; WP-LE ; F-2020-12 | WP-LANAI: in June 2012 Ellison bought Castle & Cooke's 98% of the island "for $300 million"; its citation is a Pacific Business News piece titled as confirming the amount (2016; not opened). WP-LE: the price "was reported to be between $500 million and $600 million". Fortune (2020): owns 98%. So "not disclosed" needs a hedge and the reported figures differ between two Wikipedia articles. "Two resorts", David Murdock as seller: Murdock/Castle & Cooke confirmed; number of resorts not seen (Fortune 2020 counts three hotels by then). PUC approval note not seen. |
| e43 | NOT-OPENED | none | No opened page describes residents' mood in 2012–14 or the wind-farm conflict. Civil Beat (429) and NPR (403) could not be opened. |
| e60 | PARTLY | WP-LE ("Lanai" subsection) ; F-2020-12 | Wikipedia summarises a 2022 Bloomberg feature: many residents both work for and rent from Ellison's companies; commercial tenants commonly on 30-day leases; some residential leases end with loss of employment; tensions over housing and access. Fortune (a 2020 Bloomberg wire story) calls him the island's main employer and owner of much of its housing, the main grocery store and the newspaper. Not seen: "more than 30" interviews, the quoted phrase, the dropped 150-unit development, the no-comment line, or the residents who defend his rights. The Bloomberg feature itself is on a blocked host. |
| e61 | NOT-OPENED | none (civilbeat.org returned 429 on every attempt) | The cited Civil Beat article was not read. A search-result summary mentioned 76 units and objections to rental-only housing, but that is not an opened page and is not relied on. |
| e54 | PARTLY (date conflict) | WP-LE ; WP-LANAI | WP-LE says he "funded a farming company called Sensei Ag" in **2017** and that a February 2025 Wall Street Journal report criticised it as failing its promises. WP-LANAI's citations include a 2018 Business Insider piece about a wellness company with David Agus. Not seen: six greenhouses, 20,000 sq ft, solar power, the Four Seasons operating arrangement. |
| e58 | CONFIRMED-OPENED | F-2020-12 | Oracle announced the Austin move on Friday (December 11); Ellison notified staff Monday (December 14) by memo that he had moved to Hawaii and would work from Lanai. Matters for the prose: WP-LE says that in **2023 he changed his primary residence from Lānaʻi to Manalapan, Florida** (Wikipedia only; its source not opened). |

### Priority 3 — events of 2025–26

| id | verdict | URL actually opened | What the page says that matters |
|---|---|---|---|
| e65 | CONFIRMED-OPENED | https://openai.com/index/announcing-the-stargate-project/ ; https://fortune.com/2026/06/25/larry-ellison-donald-trump-45-million-donation-stargate-tiktok-paramount/ | OpenAI (January 21, 2025): a new company that "intends to invest $500 billion over the next four years"; initial equity funders SoftBank, OpenAI, Oracle, MGX. Fortune: unveiled at the White House on January 21, 2025 with Ellison beside Trump, Altman and Son. |
| e66 | CONFIRMED-OPENED | WP-SKY ; WP-LE ; TC-TL | FCC approved July 24, 2025; merger completed August 7, 2025 (AP headline cited there: $8 billion). WP-LE: Ellison funded it through his family trust, which is the largest owner while David has operational control. TechCrunch: a $16 million CBS settlement preceded FCC approval. Not seen: the 2–1 FCC vote and the three senators' request in the note. |
| e67 | CONFIRMED-OPENED | https://fortune.com/2025/09/10/larry-ellison-elon-musk-oracle-stock-worlds-richest-person/ ; https://fortune.com/2025/09/16/oracle-openai-deal-ai-bubble-alarm-bells/ ; F-2026-11 | Stock jumped 36% on Wednesday September 10, 2025, its biggest one-day gain; $455 billion of remaining performance obligations, most reported to come from a $300 billion OpenAI deal; net worth $393 billion against Musk's $385 billion on Bloomberg's index; "briefly". The $328.33 close was not seen (Fortune later gives a $345 peak). |
| e68 | CONFIRMED-OPENED | https://fortune.com/2026/09/26/oracle-larry-ellison-ceo-pay/ ; WP-ORCL ; https://en.wikipedia.org/wiki/Safra_Catz | Magouyrk and Sicilia promoted to co-CEO in September 2025, succeeding Catz, who became executive vice chair; Ellison executive chairman and CTO. The day (22nd) was not seen. |
| e69 | CORRECTED | https://fortune.com/2025/07/16/larry-ellison-mark-zuckerberg-world-rich-list-oracle-ai/ ; https://fortune.com/2025/09/23/oracle-founder-larry-ellison-pledged-give-away-95-percent-of-393b-fortune-leadership-changes-mystery/ | Fortune (July 16, 2025) quotes the X post from that week: he was "amending my giving pledge and promising to do more", concentrating his resources on the Institute. So the date is mid-July 2025, and a text of the post is on record via Fortune. **No opened page says the post was deleted.** The note "The post itself was not located" should be updated. |
| e70 | CONFIRMED-OPENED | https://fortune.com/2025/12/22/larry-ellison-personal-guarantee-paramount-skydance-warner-bros-netflix-deal-son-david/ ; WP-WBD | Paramount announced on Monday December 22, 2025 an "irrevocable personal guarantee" by Larry Ellison of $40.4 billion of the equity financing and of any damages claims, plus an undertaking not to revoke the family trust; offer $30 per share against WBD's Netflix agreement. Wikipedia: hostile offer launched December 8, 2025. |
| e72 | PARTLY | TC-TL ; TC-CLOSE ; WP-WBD | TechCrunch: offer raised to $31 per share in February; valued at $111 billion (Wikipedia: $110.9 billion); Netflix declined to match on February 26; Paramount **said it would pay** the $2.8 billion breakup fee WBD owed Netflix. Not seen: the signing date of February 27, or that the fee was actually paid. Wikipedia's article gives the Netflix breakup fee Paramount offered to cover as $5.8 billion, which conflicts with TechCrunch; Fortune (Dec. 22, 2025) uses $5.8 billion for a different fee. Unresolved between the two. |
| e73 | CONFIRMED-OPENED | TC-CLOSE ; TC-TL ; WP-WBD ; WP-SKY | Completed October 6, 2026; DOJ approved in June; twelve state attorneys general sued July 13; settlement approved by the court (Wikipedia: September 30, 2026); combined company named Skydance, ticker SKYD; holdings include CBS and CNN. Detail missing from the claim: Wikipedia says David Ellison is chairman and CEO **with Ynon Kreiz as co-CEO**; TechCrunch also mentions a settlement with a writers' union. The cited Axios page itself was not opened (403). Still press and Wikipedia only; no filing or order seen. |
| e74 | PARTLY | https://fortune.com/2026/12/05/why-the-ultrawealthy-borrow-money-they-dont-need-inside-buy-borrow-die/ ; https://fortune.com/2025/12/09/kushner-ellison-paramount-apollo-billionaires-netflix-hostile-bid-warner/ | Fortune (December 5, 2026): 413 million Oracle shares pledged as collateral for personal loans as of September 21, per the latest proxy. Not seen: "about 36%", "346 million a year earlier", "317 million in 2021". A Bloomberg wire story on Fortune (December 9, 2025) says that as of September 2025 he had pledged about one-quarter of 1.16 billion shares, i.e. roughly 290 million, which does not sit easily with 346 million "a year earlier". The proxy on sec.gov returned 403. |
| e75 | PARTLY | F-2026-02 ; F-2026-11 ; https://fortune.com/2025/12/10/oracle-earnings-may-not-be-enough-to-assuage-debt-ai-deal-fears/ | February 3, 2026: Oracle expects to raise $45–50 billion in 2026 through debt and equity, priced $25 billion of bonds, carries roughly $100 billion of debt. November 23, 2026: shares about $102 after a 7.5% weekly fall, peak $345 in September 2025, down 47% year on year; Ellison out of Bloomberg's top ten, net worth $139 billion. Not seen: $125 billion long-term debt "by spring", fiscal 2026 capex of $55.7 billion, shares below $100 in early December. |

### Priority 4 — everything else

| id | verdict | URL actually opened | What the page says that matters |
|---|---|---|---|
| e1 | PARTLY | WP-LE | Born August 17, 1944, New York City; mother Florence Spellman. "Unmarried" and "19-year-old" are not in the article text read. |
| e2 | CONFIRMED-OPENED | WP-LE | Pneumonia at nine months; given to Spellman's aunt and uncle for adoption; raised in South Shore, Chicago; adoptive parents Lillian Spellman Ellison and Louis Ellison. |
| e3 | NOT-OPENED | WP-LE opened; does not state it | No opened page says when he learned he was adopted. |
| e4 | PARTLY | WP-LE | Says he found his adoptive father austere, unsupportive and often distant. The specific "never amount to anything" account is not on the page. |
| e5 | CONFIRMED-OPENED | WP-LE | Withdrew from Illinois without taking finals after his sophomore year because his adoptive mother had died; one term at the University of Chicago. |
| e6 | PARTLY | WP-LE | Moved to Berkeley after the Chicago term. Neither the year nor his age is stated; the article places the summer of 1966 in California before the Chicago term. |
| e8 | CONFIRMED-OPENED | WP-LE ; https://en.wikipedia.org/wiki/Bob_Miner ; https://en.wikipedia.org/wiki/Ed_Oates | Brief stint at Amdahl, then Ampex; a database for the CIA code-named "Oracle"; Miner was his supervisor at Ampex; Oates worked at Ampex. |
| e9 | PARTLY (accounts differ) | WP-ORCL ; WP-LE ; Bob_Miner (as above) ; https://fortune.com/2025/10/08/larry-ellison-technology-billionaire-media-mogul-family-david-ellison-artificial-intelligence-oracle-coding-cnn-tiktok-paramount-merger-deal/ | WP-ORCL: Ellison, Miner and Oates co-founded SDL on June 16, 1977 in Santa Clara. WP-LE: $2,000 invested, $1,200 of it Ellison's. But WP-LE and the Miner article both say Miner founded SDL (the Miner article: with Oates and Bruce Scott) and that Ellison joined "several months later". Fortune: Ellison co-founded SDL in 1977 with $2,000. |
| e10 | CONFIRMED-OPENED | WP-LE ; WP-ORCL | Inspired by Codd's 1970 paper; sought compatibility with IBM's System R; WP-ORCL calls the CIA Oracle's first customer. |
| e11 | PARTLY | WP-LE ; WP-ORCL | 1990 layoff of about 400 people, 10% of "its workforce" (the claim says U.S. workforce). Date, first quarterly loss and the two share prices not seen. |
| e12 | PARTLY | WP-LE ; WP-ORCL | Restated earnings twice after booking future licence sales early. The fiscal 1991 loss and revenue figures not seen. |
| e14 | CONFIRMED-OPENED | WP-ORCL ; https://en.wikipedia.org/wiki/Raymond_J._Lane_II | Henley CFO 1991–2004; Henley and Lane hired after the crisis; Lane named president and COO in 1996. The 1992 hire year is consistent with the Lane article but not stated outright in the text read. |
| e15 | PARTLY | Raymond_J._Lane_II (as above) | Lane "suddenly left" in mid-2000. The date June 30, continued board service and "gave no reason" not seen. |
| e16 | PARTLY | WP-LE (bibliography) | Lists Mike Wilson's book with the subtitle giving the punchline, original year 1997. "Unauthorized" and the joke's origin are not on the page. |
| e17 | NOT-OPENED | none | No opened page mentions the saying or Southwick's book. |
| e18 | NOT-OPENED | WP-LE and https://en.wikipedia.org/wiki/Gil_Amelio opened; neither covers it | WP-LE says only that he became an Apple director in 1997 after Jobs returned and resigned in 2002. The takeover exploration and the April 29, 1997 statement were not seen. |
| e20 | CONFIRMED-OPENED | https://en.wikipedia.org/wiki/1998_Sydney_to_Hobart_Yacht_Race | Sayonara, owned and skippered by Ellison with Lachlan Murdoch in the crew, took line honours; six lives and five yachts lost in the storm of December 27–28; 115 started, 44 finished. Sayonara's finishing date was not checked (the record is dated December 27, the storm date). The coroner note was not checked. |
| e21 | NOT-OPENED | 1998 race article opened; does not cover it | Nothing on the page about the press conference or his remarks. |
| e22 | PARTLY | https://en.wikipedia.org/wiki/Salesforce ; https://en.wikipedia.org/wiki/Marc_Benioff ; https://techcrunch.com/2013/06/29/why-oracle-and-salesforce-once-bitter-rivals-are-now-on-cloud-nine | Ellison was one of Salesforce's earliest investors; Benioff worked at Oracle for 13 years. The $2 million figure and the board seat not seen. |
| e23 | NOT-OPENED | none | No opened page describes his leaving the Salesforce board. |
| e26 | PARTLY | WP-LE | After September 11 he offered to donate software for a national identification database and ID cards. The December 2001 statement not seen. |
| e30 | PARTLY | https://en.wikipedia.org/wiki/PeopleSoft | PeopleSoft's 2003 merger with JD Edwards and Oracle's hostile bid are covered. The June 6 date and the $5.1 billion figure not seen. |
| e31 | CONFIRMED-OPENED | WP-LE | Married Melanie Craft on December 18, 2003 at Woodside; Jobs was the wedding photographer. Wikipedia calls her a romance novelist. |
| e32 | PARTLY | PeopleSoft (as above) | DOJ sued to block; in September 2004 a federal judge rejected the suit. Judge Walker's name and the exact dates not seen. |
| e34 | PARTLY | PeopleSoft (as above) | December 2004 definitive agreement at about $10.3 billion. The $26.50 price and the January 2005 closing not seen directly. |
| e35 | PARTLY | https://en.wikipedia.org/wiki/Sun_Microsystems ; WP-ORCL ; WP-LE | Sun: $7.4 billion, completed January 27, 2010 (WP-LE instead says January 21). WP-ORCL lists Siebel under 2006 and BEA under 2008. The Siebel and BEA prices and the BEA date not seen. |
| e36 | PARTLY | WP-LE | An estimated $200 million Woodside estate in feudal-Japanese style with a man-made 2.3-acre lake, dated 2004. The 23 acres, 1995 purchase, $12 million, building count and the lower cost range not seen. |
| e37 | CONFIRMED-OPENED | WP-LE | June 2006: would not honour a $115 million pledge to Harvard because of Summers's departure (an Oracle spokesman is quoted). The note about Harvard-side doubts not seen. |
| e38 | PARTLY | https://en.wikipedia.org/wiki/Ellison_Medical_Foundation ; Fortune 2025-09-23 (as e69) | Formed 1997; in 2013 stopped accepting new applications. "More than 600 scholars" not seen. |
| e39 | CONFIRMED-OPENED | https://en.wikipedia.org/wiki/2010_America%27s_Cup ; WP-LE | Won 2–0 on February 14, 2010 in Valencia with USA 17 after litigation with Alinghi's side. Wikipedia words it as the Cup returning to the U.S. for the first time since 1995; the last American win was 1992, so the claim's wording holds. |
| e40 | PARTLY | Fortune 2025-07-16 and 2025-09-23 (as e69) ; WP-LE | Signed in 2010, pledging about 95%. His letter's statement about a trust was not seen (givingpledge.org blocked). |
| e41 | PARTLY | TechCrunch 2013-06-29 (as e22) | Oracle cancelled Benioff's OpenWorld keynote at the last minute in 2011. The restaurant and Ellison speaking at Jobs's memorial not seen. |
| e44 | NOT-OPENED | none | No opened page mentions the 2013 exhibition. |
| e46 | CONFIRMED-OPENED | 2013 America's Cup (as e45) ; WP-LE | Won 9–8 on September 25, 2013 after trailing 1–8. |
| e47 | CONFIRMED-OPENED | WP-LE ; Safra_Catz (as e68) | September 18, 2014: Hurd and Catz became CEOs; Ellison executive chairman and CTO. "Reporting to the board" not seen. The cited NPR page was not opened (403). |
| e48 | PARTLY | https://fortune.com/2016/05/12/larry-ellison-cancer-donation/ | $200 million announced May 11, 2016 at a USC gala for a cancer research centre. The May 13 commencement address not seen. |
| e51 | PARTLY | https://en.wikipedia.org/wiki/2017_America%27s_Cup ; https://en.wikipedia.org/wiki/Oracle_Team_USA | Held June 17–26, 2017; Oracle lost to Emirates Team New Zealand. The 7–1 score was not located in the text read. |
| e52 | CONFIRMED-OPENED | https://en.wikipedia.org/wiki/SailGP ; WP-LE | Founded 2018 by Ellison and Coutts (a Yachting World piece of October 4, 2018 is cited); Ellison funded five years; first season 2019. |
| e53 | PARTLY | WP-LE ; https://en.wikipedia.org/wiki/Kathleen_Wilson-Thompson | Joined Tesla's board in late December 2018 with Wilson-Thompson as new independent directors (Tesla 8-K of December 28, 2018 cited); had bought 3 million shares earlier that year. The SEC-settlement link, "$1 billion" and "close friend" not seen. |
| e55 | PARTLY | https://fortune.com/2019/08/08/annapurna-megan-ellison-bankruptcy-chapter-11-rumors/ ; https://en.wikipedia.org/wiki/Megan_Ellison | Fortune (August 8, 2019): reports that Annapurna had burned through most of a $350 million credit facility and had defaulted or was about to; the Ellison family was negotiating to restructure its bank deals; Chapter 11 preparations reported. Megan Ellison founded it in 2011. Not seen: that Larry Ellison was negotiating to buy out lenders at a discount, that he financed the company, or the late-August completion. |
| e56 | CORRECTED | https://fortune.com/2020/02/20/oracle-walkout-larry-ellison-trump-fundraiser/ ; WP-LE | Fortune: fundraiser held Wednesday February 19 at Ellison's home in Rancho Mirage; **about 300** employees took part the next day; petition had more than **8,000** signatures but was open to the public. WP-LE: he "allowed" the fundraiser at his estate "but Ellison was not present". The claim's "hosted" omits that, and "several thousand signatures" omits that anyone could sign. |
| e59 | PARTLY | https://fortune.com/2022/09/30/elon-musk-twitter-trial-text-messages-jack-dorsey-larry-ellison-joe-rogan ; https://en.wikipedia.org/wiki/Acquisition_of_Twitter_by_Elon_Musk | Fortune: Musk texted April 20; Ellison answered "of course" and offered "whatever you recommend"; Musk suggested $2 billion or more; Ellison settled on $1 billion. Fortune does not reproduce the words "a billion", so the first half of the claim's quotation is not confirmed. |
| e62 | PARTLY | WP-LE ; Fortune 2026-06-25 (as e65) | Wikipedia: gave $15 million to Opportunity Matters Fund in January 2022. Fortune: backed Tim Scott in the 2024 race. Not seen: "largest donor", "$30 million", attendance at the May 22, 2023 launch, "mentor". The cited CNBC page was not opened (403). |
| e63 | CONFIRMED-OPENED | https://fortune.com/2024/09/17/oracle-larry-ellison-surveillance-state-police-ai/ | Remarks at Oracle's Financial Analyst Meeting the previous week: citizens on their best behaviour because everything is recorded and reported; every police officer supervised by AI. Body cameras are mentioned; the list of doorbells, cars and drones was not seen in this article. |
| e64 | PARTLY | Fortune 2025-09-23 (as e69) | EIT at the University of Oxford with a campus worth about $1.3 billion. The December 3, 2024 alliance, and the October 2025 £890 million expansion, were not seen. |
| e101 | PARTLY | WP-LE (bibliography) | Lists Softwar by Symonds and Ellison, cited in a 2004 Simon & Schuster edition. Ellison's running footnotes are not described on the page; the page's year is 2004, not 2003. |
| e102 | CONFIRMED-OPENED | https://fortune.com/2009/09/10/the-enforcer-who-is-oracles-safra-catz ; Safra_Catz ; WP-ORCL | Joined April 1999; joint CEO from September 2014; sole CEO after Hurd's death in 2019; executive vice chair since September 2025. Henley: CFO 1991–2004, chairman 2004–2014, vice chairman since. |

## Counts

| verdict | n |
|---|---|
| CONFIRMED-OPENED | 23 |
| CORRECTED | 2 |
| PARTLY | 37 |
| NOT-OPENED | 11 |
| CONTRADICTED | 0 |
| total | 73 |

## Corrections required

Proposed replacement text. Items 1–2 are corrections; 3–9 are hedges where an opened page conflicts with, or fails to support, part of the claim.

1. **e56 claim** → "A fundraiser for President Trump's re-election was held on February 19, 2020 at Ellison's estate in Rancho Mirage, California; Ellison is reported not to have attended. About 300 Oracle employees staged a work stoppage in protest the next day, and an online petition that was open to the public gathered more than 8,000 signatures."
   **e56 note** (new) → "Attendance figure and petition count from Bloomberg via Fortune. That Ellison was absent is from Wikipedia's summary; its underlying source was not opened."

2. **e69 date** → "2025-07". **e69 claim** → "In a post on X in mid-July 2025, Ellison wrote that he was 'amending' his 2010 giving pledge and would concentrate his resources on the Ellison Institute of Technology."
   **e69 note** → "Text as quoted by Fortune, July 16, 2025; the post itself was not opened. An earlier draft said the post was later deleted; no page opened in the confirmation pass says so."

3. **e42 claim** → "Ellison bought Castle & Cooke's holdings on the Hawaiian island of Lānaʻi — about 98% of the island — from David Murdock; the price was not announced at the time and has since been reported as about $300 million."
   **e42 note** (append) → "Reported figures differ: Wikipedia's Lānaʻi article states $300 million, citing a 2016 Pacific Business News report (not opened); Wikipedia's Ellison article gives a reported range of $500–600 million."

4. **e28 note** (append) → "Sources differ on the fee figure and its nature: Wikipedia gives $24 million and says a California judge refused to let Oracle pay Ellison's legal fees; it also describes the $100 million in one place as going to charity in Oracle's name and in another as going to his own foundation. Neither the settlement nor the court order was opened."

5. **e9 note** (new) → "Accounts differ. Wikipedia's Oracle article names Ellison, Miner and Oates as co-founders on June 16, 1977; Wikipedia's Ellison and Miner articles say Miner founded the company (with Oates and Bruce Scott) and that Ellison joined some months later."

6. **e72 claim** → replace "Paramount paid Netflix's $2.8 billion termination fee" with "Paramount agreed to cover the $2.8 billion termination fee owed to Netflix". **e72 note** (new) → "Signing date not confirmed on an opened page. TechCrunch gives the fee as $2.8 billion; Wikipedia's article gives $5.8 billion."

7. **e74 claim** → "Oracle's 2026 proxy statement, as reported by Fortune, disclosed that Ellison had pledged 413 million Oracle shares as collateral for personal loans as of September 21, 2026."
   **e74 note** (new) → "The proxy was not opened. The percentage and the comparisons with earlier years (346 million a year earlier; 317 million in 2021) were not found on any opened page; a Bloomberg report carried by Fortune in December 2025 put the pledge at about a quarter of roughly 1.16 billion shares as of September 2025, which is lower than 346 million."

8. **e75 claim** → "Oracle financed its AI data-centre build-out with large amounts of new debt and equity during 2026: in February it said it expected to raise $45–50 billion that year and priced $25 billion of bonds, when Fortune put its debt at roughly $100 billion. Its shares fell to about $102 by late November 2026, against a peak of $345 in September 2025, and Ellison dropped out of the top ten on Bloomberg's wealth index."
   **e75 note** → "From Fortune, February 3 and November 23, 2026. Figures in an earlier draft (about $125 billion of long-term debt, $55.7 billion of capital expenditure, shares below $100 in December) were not found on any opened page. Not checked against Oracle's filings."

9. **e73 note** → "From TechCrunch and Wikipedia; the Axios article cited was not opened, and no filing or court order was seen. Wikipedia dates court approval of the states' settlement to September 30, 2026, and says David Ellison leads the company with Ynon Kreiz as co-chief executive."

Smaller note changes:

- **e58 note** (new) → "Wikipedia says he changed his primary residence from Lānaʻi to Manalapan, Florida, in 2023; its source was not opened."
- **e54 note** (new) → "Wikipedia's Ellison article dates his funding of the farming company (Sensei Ag) to 2017 and cites a February 2025 Wall Street Journal report critical of it."
- **e11 claim**: Wikipedia has 10% of "its workforce", not of the U.S. workforce; the original UPI report was not opened. Leave, but do not treat the "U.S." qualifier as confirmed.
- **e27 note**: keep the existing "NOT confirmed" caveat word for word. The opinion was not opened in this pass either.
- **e50 note**: keep "the opinions were not opened". Still true.

## Wikipedia-only

For these ids the only page opened was Wikipedia, a tertiary source that can be wrong, out of date or internally inconsistent (see e9, e28, e42, e72). They should not be described as confirmed at source.

- Verdict CONFIRMED-OPENED but Wikipedia only: e2, e5, e8, e10, e14, e20, e31, e37, e39, e45, e46, e47, e52, e57
- Verdict PARTLY and Wikipedia only: e1, e4, e6, e11, e12, e15, e16, e24, e25, e26, e27, e28, e30, e32, e34, e35, e36, e51, e53, e54
- Mixed, with the element that matters resting on Wikipedia alone: e42 (price), e60 (the Bloomberg feature's content), e62 (the $15 million gift), e66 (FCC date, trust as largest owner), e73 (court-approval date, co-CEO), e56 (that he did not attend)

Of the ten priority-1 legal records, six (e24, e25, e27, e28, e45, e57) have Wikipedia as their only opened support, three (e13, e29, e50) have none, and one (e49) has Fortune plus Wikipedia.

## Prose issues

Sentences in `larry-ellison.ts` that an opened page contradicts or undercuts. None is contradicted outright by a primary source; each is listed with the page concerned.

1. Opening: "The price was never disclosed." — Wikipedia's Lānaʻi article states a price of $300 million and cites a 2016 report as confirming it. Suggested: "The price was not announced; it has since been reported as about $300 million."
2. Act 6: "In February 2020 he hosted a fundraiser for a sitting president; several hundred Oracle employees stopped work in protest." — Fortune has about 300 employees; Wikipedia says the event was at his estate but that he was not present. Suggested: "In February 2020 a fundraiser for a sitting president was held at his California estate, reportedly without him present; about three hundred Oracle employees stopped work in protest."
3. Act 6: "…up from 317 million in 2021…" and Cost: "the pledged shares a quarter-century later were at their highest disclosed level." — Only the 413 million figure was confirmed (Fortune). The comparison years were not found, and one opened report implies a lower figure for 2025 than the ledger's. Both phrases are unsupported until the proxy is read.
4. Act 6: "Press reports … put Oracle's long-term debt above a hundred billion dollars that year" — Fortune (February 2026) says "roughly $100 billion in debt" with plans to add up to $50 billion. "About" or "around" a hundred billion matches the page better than "above".
5. Act 6: "…leaving a company led by his son that owns CBS and CNN." — Wikipedia says David Ellison is chairman and CEO with a co-CEO, Ynon Kreiz. Not wrong, but incomplete.
6. Person: "was later reported to have said he was amending it" — supported, and stronger than the prose implies: Fortune quotes the post. The ledger's "since deleted" is the unsupported part; the prose does not repeat it.
7. Mirrors (Prospero): "Ellison moved to his, and past eighty was adding commitments…" — Wikipedia says he moved his primary residence to Florida in 2023. If that is right, "moved to his" describes 2020–23 only, and the contrast with Prospero leaving the island is weakened. Wikipedia only.
8. Act 2: "In June 1977 the three founded Software Development Laboratories" — Wikipedia's Ellison and Miner articles say Miner founded it and Ellison joined months later; Wikipedia's Oracle article and Fortune say he co-founded it. A hedge ("by the company's account") would cover both.
9. Act 4: "by agreeing to pay a hundred million dollars to charity in Oracle's name" — one Wikipedia passage agrees; another says the money went to his own charitable foundation. Not resolved.
10. Shadow (KWML limits) and Cost: residents "supported the company's rental housing in public testimony, and county and state bodies approved it" — rests on e61, which was not opened in this pass either.
11. `verification.note`: says no page could be opened. After this pass that is no longer accurate for the Fortune, TechCrunch, OpenAI and Wikipedia material, but it remains accurate for every court opinion, filing, and the Bloomberg, Civil Beat, NPR, CNBC and Axios articles.
