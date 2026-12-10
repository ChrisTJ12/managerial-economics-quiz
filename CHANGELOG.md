# Study guide changelog

Start with the [maintainer README](source/README.md) for the file map, build, tests, and calculator rules. This log tracks the interactive Modules 1–5 guide. For earlier changes and exact diffs, see the [guide commit history](https://github.com/ChrisTJ12/managerial-economics-quiz/commits/main/guide.html).

For each future guide update, add a dated entry at the top in the same commit as the change. Summarize what changed, why it changed, and which checks passed or are still pending.

## December 9, 2026

- Softened card openings with a 240ms ease and let the first frame render before the fade begins. Previous and next fade over 170ms. Checked the motion in Chrome, desktop WebKit, and iPhone emulation, including reduced motion.
- Widened the desktop card panel from 920px to 1,240px, put supplemental cards into the module grid, and simplified the panel animation. Long titles wrap, keyboard navigation stays inside the open card, and calculator links land below the sticky navigation.
- Removed preset answer captions, answer-signaling cost-table highlighting, and redundant calculator copy. The example status and course formulas remain available.
- Fixed Cournot quantities when one firm produces zero, tax incidence and deadweight loss when a tax eliminates trade, and handling of pasted scientific notation and non-finite values.
- Updated the search layout check to ignore WebKit’s trailing line break while still checking text, width, and height.
- Added an offline release walkthrough that opens all 90 guide cards, checks every internal link, exercises Clear and Reset on all 40 calculators, and verifies the new calculation edge cases.

- Added this changelog for handoffs between maintainers. Verified that the desktop HTML and the repository's published guide file matched byte for byte. This commit changes documentation only.
- Added the build source and maintainer instructions. [Source and README](https://github.com/ChrisTJ12/managerial-economics-quiz/commit/d128718e7fd8e194c03c216b54ea8d2fb9cf1c21)
- Removed calculator verdicts and the candidate-quantity rows from the cost table. [Calculator verdicts](https://github.com/ChrisTJ12/managerial-economics-quiz/commit/a39db57e6c0baa830db8264ee5aec9e1c7b1bd15) · [Cost table](https://github.com/ChrisTJ12/managerial-economics-quiz/commit/675c480cd3f783353a58011d03c05fd598e0992d)
- Added pinned definitions and notation search, and split total cost inputs in the cost calculators. [Term index and cost inputs](https://github.com/ChrisTJ12/managerial-economics-quiz/commit/30eb3065455053fcf6eae142b9dd486cb38e886a)
- Added Clear controls to calculators, search result filters, and the Exam Question Finder. [Navigation and calculator controls](https://github.com/ChrisTJ12/managerial-economics-quiz/commit/10d943c478fd3850cf0d4b4d03f4bc4abff4d656)
- Published the Modules 1–5 guide, merged calculators into it, and added the focus-panel card layout and 40 course calculators. [Initial guide](https://github.com/ChrisTJ12/managerial-economics-quiz/commit/6d4c038c254131de00f8b048bbac80d4089e2da0) · [Merged calculators](https://github.com/ChrisTJ12/managerial-economics-quiz/commit/0e9362b7bfc4762afcf2e4a995cf8daaa0505b50) · [Focus panels and calculators](https://github.com/ChrisTJ12/managerial-economics-quiz/commit/12fc8b24b98a301c52aab005e189b15ff63d0b7c)
