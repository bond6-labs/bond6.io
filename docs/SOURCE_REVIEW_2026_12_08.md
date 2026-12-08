# Source review — 8 December 2026

This review evaluated the 15 named feeds in the user's consolidated list with
Bond6's bounded feed reader and selection rules. Results are a single local
network sample, not a guarantee of Cloudflare availability, rights, future
quality or publication frequency. Qualifying item counts below are not unique
daily production rates. Verify feeds again from production after deployment.

## Added to the live catalogue

- **99% Invisible** — official podcast feed: 40 items read, one currently
  qualifying cultural item. Slow cadence; 99PI's own site advertises RSS.
- **RogerEbert.com** — film criticism feed: 10 read, five qualifying items.
  The feed is broader than criticism of creative work, so item gates remain.

## Retained for manual candidate review

These feeds must not be automatically promoted on raw polling metrics alone.

| Source | Sample / unresolved concern |
| --- | --- |
| This American Life | 16 read; one qualifying item. Human interest fits, but repeat episodes and news/politics need review. |
| Works in Progress | 20 read; four qualifying items included a call for submissions. Filter prompts and broad non-cultural material. |
| Transformer | 20 read; two qualifying items. Policy-heavy coverage needs relevance review. |
| The Sequence | 20 read; one qualifying item. Roundups and technical summaries need review. |
| LangChain Blog | 40 read; no qualifying items. Vendor marketing and narrow technical content need assessment. |
| Practical AI | 40 read; one qualifying item. Podcast metadata and substantive human relevance need review. |
| The AI Daily Brief | 40 read; no qualifying items under current gates. Review podcast excerpts and editorial relevance. |
| The Intrinsic Perspective | 20 read; no qualifying items. Review whether selected essays qualify and which posts are available. |
| 卜世 | 10 read, nine with usable metadata; none passed the current gates. Investigate personal-essay signals without weakening the Human lane. |
| China AI Record | 40 read, four with usable descriptions, none passed. Short record format and whether articles are Simplified Chinese need review. |

Reference-only, not polled or published: **Psyche** (its published terms limit
RSS use to personal noncommercial use; clarify permission for this site),
**Don't Worry About the Vase**, and **Dwarkesh Podcast** (both exceeded the
existing 1 MB response limit; look for smaller official feeds rather than
raising that limit indiscriminately).

The user's other 29 named sources are not rejected. Several are already in our
catalogue (including Quanta); the pasted list gives no verified feed addresses
for the rest. Preserve their names for future research: The New Yorker, The
Atlantic, The New York Review of Books, Harper's Magazine, Engelsberg Ideas,
Dissent, Astral Codex Ten, LessWrong, Overcoming Bias, ChinaTalk, Noahpinion,
The Pragmatic Engineer, Book Riot, 知識分子, 美团技术团队, 科技報橘, unwire.hk,
遠見雜誌, 泛科學 PanSci, The New Atlantis, AIHOT, 轉角國際, 果殼網·科學人,
知乎日報, 阮一峰的网络日志, 菜市場政治學, Future of Life Institute,
agents-radar, BBC 中文網, 香港 01, 澎湃精選, 風傳媒, 研之有物, 一位图书管理猿.
The input's summary counts and its list of names do not match; names are kept
as supplied rather than silently dropping any to force a count.

## Existing sources

Production observations covered roughly 20 days at review time, not a full
30-day history. Platformer had 439 checks and 166 usable parsed items, but no
accepted items. Hugging Face (88 checks, 920 raw), 量子位 (83 checks, 450 raw)
and AIGC Weekly (39 checks, 1,560 raw) recorded no usable excerpts or accepted
items. Repeated raw items are counted on repeated polls; these are not counts
of distinct articles. Move these four to daily watch without deleting their
history or labelling them poor-quality; investigate feeds and excerpt parsing.

Quanta and 故事FM also had no accepted items in this limited window, but are
valuable, and the latter had intermittent errors and no usable excerpts. Keep
them for follow-up rather than claiming they are permanently stale. Paused
sources are already not polled; do not erase them solely because of failures.

The code's projected catalogue cadence after changes is bounded by the
existing scheduler-budget test. Actual scheduling and source freshness should
be observed after deployment; an estimate is not a Cloudflare usage guarantee.
