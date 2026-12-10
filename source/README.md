# Source for the Managerial Economics study guide

This folder holds the source and tests for `guide.html`, Christopher's interactive study guide for the UCLA Managerial Economics final. The final is open book and is on Saturday, Dec 12, 2026. `guide.html` at the repo root is the built page that GitHub Pages serves at https://christj12.github.io/managerial-economics-quiz/guide.html. Edit the source here, rebuild, and copy the result to the root.

## Hard rules

1. Calculators show calculations and numbers only. Never add verdicts, recommendations, or classifications, such as "operate / shut down", "better option", "elastic / inelastic", "Nash: yes", or a High/Low tag. Don't add shading or marks that point at an answer. The professor reviews the site, and answer-giving output could get the guide banned from the exam. Course rule text in the guide content, such as a formula box that states "Operate if P ≥ AVC", is course content and stays.
2. Keep scope tight. Change what Christopher asked for. Don't turn one example into broad changes he didn't request. He has said you don't need his approval for every small call, but the change still has to be the one he asked for.
3. Keep the UI clean and minimal. Put the main thing front and center, tuck secondary controls behind one small control, and avoid duplicate buttons, oversized controls, and extra info lines.
4. Mac desktop in Chrome and Safari comes first. Mobile only needs to not break.
5. `guide_html/content/module{1..5}.md` is course content written by UCLA Buddy. Edit it sparingly.
6. Keep the existing content, the synonym search, and the demand-form toggles (`Q = a − bP` and `P = a − bQ`) unless Christopher asks to change them.

## Where the files are

