/* eslint-disable */
/* global WebImporter */

import socialShareParser from './parsers/social-share.js';
import cardsProductParser from './parsers/cards-product.js';
import tableComparisonParser from './parsers/table-comparison.js';
import columnsFeatureParser from './parsers/columns-feature.js';
import jacksonCleanupTransformer from './transformers/jackson-cleanup.js';
import jacksonSectionsTransformer from './transformers/jackson-sections.js';

const PAGE_TEMPLATE = {
  "name": "article",
  "urls": [
    "https://www.jackson.com/your-financial-future/educational-resources/acitivies-for-seniors.html",
    "https://www.jackson.com/your-financial-future/educational-resources/annual-review.html",
    "https://www.jackson.com/your-financial-future/educational-resources/annuity-income.html",
    "https://www.jackson.com/your-financial-future/educational-resources/average-income-in-retirement.html",
    "https://www.jackson.com/your-financial-future/educational-resources/best-places-to-retire.html",
    "https://www.jackson.com/your-financial-future/educational-resources/best-retirement-cities.html",
    "https://www.jackson.com/your-financial-future/educational-resources/building-wealth.html",
    "https://www.jackson.com/your-financial-future/educational-resources/can-you-put-an-annuity-in-a-trust.html",
    "https://www.jackson.com/your-financial-future/educational-resources/caregiving-and-respite-care.html",
    "https://www.jackson.com/your-financial-future/educational-resources/causes-of-inflation.html",
    "https://www.jackson.com/your-financial-future/educational-resources/deferred-annuity.html",
    "https://www.jackson.com/your-financial-future/educational-resources/emotional-spending.html",
    "https://www.jackson.com/your-financial-future/educational-resources/financial-planning.html",
    "https://www.jackson.com/your-financial-future/educational-resources/financial-stability.html",
    "https://www.jackson.com/your-financial-future/educational-resources/how-does-an-annuity-work.html",
    "https://www.jackson.com/your-financial-future/educational-resources/how-long-will-my-money-last.html",
    "https://www.jackson.com/your-financial-future/educational-resources/how-much-money-do-you-need-to-retire.html",
    "https://www.jackson.com/your-financial-future/educational-resources/how-to-be-debt-free.html",
    "https://www.jackson.com/your-financial-future/educational-resources/how-to-plan-your-estate.html",
    "https://www.jackson.com/your-financial-future/educational-resources/how-to-retire-early.html",
    "https://www.jackson.com/your-financial-future/educational-resources/income-protection.html",
    "https://www.jackson.com/your-financial-future/educational-resources/living-to-100.html",
    "https://www.jackson.com/your-financial-future/educational-resources/managing-debt-in-retirement.html",
    "https://www.jackson.com/your-financial-future/educational-resources/medicare-vs-medicaid.html",
    "https://www.jackson.com/your-financial-future/educational-resources/one-big-beautiful-bill-act.html",
    "https://www.jackson.com/your-financial-future/educational-resources/portfolio-risk.html",
    "https://www.jackson.com/your-financial-future/educational-resources/retirement-age.html",
    "https://www.jackson.com/your-financial-future/educational-resources/retirement-income-planning.html",
    "https://www.jackson.com/your-financial-future/educational-resources/retirement-income.html",
    "https://www.jackson.com/your-financial-future/educational-resources/retirement-jobs.html",
    "https://www.jackson.com/your-financial-future/educational-resources/social-security-running-out.html",
    "https://www.jackson.com/your-financial-future/educational-resources/tax-deferred-assets.html",
    "https://www.jackson.com/your-financial-future/educational-resources/tax-strategies-in-retirement.html",
    "https://www.jackson.com/your-financial-future/educational-resources/taxes-in-retirement.html",
    "https://www.jackson.com/your-financial-future/educational-resources/understanding-fixed-index-annuities.html",
    "https://www.jackson.com/your-financial-future/educational-resources/wealth-transfer.html",
    "https://www.jackson.com/your-financial-future/educational-resources/what-is-a-fixed-annuity.html",
    "https://www.jackson.com/your-financial-future/educational-resources/what-is-a-variable-annuity.html",
    "https://www.jackson.com/your-financial-future/educational-resources/what-is-an-annuity.html",
    "https://www.jackson.com/your-financial-future/educational-resources/when-to-apply-for-social-security.html",
    "https://www.jackson.com/your-financial-future/educational-resources/when-will-inflation-go-down.html",
    "https://www.jackson.com/your-financial-future/educational-resources/where-to-retire.html",
    "https://www.jackson.com/your-financial-future/educational-resources/why-do-women-live-longer.html",
    "https://www.jackson.com/your-financial-future/educational-resources/year-end-tax-planning.html"
  ],
  "description": "Editorial article page: title with publish date and share bar, long-form body text with inline image, an article survey prompt, \"You may also like\" related-article cards, then disclosures",
  "blocks": [
    {
      "name": "social-share",
      "instances": [
        "div.article-hero__social"
      ],
      "pageInstances": {
        "https://www.jackson.com/your-financial-future/educational-resources/acitivies-for-seniors.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/annual-review.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/annuity-income.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/average-income-in-retirement.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/best-places-to-retire.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/best-retirement-cities.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/building-wealth.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/can-you-put-an-annuity-in-a-trust.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/caregiving-and-respite-care.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/causes-of-inflation.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/deferred-annuity.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/emotional-spending.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/financial-planning.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/financial-stability.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/how-does-an-annuity-work.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/how-long-will-my-money-last.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/how-much-money-do-you-need-to-retire.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/how-to-be-debt-free.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/how-to-plan-your-estate.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/how-to-retire-early.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/income-protection.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/living-to-100.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/managing-debt-in-retirement.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/medicare-vs-medicaid.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/one-big-beautiful-bill-act.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/portfolio-risk.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/retirement-age.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/retirement-income-planning.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/retirement-income.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/retirement-jobs.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/social-security-running-out.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/tax-deferred-assets.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/tax-strategies-in-retirement.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/taxes-in-retirement.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/understanding-fixed-index-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/wealth-transfer.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/what-is-a-fixed-annuity.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/what-is-a-variable-annuity.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/what-is-an-annuity.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/when-to-apply-for-social-security.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/when-will-inflation-go-down.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/where-to-retire.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/why-do-women-live-longer.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/year-end-tax-planning.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > header > div.article-hero__social"
        ]
      }
    },
    {
      "name": "cards-product",
      "instances": [],
      "pageInstances": {
        "https://www.jackson.com/your-financial-future/educational-resources/acitivies-for-seniors.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/annual-review.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/annuity-income.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/average-income-in-retirement.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/best-places-to-retire.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/best-retirement-cities.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/building-wealth.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/can-you-put-an-annuity-in-a-trust.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/caregiving-and-respite-care.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/causes-of-inflation.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/deferred-annuity.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/emotional-spending.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/financial-planning.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/financial-stability.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/how-does-an-annuity-work.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/how-long-will-my-money-last.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/how-much-money-do-you-need-to-retire.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/how-to-be-debt-free.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/how-to-plan-your-estate.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/how-to-retire-early.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/income-protection.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/living-to-100.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/managing-debt-in-retirement.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/medicare-vs-medicaid.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/one-big-beautiful-bill-act.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/portfolio-risk.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/retirement-age.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/retirement-income-planning.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/retirement-income.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/retirement-jobs.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/social-security-running-out.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/tax-deferred-assets.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/tax-strategies-in-retirement.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/taxes-in-retirement.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/understanding-fixed-index-annuities.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/wealth-transfer.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/what-is-a-fixed-annuity.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/what-is-a-variable-annuity.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/what-is-an-annuity.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/when-to-apply-for-social-security.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/when-will-inflation-go-down.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/where-to-retire.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/why-do-women-live-longer.html": [
          "#brightedgeLinks > div"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/year-end-tax-planning.html": [
          "#brightedgeLinks > div"
        ]
      }
    },
    {
      "name": "table-comparison",
      "instances": [],
      "pageInstances": {
        "https://www.jackson.com/your-financial-future/educational-resources/best-places-to-retire.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > div.article-hero__content"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources/how-long-will-my-money-last.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > div.article-hero__content"
        ]
      }
    },
    {
      "name": "columns-feature",
      "instances": [
        "div.comparison-highlight-layout"
      ],
      "pageInstances": {
        "https://www.jackson.com/your-financial-future/educational-resources/what-is-a-fixed-annuity.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.article-hero.base-version > div > article > div.article-hero__content > div.comparison-highlight-layout"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "s1",
      "name": "full-width-container",
      "selector": [
        "div.full-width-container"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s2",
      "name": "toggle-container",
      "selector": [
        "div.toggle-container.fixed"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s3",
      "name": "experiencefragment",
      "selector": [
        "div.experiencefragment"
      ],
      "style": "bg-dbcfc7",
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s4",
      "name": "body-content",
      "selector": [
        "div.body-content.base-version"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s5",
      "name": "div",
      "selector": [
        "body > div:nth-of-type(4)"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.jackson.com/your-financial-future/educational-resources/acitivies-for-seniors.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/annual-review.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/annuity-income.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/average-income-in-retirement.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/best-places-to-retire.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/best-retirement-cities.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/building-wealth.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/can-you-put-an-annuity-in-a-trust.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/caregiving-and-respite-care.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/causes-of-inflation.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/deferred-annuity.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/emotional-spending.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/financial-planning.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/financial-stability.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/how-does-an-annuity-work.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/how-long-will-my-money-last.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/how-much-money-do-you-need-to-retire.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/how-to-be-debt-free.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/how-to-plan-your-estate.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/how-to-retire-early.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/income-protection.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/living-to-100.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/managing-debt-in-retirement.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/medicare-vs-medicaid.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/one-big-beautiful-bill-act.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/portfolio-risk.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/retirement-age.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/retirement-income-planning.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/retirement-income.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/retirement-jobs.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/social-security-running-out.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/tax-deferred-assets.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/tax-strategies-in-retirement.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/taxes-in-retirement.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/understanding-fixed-index-annuities.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/wealth-transfer.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/what-is-a-fixed-annuity.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/what-is-a-variable-annuity.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/what-is-an-annuity.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/when-to-apply-for-social-security.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/when-will-inflation-go-down.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/where-to-retire.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/why-do-women-live-longer.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources/year-end-tax-planning.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  }
};

const parsers = {
  'social-share': socialShareParser,
  'cards-product': cardsProductParser,
  'table-comparison': tableComparisonParser,
  'columns-feature': columnsFeatureParser,
};
// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
const sectionTransformers = [jacksonSectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections ({sitename}-page-corrections.js, when it exists) run last.
const correctionTransformers = [];
const transformers = [jacksonCleanupTransformer, ...lateTransformers, ...correctionTransformers];
const earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
// Catalog selectors (pageInstances, pageCleanup) count the <script> and <hr> elements the importer
// removes before transform, so a catalog template finds its targets in preprocess.
const CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));
// Blocks whose parser moves panel content into fragments (params.fragments); the other parsers run
// on each fragment's content before it is written.
const FRAGMENT_PARENTS = ['tabs-section', 'tabs-product', 'tabs-hero'];
const PARSE_FRAGMENT_BLOCKS = false;

function executeTransformers(hookName, element, payload, list = transformers) {
  const enhancedPayload = { ...payload, template: payload.params?.targets?.template || PAGE_TEMPLATE };
  list.forEach((fn) => {
    try { fn(hookName, element, enhancedPayload); }
    catch (e) { console.error(`Transformer failed at ${hookName}:`, e); }
  });
}

function findBlocksOnPage(document, template, url) {
  const pageBlocks = [];
  const pageKey = (u) => {
    try { const { origin, pathname } = new URL(u); return `${origin}${pathname.replace(/\/$/, '')}`; }
    catch { return u; }
  };
  const key = pageKey(url);
  const claim = (blockDef, selector) => {
    let matches = [];
    try { matches = document.querySelectorAll(selector); } catch { return; }
    matches.forEach((element) => {
      if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
      pageBlocks.push({ name: blockDef.name, selector, element });
    });
  };
  template.blocks.forEach((blockDef) => {
    const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey(u) === key);
    (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
  });
  template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
  return pageBlocks;
}

// Blocks inside a fragment's content: the template's general instances, scoped to the fragment.
// Only selectors that belong to exactly one block are used: an ambiguous one stays page content.
const SELECTOR_OWNERS = PAGE_TEMPLATE.blocks.reduce((owners, b) => {
  (b.instances || []).forEach((s) => { owners[s] = (owners[s] || 0) + 1; });
  return owners;
}, {});
// Template-level panel rules (PAGE_TEMPLATE.fragmentBlocks: [{ name, selector }]), checked in order:
// exact shapes known to sit inside tab panels; used instead of the general instances when present.
function parseFragmentBlocks(fragment, document, url, params) {
  const found = [];
  const claimIn = (name, selector) => {
    let matches = [];
    try { matches = fragment.querySelectorAll(selector); } catch { return; }
    matches.forEach((element) => {
      if (found.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
      found.push({ name, selector, element });
    });
  };
  if (PAGE_TEMPLATE.fragmentBlocks) {
    PAGE_TEMPLATE.fragmentBlocks.forEach(({ name, selector }) => claimIn(name, selector));
  } else PAGE_TEMPLATE.blocks.forEach((blockDef) => {
    if (FRAGMENT_PARENTS.includes(blockDef.name)) return;
    (blockDef.instances || []).filter((s) => SELECTOR_OWNERS[s] === 1).forEach((selector) => {
      let matches = [];
      try { matches = fragment.querySelectorAll(selector); } catch { return; }
      matches.forEach((element) => {
        if (found.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
        found.push({ name: blockDef.name, selector, element });
      });
    });
  });
  found.forEach((block) => {
    if (!fragment.contains(block.element)) return;
    try { parsers[block.name](block.element, { document, url, params }); }
    catch (e) { console.error(`Failed to parse ${block.name} in fragment:`, e); }
  });
  return found.map((b) => b.name);
}

// Runs the early transformers, then marks each block and section target with an attribute: the
// importer re-creates the body before transform, so only attributes survive, not element references.
function markPageTargets(payload) {
  const { document, params } = payload;
  executeTransformers('beforeTransform', document.body, payload, earlyTransformers);
  const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
    element.setAttribute('data-excat-block', String(i));
    return { name, selector };
  });
  const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
    const target = (section.selector || []).map((s) => { try { return document.querySelector(s); } catch { return null; } }).find(Boolean);
    if (!target) return section;
    target.setAttribute('data-excat-section', String(i));
    return { ...section, selector: [`[data-excat-section="${i}"]`] };
  });
  params.targets = { blocks, template: { ...PAGE_TEMPLATE, sections } };
}

export default {
  preprocess: (payload) => {
    if (CATALOG) markPageTargets(payload);
  },
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;
    params.fragments = [];

    if (!params.targets) markPageTargets(payload);
    const pageBlocks = params.targets.blocks
      .map((block, i) => ({ ...block, element: document.querySelector(`[data-excat-block="${i}"]`) }))
      .filter((block) => block.element);
    executeTransformers('beforeTransform', main, { ...payload, pageBlocks }, lateTransformers);

    pageBlocks.forEach((block) => {
      if (!main.contains(block.element)) return;
      const parser = parsers[block.name];
      if (!parser) return;
      try { parser(block.element, { document, url, params }); }
      catch (e) { console.error(`Failed to parse ${block.name} (${block.selector}):`, e); }
    });

    executeTransformers('afterTransform', main, payload);

    main.appendChild(document.createElement('hr'));
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // A fragment's nodes left `main` before afterTransform: parse the blocks it holds, then finalize
    // it the same way, without the page-only section breaks and metadata.
    const fragmentBlocks = [];
    params.fragments.forEach(({ element }) => {
      // Tab-panel content stays page content: the general selectors are too ambiguous inside panels
      // (several blocks share one wrapper class), and a wrong parser drops text.
      if (PARSE_FRAGMENT_BLOCKS || PAGE_TEMPLATE.fragmentBlocks) fragmentBlocks.push(...parseFragmentBlocks(element, document, url, params));
      executeTransformers('afterTransform', element, payload, earlyTransformers);
      WebImporter.rules.transformBackgroundImages(element, document);
      WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
    });

    const rawPath = new URL(params.originalURL).pathname
      .replace(/\/$/, '')
      .replace(/\.html?$/, '');
    const path = WebImporter.FileUtils.sanitizePath(rawPath === '' ? '/index' : rawPath);

    return [{
      element: main,
      path,
      report: {
        title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name), fragmentBlocks,
      },
    }, ...params.fragments];
  },
};
