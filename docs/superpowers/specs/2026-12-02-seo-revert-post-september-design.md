# SEO revert: post-September template changes — design

## Why

Search Console (analysed 2026-11-30): Spanish city pages lost ~75% impressions on 2026-10-25 and positions collapsed from 2026-11-14 (November core update). The September 21 – October 24 period is the baseline we want back. Several template changes shipped after the baseline (Oct 29 – Nov 7) made city pages more uniform (unique text hidden, identical blocks first) and diluted titles. They did not cause the drops measurably, but they move the pages the wrong way. This PR undoes them; everything else from that period stays.

Baseline commit: `8411939` (2026-10-19).

## Goals

1. City intro (the per-city text) visible again, rendered once, right after the hero.
2. Videos block back after the answer block, closed by default.
3. Intro heading carries "bodas"/"weddings" again.
4. City price FAQ answer leads with the per-city sentence (`location.faqVariants.price`).
5. City title and H1 back to the September format, with brand.
6. Bio visible again (no accordion).
7. No `Product` / `AggregateOffer` structured data.
8. No Proboda referral links on city pages; footer Proboda badge `rel="nofollow"`.

## Non-goals

- Price section, new video selection, breadcrumbs, duplicate fixes, testimonial fix, `sameAs` fixes: kept.
- Homepage bio link to proboda.es: kept followed.
- Proboda profile in `sameAs`: kept.
- Per-city `ProfessionalService` entity (own `@id`, city geo): existed at baseline, separate PR.
- Meta description with prices: kept.

## Anti-goals

- Reverting beyond the baseline (pre-September content).
- Touching the `homepage-decannibalize-cities` branch work.

## Approaches

- **Targeted revert per item (chosen):** restore the two components from their pre-change commits, edit data/schema lines. Smallest diff, keeps later good fixes.
- `git revert` of #44–#60: rejected, drags out good fixes (breadcrumbs, duplicate FAQ, testimonial honesty) and conflicts.
- Reset to `8411939`: rejected, loses everything since, including the price section and fixes.

## Decided

| Item | Value |
|---|---|
| City `<title>` | `Saxofonista en {city} para bodas \| Benito González Sax` |
| City H1 (`heroTitle`) | `Saxofonista para bodas en {city}` |
| ES city `introTitle` | `Saxofonista en directo para bodas en {city}` |
| EN city `introTitle` | `Live saxophone for weddings in {city}` (owner decision 2026-12-02: keep the city, avoid one identical heading on 17 pages) |
| `LandingAbout.astro` | file as of `e57ce0d` (visible once, pre-#60) |
| `LandingBio.astro` | file as of `8411939` |
| Section order | Hero, About, Bio, EventServices, Services, AnswerBlock, Videos, Repertoire, … |
| `LandingVideos` | no `open` attribute |
| Footer Proboda badge | `rel="nofollow"` |

## Left to the builder

Removing now-unused imports/vars; updating the CLAUDE.md line that calls the bio an accordion.

## Delivery

PR off `main`, not merged. Owner merges after the December core update finishes and notes the date.
