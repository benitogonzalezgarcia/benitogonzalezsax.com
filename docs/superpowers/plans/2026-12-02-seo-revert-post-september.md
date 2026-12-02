# SEO revert post-September Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Undo the post-baseline template changes that made city pages more uniform, plus Product schema and Proboda city links.

**Architecture:** Restore two components from earlier commits, edit data/schema lines in place. No new files in `src/`.

**Tech Stack:** Astro 5 static site, TypeScript data files, Tailwind.

**Spec:** `docs/superpowers/specs/2026-12-02-seo-revert-post-september-design.md`

## Global Constraints

- Work in worktree `../Benitogonzalezsax.com-seo-revert`, branch `seo/revert-post-september-template`, base `origin/main`.
- UI strings stay in Spanish/English as in source; no hardcoded contact details (`BUSINESS` only).
- No test framework: the check is `npm run build` + the dist assertions below.
- `node_modules` in the worktree is a junction to the main checkout: before removing the worktree run `cmd /c rmdir node_modules` inside it, never `rm -rf`.

## Review Focus

1. Hash links `#propuesta` / `#videos` from nav and hero CTA still scroll/open — About is a plain `<section id="propuesta">`, Videos a `<details id="videos">`. Checked in Task 1 Step 3.
2. Homepage keeps its own `introTitle`/hero (only city builders change). Checked in Task 2 Step 3.
3. English city pages still build after `introTitle` change and keep their title. Checked in Task 2 Step 3.
4. Homepage bio link to proboda.es still present and followed. Checked in Task 3 Step 3.
5. No other `Product` JSON-LD left on any page (homepage included). Checked in Task 3 Step 3.

---

### Task 1: Visible intro and bio, videos back in place

**Files:**
- Modify: `src/components/parts/LandingAbout.astro` (restore from `e57ce0d`)
- Modify: `src/components/parts/LandingBio.astro` (restore from `8411939`)
- Modify: `src/components/parts/LandingVideos.astro:21` (drop `open`)
- Modify: `src/components/pages/WeddingLandingPage.astro:26-33` (order)
- Modify: `CLAUDE.md` (bio line)

- [ ] **Step 1: Restore components**

Run: `git checkout e57ce0d -- src/components/parts/LandingAbout.astro && git checkout 8411939 -- src/components/parts/LandingBio.astro`

- [ ] **Step 2: Edit order and Videos**

`WeddingLandingPage.astro`: remove `<LandingVideos page={page} />` after the hero; insert it after `<LandingAnswerBlock page={page} />`. `LandingVideos.astro`: remove the trailing `open` from `<LandingAccordionSection ...>`. `CLAUDE.md`: replace "`LandingBio` ("Sobre el músico") is an accordion like the rest." with "`LandingBio` ("Sobre el músico") is an always-visible section."

- [ ] **Step 3: Build and assert**

Run: `npm run build` → exit 0. Then:

```bash
python -I - <<'EOF'
import re
h=open('dist/saxofonista-para-bodas-en-madrid/index.html',encoding='utf-8').read()
i=h.index('id="propuesta"'); v=h.index('id="videos"')
assert h[:i].rfind('<details')<h[:i].rfind('<section'), 'propuesta must be a plain section'
assert i<v, 'about before videos'
assert not re.search(r'<details[^>]*id="videos"[^>]*\sopen', h), 'videos closed'
print('task1 ok')
EOF
```
Expected: `task1 ok`.

- [ ] **Step 4: Commit** — `git commit -am "Show city intro and bio again, move videos back after answers"`

### Task 2: Titles, H1, intro heading, price FAQ

**Files:**
- Modify: `src/data/landingPages.ts:1189-1215` (`buildCityPageData`), `:597` (`priceAnswer`)
- Modify: `src/data/landingPagesEn.ts:827`

- [ ] **Step 1: Edit `buildCityPageData`**

