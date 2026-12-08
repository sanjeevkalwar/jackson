# Jackson.com Scoping Review Plan

**Status: ready to run, waiting for Execute mode.** You've said "go ahead with the review" twice, but plan mode is still on and only allows read-only work. **Switch the chat to Execute mode, then say "go ahead with the review".** The review starts at step 1 right away. Nothing in the catalog has changed yet.

You chose **Review each step**. I'll fix the clear mistakes myself, then ask you about the rest one question at a time, blocks first and templates second.

## Where the catalog stands

| | Count |
|---|---|
| Pages | 196: 195 analyzed, 1 failed (`/transactional-forms/claims/claims-initial-notice.html` returns a 404) |
| Templates | 14 |
| Blocks | 32 |
| Variants | 56 |
| Flagged worth a look | 40 block variants (29 low confidence, 11 possibly cut wrong) and 131 pages possibly cut wrong |
| Site rules saved | None yet. You can type one at any point. |

## How the review runs

1. **Start.** Record the starting counts and create `catalog/review-instructions.md` for any rules you give me. Set up progress tasks: **Checking your catalog**, **Fixing the clear ones**, and one task per question.
2. **Check the whole catalog.** I check for:
   - low confidence, unknown or wrong types, and page text detected as a block
   - invalid names, and names that say nothing (`alt-3`, `-2`)
   - look-alike variants, single-page blocks, and blocks cut wrong
   - template outliers, splits and merges, and pages where no blocks were found

   I read page catalogs in batches and open about 60 screenshots, most-used items first.
3. **Sort.** Each item gets exactly one place:
   - **Done for you:** clear, one possible fix, no code written yet, nothing you've decided
   - **a question for you**
   - **I kept:** with the reason
   - **the report's Cut wrong list**
   - **not raised:** naming taste only
4. **Fix the obvious ones.** Each fix is logged in `catalog/review-undo.json` so you can say `undo N`. Low-confidence items I settle are re-rated from the evidence I checked.
5. **Walk through the questions.** One question at a time, each with up to 2 screenshots and my recommendation. Answers apply immediately. You can type your own answer, skip a question, ask "why?", or click **Finish for me**.
6. **Report.** Before and after counts, what's left to check, and the next step: **Start site migration**, or **Review remaining items** if anything is left.

## What I expect to raise

These come from the naming and template work during scoping. I'll confirm each one against the screenshots before raising it.

**Blocks (clear mistakes first)**
- [hero-banner](/chat/project/plan/blocks/v_1a390e777f55), 47 pages: it may be a whole boxed text section rather than a hero.
- About 131 pages have column or unknown sections with no screenshot, so they were cut without visual proof. They'll be checked as possible cut-wrong pages.
- [table-comparison](/chat/project/plan/blocks/v_5df8cda9a5d1): mostly article text around one striped table. It may be page text.
- [contact-us (.dark)](/chat/project/plan/blocks/v_0bb29a208bcf), 2 pages: the catalog describes it as a single radio field from the contact form, not a block of its own. Likely a fragment of the contact form, or page text.
- Variants likely sitting in the wrong block:
  - [cards-tool](/chat/project/plan/blocks/v_5d985532d984): its partner-logo variants look like cards-partner.
  - [cards-partner](/chat/project/plan/blocks/v_0e1bfe4f5f09): its product-card variant looks like cards-product.
  - [contact-form](/chat/project/plan/blocks/v_1b2a13908484): its video promo variant isn't a form.
  - [accordion-tiles](/chat/project/plan/blocks/v_77d5b6d33fc0): its filter-pill variant isn't an accordion.

**Blocks (refine)**
- [cards-icon](/chat/project/plan/blocks/v_a6d9a47899aa) (49 pages) and [cards-icon (.icon-left)](/chat/project/plan/blocks/v_a726a55037e3) (56 pages): cards or fixed columns? The icon-left one is a single item.
- Four layouts merged into columns-feature: an icon tip, a benefits list, an executive bio and a table beside text. Should they stay one block?
- tabs-section variants named `alt` to `alt-7`: names that say nothing. Most are on a single page (for example [tabs-section (.alt-4)](/chat/project/plan/blocks/v_0bdd50a0aad0-1) on `/cyber-security.html`), so they are likely look-alikes to combine.
- Fragments merged into account-form, contact-us and expense-calculator: login fields, radio groups, a step tracker. Are they parts of one block?
- Single-page or possible layout blocks: [columns-sidebar](/chat/project/plan/blocks/v_d73c5d628dba), [cards-address](/chat/project/plan/blocks/v_9eb309ffb2fb), [cards-video](/chat/project/plan/blocks/v_4bf32ee1fa2d), and a bare tab row (v_69f65a7e8cb1).

**Templates**
- The 13 financial professional retirement articles are in [content-page-sidebar](/chat/project/plan/templates/content-page-sidebar). Should they move to [article](/chat/project/plan/templates/article)?
- [login-page](/chat/project/plan/templates/login-page) holds 4 annuity pages that redirect to Sign In. They should stay together and be marked as gated, with nothing public to migrate.
- [text-page](/chat/project/plan/templates/text-page) (14 pages) mixes FAQ, legal, performance center, contact and fund literature pages. Is it one kind of page?
- [product-landing-page](/chat/project/plan/templates/product-landing-page) now includes the two interval fund pages. Do they belong?
- `/financial-professional/accessibility.html` is in [advisor-landing-page](/chat/project/plan/templates/advisor-landing-page). Does it belong?
- [calculator-report-page](/chat/project/plan/templates/calculator-report-page): its layout wasn't captured. It may belong with calculator-tool-page.

## Checklist

- [ ] Switch the chat to Execute mode and say "go ahead with the review"
- [ ] Record the starting counts and create `catalog/review-instructions.md`
- [ ] Set up the progress tasks for checking, fixing and each question
- [ ] Run the placement and template checks across the whole catalog
- [ ] Read page catalogs in batches and open screenshots for flagged items (about 60, most-used first)
- [ ] Sort every item into Done for you, a question, I kept, Cut wrong, or not raised
- [ ] Apply the Done for you fixes, logging each one in `catalog/review-undo.json`
- [ ] Re-rate the low-confidence items I settled
- [ ] Post the review summary (fixes by kind, number of questions)
- [ ] Ask the block questions one at a time, clear mistakes first
- [ ] Ask the template questions one at a time
- [ ] Apply each answer right away and record it as your decision
- [ ] Save rules and keep decisions in `catalog/review-instructions.md`
- [ ] Re-run the placement and template checks
- [ ] Update `tools/importer/page-templates.json` if any template changed
- [ ] Send the final report with before and after counts and anything to check
- [ ] Offer the next step: **Start site migration**, or **Review remaining items** if anything is left

## Notes

- Only the catalog changes. No page content, block code or import scripts exist yet, so none need regenerating.
- Every fix I make myself can be reversed with `undo N`.
- You can say **Stop** at any time. Everything decided so far is kept, and the next review picks up the questions not reached.