| Path | What it is |
|---|---|
| `guide_html/build_guide.py` | Builds `guide_html/guide.html` from the flyers, the content notes, the assets, and the calculators. |
| `guide_html/guide_data.py` | Formula and definition boxes, widget placement, `SYNONYMS`, `MODULE_TOPICS` (the M1 to M5 nav subtitles), `FINDER` (the Exam question finder), and `TERMS` plus `TERM_NOTATION` (the term index and notation like `dTR/dQ`). |
| `guide_html/merge_calc.py` | Pulls the calculator cards, CSS, and JS from `../calc` into the guide as the Calculators view. |
| `guide_html/tex.py` | Turns the LaTeX in the content into HTML, including stacked fractions. |
| `guide_html/assets/` | `template.html` (page shell), `guide.css`, `guide.js` (focus panel), `views.js` (Guide / Calculators toggle and hash routing), `search.js`, `widgets.js` (interactive guide widgets). |
| `guide_html/content/module{1..5}.md` | UCLA Buddy's course notes. Each `## <flyer heading>` block is slotted into the matching card. `## New: ...` adds an extra card. |
| `guide_html/DESIGN_cards.md` | Designer's spec for the collapsed card grid and the focus panel. |
| `guide_html/qa/*.js` | Playwright tests and screenshot scripts for the merged guide. |
| `flyer/module1-5.html` | The five Module flyers. They are the base content of the guide cards. |
| `fonts/` | Source Sans 3 and Fraunces, subset and embedded by the build so the page works offline. |
| `calc/build_calc.py` | Defines the 40 calculator cards. Its `COURSE` dict maps each card to the course calculation types (C#) it solves. |
| `calc/calc_logic.js`, `calc/calc_ui.js` | One compute function per calculator, and the wiring from inputs to outputs, including Clear and the example badge. |
| `calc/assets/` | `calc.css`, and `guide.shared.css` (a copy of the guide look made by `sync_css.py`). |
| `calc/anchors.json`, `calc/ANCHORS.md` | Which guide sections link to which calculator. `build_calc.py` rewrites `anchors.json`. |
| `calc/course_calculations.md` | UCLA Buddy's catalog of the 46 course calculation types (C1 to C46). |
| `calc/coverage.py`, `calc/coverage.md` | Maps each course calculation type to a calculator. `coverage.py --check` fails if a type has no card, example, or anchor. |
| `calc/verify_course_calculations.py` | Recomputes the worked examples in `course_calculations.md`. The raw course transcripts it greps are not in the repo. Set `COURSE_FILES` to a folder that holds them to run that part. |
| `calc/tests/` | Calculator tests and expected values, including `expected_from_sheet.json` (263 output cells from Christopher's Google Sheet). |
| `calc/sheet_dump/` | Raw values and formulas read from the sheet. `tests/cell_map.py` turns them into `expected_from_sheet.json`. |

The repo root also has `index.html`, a separate practice quiz. Don't touch it unless Christopher asks.

## Build

Requirements: Python 3 with `beautifulsoup4` and `fonttools` (`pip install beautifulsoup4 fonttools`).

```
cd source/guide_html
python3 build_guide.py
```

The output is `source/guide_html/guide.html`, one self-contained file that works offline with fonts embedded. To deploy, copy it over the repo's root `guide.html` and commit to `main`. GitHub Pages redeploys from `main` in about a minute. If the browser still shows the old page, hard refresh with Cmd-Shift-R.

The build also writes `build_report.json`, a log of which content headings matched which flyer cards.

fontTools writes the build time into each embedded font's `head` table. Two builds of identical source can differ in a few bytes inside the embedded fonts. Everything outside the fonts is identical. Set `SOURCE_DATE_EPOCH` to make a build reproducible.

The calculators folder builds on its own. `python3 build_calc.py` in `source/calc` writes the standalone `calculators.html` and rewrites `anchors.json`. The guide build doesn't need `calculators.html`, but `coverage.py` reads it, so run `build_calc.py` before `coverage.py`.

Christopher's Mac copy is `/Users/chair/Desktop/Managerial Economics Study Flyers/Interactive Study Guide (Modules 1-5).html`. It is the same file as the root `guide.html`, renamed. After a deploy, replace it too.

### Editing the root guide.html directly

Small fixes can go straight into the root `guide.html`. Port the same change back into `source/`, or the next build will overwrite it.

## Tests

The browser tests use Playwright. From `source/`, run `npm i playwright` and then `npx playwright install webkit chromium`. The desktop tests launch Google Chrome (`channel: 'chrome'`), so Chrome must be installed.

```
cd source/guide_html
node qa/test_guide.js            # guide: cards, focus panel, search, views, links
node qa/test_calc_merged.js      # calculators inside the guide, against the sheet values
node qa/test_course_merged.js    # 128 course worked examples on the merged file
node qa/verify_release.js       # offline walkthrough, all cards and calculators, and edge-case results
node qa/replay_buddy.js          # replays UCLA Buddy's open-book test session
node qa/replay_sample_final.js   # replays sample-final lookups
node qa/shots.js                 # screenshots (also shots_r3.js, shots_r4.js)

cd ../calc
node tests/test_calc.js          # standalone calculators page
python3 coverage.py --check
python3 verify_course_calculations.py
```

Each test prints PASS or FAIL lines and a total. The screenshot scripts write PNGs into folders under `qa/`. Those folders aren't in the repo. The scripts create them.

## How the page works

**Guide and Calculators toggle.** The top bar switches between the Guide view and the Calculators view. `assets/views.js` handles the switch and the hashes.

**Guide cards and the focus panel.** The Guide view shows Modules 1 to 5 as a grid of fixed-size cards, 126px tall, in 3, 2, or 1 columns. Clicking a card opens it in one shared native `<dialog>` with `showModal()`. The panel uses up to 1,240px on desktop and fills the screen on phones. It opens and closes with a short fade and skips animation when reduced motion is enabled. Each open card has a hash such as `#m3-8`. Opening pushes the hash, so Back closes the panel. Previous and next use `replaceState`.

**Calculators.** There are 40 calculators covering 41 course calculation types. 20 came from Christopher's Google Sheet and 20 were added from the course catalog. `COURSE` in `calc/build_calc.py` maps each calculator to its C# entries, and `coverage.md` shows the full map. Each calculator has a Clear button. Pre-filled example values are marked with an "Example loaded" badge so they aren't mistaken for exam numbers. Calculator hashes look like `#calc/<anchor>`.

**Search.** `assets/search.js` runs this pipeline:
1. Normalize the query. Drop stopwords, and normalize forms like `MR=MC`, breakeven, and `R²`. Map notation such as `dTR/dQ` to MR and `TR/Q` to AR through `TERM_NOTATION`.
2. Expand synonyms from `SYNONYMS` and allow small typos. Fuzzy matching skips stems under 5 characters, acronyms, and case names.
3. Check the term index (`TERMS`). When the query names a defined term, a short Definition result is pinned at the top, with the meaning, the formula, where each input comes from, and links to the card and calculator. The card that defines the term is pinned above cards that only mention it.
4. Rank the rest by tier: phrase in the title, phrase in the body, title terms, formula matches, body terms, matches found only in examples, synonym matches, and fuzzy matches last.
5. Show a pill bar with live counts for Guide cards, Calculators, Formulas, and Definitions. Clicking a pill jumps to that bucket.
6. Fold weaker matches (lower tiers than the best result) under a "More results (N)" button.

**Other navigation.** The ƒ Formulas and Aa Definitions panels list every formula and definition. Both stay visible in the Calculators view. The M1 to M5 nav pills show topic subtitles on desktop (Demand/Supply, Elasticity/MR, Pricing/Costs, Markets/Games, Power/Info). The collapsed Exam question finder maps what a question looks like, such as "Excel regression table", to the right card and calculator.