Delete `titleSuffix` and the fallback `title` chain; set `title: \`Saxofonista en ${location.city} para bodas | Benito González Sax\``, `heroTitle: \`Saxofonista para bodas en ${location.city}\``, `introTitle: \`Saxofonista en directo para bodas en ${location.city}\``. Remove `min`/`priceRange` only if nothing else uses them.

- [ ] **Step 2: Edit price FAQ and EN intro**

`priceAnswer` starts with `${location.faqVariants.price} ` then the existing text. `landingPagesEn.ts` city `introTitle` = `Live saxophone for weddings in ${place}`.

- [ ] **Step 3: Build and assert**

Run: `npm run build` → exit 0. Then:

```bash
python -I - <<'EOF'
import re,html
g=lambda p:open(p,encoding='utf-8').read()
m=g('dist/saxofonista-para-bodas-en-madrid/index.html')
t=lambda h:html.unescape(re.search(r'<title>(.*?)</title>',h,re.S).group(1))
assert t(m)=='Saxofonista en Madrid para bodas | Benito González Sax', t(m)
assert 'Saxofonista para bodas en Madrid' in html.unescape(re.sub('<[^>]+>','',re.search(r'<h1[^>]*>(.*?)</h1>',m,re.S).group(1)))
assert 'SAXOFONISTA EN DIRECTO PARA BODAS EN MADRID' in m.upper()
home=g('dist/index.html'); assert 'Saxo para bodas para momentos' in home
en=g('dist/en/saxophonist-madrid/index.html'); assert 'Live saxophone for weddings in Madrid' in en
print('task2 ok')
EOF
```
Expected: `task2 ok`. Also eyeball Madrid's price FAQ answer starts with its own sentence.

- [ ] **Step 4: Commit** — `git commit -am "Restore September city titles, H1 and intro heading; lead price FAQ with city text"`

### Task 3: Drop Product schema and Proboda city links, nofollow footer badge

**Files:**
- Modify: `src/lib/schemas.ts:3,6,178-198` (delete Product block + unused imports)
- Modify: `src/data/landingPages.ts:1-2,124-133,1166-1186,1279` (delete `ProbodaReferral`, `probodaReferral`, `probodaReferralCopy`, `buildProbodaReferral`; drop `PROBODA_URL`/`slugify` imports if unused)
- Modify: `src/components/parts/LandingContact.astro:130-132` (delete referral render)
- Modify: `src/components/parts/Footer.astro:50` (add `rel="nofollow"`)

- [ ] **Step 1: Delete code listed above; add `rel="nofollow"` to the Proboda badge `<a>`**

- [ ] **Step 2: Build and assert**

Run: `npm run build` → exit 0. Then:

```bash
python -I - <<'EOF'
import re,glob
for p in glob.glob('dist/**/index.html',recursive=True):
    h=open(p,encoding='utf-8').read()
    assert '"@type":"Product"' not in h.replace(' ',''), p
    if 'saxofonista-para-bodas-en-' in p:
        assert 'proboda.es/saxofonista-para-bodas/' not in h, p
    for a in re.findall(r'<a\b[^>]*href="https://proboda\.es/profesional/[^"]*"[^>]*>',h):
        assert 'nofollow' in a, p
home=open('dist/index.html',encoding='utf-8').read()
assert re.search(r'<a\b[^>]*href="https://proboda\.es"(?![^>]*nofollow)[^>]*>proboda\.es</a>',home), 'home bio link followed'
print('task3 ok')
EOF
```
Expected: `task3 ok`.

- [ ] **Step 3: Commit** — `git commit -am "Remove Product schema and Proboda city referral links; nofollow footer badge"`

### Task 4: PR

- [ ] **Step 1:** `git push -u origin seo/revert-post-september-template`
- [ ] **Step 2:** `gh pr create --base main` with title "Revert post-September city template changes (SEO)" and body summarising the spec's goals, non-goals, and "Do not merge before the December core update finishes." Do not merge.
