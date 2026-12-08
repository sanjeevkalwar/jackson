/* eslint-disable */
/* global WebImporter */

import columnsFeatureParser from './parsers/columns-feature.js';
import embedVideoParser from './parsers/embed-video.js';
import cardsIconParser from './parsers/cards-icon.js';
import cardsProductParser from './parsers/cards-product.js';
import tabsSectionParser from './parsers/tabs-section.js';
import contactFormParser from './parsers/contact-form.js';
import heroBannerParser from './parsers/hero-banner.js';
import contactUsParser from './parsers/contact-us.js';
import accountFormParser from './parsers/account-form.js';
import articleFilterParser from './parsers/article-filter.js';
import cardsArticleParser from './parsers/cards-article.js';
import paginationParser from './parsers/pagination.js';
import integrationFilterParser from './parsers/integration-filter.js';
import cardsPartnerParser from './parsers/cards-partner.js';
import jacksonCleanupTransformer from './transformers/jackson-cleanup.js';
import jacksonSectionsTransformer from './transformers/jackson-sections.js';

const PAGE_TEMPLATE = {
  "name": "advisor-landing-page",
  "urls": [
    "https://www.jackson.com/financial-professional/annuity-products/client-needs.html",
    "https://www.jackson.com/financial-professional/annuity-products/client-needs/growth-potential.html",
    "https://www.jackson.com/financial-professional/annuity-products/client-needs/legacy-planning.html",
    "https://www.jackson.com/financial-professional/annuity-products/client-needs/lifetime-income.html",
    "https://www.jackson.com/financial-professional/annuity-products/client-needs/protection-options.html",
    "https://www.jackson.com/financial-professional/annuity-products/client-needs/tax-deferral.html",
    "https://www.jackson.com/financial-professional/annuity-products/fee-based-annuities.html",
    "https://www.jackson.com/financial-professional/annuity-products/fixed-annuities.html",
    "https://www.jackson.com/financial-professional/annuity-products/fixed-index-annuities.html",
    "https://www.jackson.com/financial-professional/annuity-products/registered-index-linked-annuities.html",
    "https://www.jackson.com/financial-professional/annuity-products/variable-annuities.html",
    "https://www.jackson.com/financial-professional/bank.html",
    "https://www.jackson.com/financial-professional/bank/referral.html",
    "https://www.jackson.com/financial-professional/contact-us.html",
    "https://www.jackson.com/financial-professional/credit-union.html",
    "https://www.jackson.com/financial-professional/credit-union/referral.html",
    "https://www.jackson.com/financial-professional/find-your-wholesaler.html",
    "https://www.jackson.com/financial-professional/independent.html",
    "https://www.jackson.com/financial-professional/insurance-professional.html",
    "https://www.jackson.com/financial-professional/regional.html",
    "https://www.jackson.com/financial-professional/resources/advisor-experience-updates.html",
    "https://www.jackson.com/financial-professional/resources/annuity-calculator-and-tools.html",
    "https://www.jackson.com/financial-professional/resources/client-resources.html",
    "https://www.jackson.com/financial-professional/resources/retirement-articles.html",
    "https://www.jackson.com/financial-professional/resources/retirement-research.html",
    "https://www.jackson.com/financial-professional/ria-and-wealth-manager.html",
    "https://www.jackson.com/financial-professional/ria-and-wealth-manager/integrations.html",
    "https://www.jackson.com/financial-professional/ria-and-wealth-manager/making-it-easier.html",
    "https://www.jackson.com/financial-professional/ria-and-wealth-manager/ria-academy.html",
    "https://www.jackson.com/financial-professional/sitemap.html",
    "https://www.jackson.com/financial-professional/why-jackson/customer-care.html",
    "https://www.jackson.com/financial-professional/why-jackson/financial-strength.html",
    "https://www.jackson.com/financial-professional/why-jackson/value-added-services.html",
    "https://www.jackson.com/financial-professional/why-jackson/wholesaler-support.html",
    "https://www.jackson.com/financial-professional/wirehouse.html",
    "https://www.jackson.com/financial-professional/accessibility.html"
  ],
  "description": "Landing page with a centered title band, then alternating split image/text sections, video rows, feature columns and disclosures",
  "blocks": [
    {
      "name": "columns-feature",
      "instances": [
        "div.feature-accordion.v1",
        "div.feature-50-50.v1",
        "div.flexible-width-container.v1"
      ],
      "pageInstances": {
        "https://www.jackson.com/financial-professional/annuity-products/client-needs.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.feature-accordion.v1",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.feature-50-50.v1"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/client-needs/growth-potential.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.flexible-width-container.v1",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/client-needs/legacy-planning.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.flexible-width-container.v1",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/client-needs/lifetime-income.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.flexible-width-container.v1",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/client-needs/protection-options.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/client-needs/tax-deferral.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/fee-based-annuities.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(8)"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/fixed-annuities.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.feature-50-50.v1",
          "#expVar-468268836 > div.feature-50-50.v1"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/fixed-index-annuities.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.feature-50-50.v1",
          "#expVar-1708939007 > div.feature-50-50.v1"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/registered-index-linked-annuities.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.feature-50-50.v1",
          "#expVar-1656512025 > div.feature-50-50.v1"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/variable-annuities.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.feature-50-50.v1",
          "#expVar-815326180 > div.feature-50-50.v1"
        ],
        "https://www.jackson.com/financial-professional/bank.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(9)"
        ],
        "https://www.jackson.com/financial-professional/bank/referral.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)"
        ],
        "https://www.jackson.com/financial-professional/credit-union.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(9)"
        ],
        "https://www.jackson.com/financial-professional/credit-union/referral.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)"
        ],
        "https://www.jackson.com/financial-professional/find-your-wholesaler.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.feature-50-50.v1"
        ],
        "https://www.jackson.com/financial-professional/independent.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(8)"
        ],
        "https://www.jackson.com/financial-professional/insurance-professional.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
        ],
        "https://www.jackson.com/financial-professional/regional.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(8)"
        ],
        "https://www.jackson.com/financial-professional/resources/advisor-experience-updates.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.feature-50-50.v1",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6)"
        ],
        "https://www.jackson.com/financial-professional/resources/annuity-calculator-and-tools.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)"
        ],
        "https://www.jackson.com/financial-professional/resources/client-resources.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.feature-50-50.v1"
        ],
        "https://www.jackson.com/financial-professional/resources/retirement-research.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.feature-50-50.v1"
        ],
        "https://www.jackson.com/financial-professional/ria-and-wealth-manager.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)"
        ],
        "https://www.jackson.com/financial-professional/ria-and-wealth-manager/integrations.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.feature-50-50.v1"
        ],
        "https://www.jackson.com/financial-professional/ria-and-wealth-manager/making-it-easier.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.feature-50-50.v1"
        ],
        "https://www.jackson.com/financial-professional/ria-and-wealth-manager/ria-academy.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.feature-50-50.v1"
        ],
        "https://www.jackson.com/financial-professional/why-jackson/customer-care.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)"
        ],
        "https://www.jackson.com/financial-professional/why-jackson/financial-strength.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)"
        ],
        "https://www.jackson.com/financial-professional/why-jackson/value-added-services.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(8)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(9)"
        ],
        "https://www.jackson.com/financial-professional/why-jackson/wholesaler-support.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)"
        ],
        "https://www.jackson.com/financial-professional/wirehouse.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(8)"
        ]
      }
    },
    {
      "name": "embed-video",
      "instances": [
        "div.flexible-width-container.v1",
        "div.ibm-video.v2",
        "div.flexible-width-container__columns.full-width"
      ],
      "pageInstances": {
        "https://www.jackson.com/financial-professional/annuity-products/client-needs.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.flexible-width-container.v1"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/fee-based-annuities.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.flexible-width-container.v1 > div > div > div.flexible-width-container__columns.full-width > div > div.ibm-video.v2"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/fixed-annuities.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.flexible-width-container.v1 > div > div > div.flexible-width-container__columns.full-width"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/fixed-index-annuities.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.flexible-width-container.v1 > div > div > div.flexible-width-container__columns.full-width"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/registered-index-linked-annuities.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.flexible-width-container.v1 > div > div > div.flexible-width-container__columns.full-width"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/variable-annuities.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.flexible-width-container.v1 > div > div > div.flexible-width-container__columns.full-width"
        ],
        "https://www.jackson.com/financial-professional/resources/client-resources.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.flexible-width-container.v1 > div > div > div.flexible-width-container__columns.full-width"
        ]
      }
    },
    {
      "name": "cards-icon",
      "instances": [
        "div.card-container.v1",
        "div.card-container__cards",
        "div.product-card__cta-section",
        "div.wholesaler-search__aside",
        "div.event-listing__table-header",
        "div.event-listing__events"
      ],
      "pageInstances": {
        "https://www.jackson.com/financial-professional/annuity-products/client-needs.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/fee-based-annuities.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/fixed-index-annuities.html": [
          "#fp-jpa-card > div.product-card__cta-section"
        ],
        "https://www.jackson.com/financial-professional/bank.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(10)"
        ],
        "https://www.jackson.com/financial-professional/bank/referral.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div.card-container__cards",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(8) > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/contact-us.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1"
        ],
        "https://www.jackson.com/financial-professional/credit-union.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(10)"
        ],
        "https://www.jackson.com/financial-professional/credit-union/referral.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div.card-container__cards",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(8) > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/find-your-wholesaler.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.wholesaler-search.base-version > div > div.wholesaler-search__aside"
        ],
        "https://www.jackson.com/financial-professional/independent.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(9)"
        ],
        "https://www.jackson.com/financial-professional/insurance-professional.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(8)"
        ],
        "https://www.jackson.com/financial-professional/regional.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(9)"
        ],
        "https://www.jackson.com/financial-professional/resources/advisor-experience-updates.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1"
        ],
        "https://www.jackson.com/financial-professional/resources/annuity-calculator-and-tools.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div > div.card-container__cards",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(8)"
        ],
        "https://www.jackson.com/financial-professional/ria-and-wealth-manager.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(8)"
        ],
        "https://www.jackson.com/financial-professional/ria-and-wealth-manager/making-it-easier.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2) > div > div > div.card-container__cards",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/ria-and-wealth-manager/ria-academy.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.event-listing.v1 > div > div.event-listing__table-content > div.event-listing__table-header",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.event-listing.v1 > div > div.event-listing__table-content > div.event-listing__events",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1"
        ],
        "https://www.jackson.com/financial-professional/sitemap.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(1) > div > div.sitemap__columns"
        ],
        "https://www.jackson.com/financial-professional/why-jackson/customer-care.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
        ],
        "https://www.jackson.com/financial-professional/why-jackson/financial-strength.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1"
        ],
        "https://www.jackson.com/financial-professional/why-jackson/value-added-services.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1"
        ],
        "https://www.jackson.com/financial-professional/why-jackson/wholesaler-support.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
        ],
        "https://www.jackson.com/financial-professional/wirehouse.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(9)"
        ]
      }
    },
    {
      "name": "cards-product",
      "instances": [
        "div.card-container__cards",
        "div.carousel-card-container__cards.scrollbar",
        "div.carousel-card-container__cards"
      ],
      "pageInstances": {
        "https://www.jackson.com/financial-professional/annuity-products/client-needs/growth-potential.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1 > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/client-needs/legacy-planning.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1 > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/client-needs/lifetime-income.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1 > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/client-needs/protection-options.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1 > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/client-needs/tax-deferral.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1 > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/fee-based-annuities.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/fixed-annuities.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1 > div > div > div.card-container__cards",
          "#expVar-468268836 > div.card-container.v1 > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/fixed-index-annuities.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1 > div > div > div.card-container__cards",
          "#expVar-1708939007 > div.xf-content-height > div > div:nth-child(2)",
          "#expVar-1708939007 > div.xf-content-height > div > div:nth-child(6)",
          "#expVar-1708939007 > div.xf-content-height > div > div:nth-child(8)",
          "#expVar-1708939007 > div.card-container.v1 > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/registered-index-linked-annuities.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1 > div > div > div.card-container__cards",
          "#expVar-1656512025 > div.card-container.v1 > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/variable-annuities.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1 > div > div > div.card-container__cards",
          "#expVar-815326180 > div.card-container.v1 > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/bank.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7) > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/credit-union.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7) > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/independent.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/insurance-professional.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/regional.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/resources/annuity-calculator-and-tools.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2) > div > div > div.card-container__cards",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.carousel-card-container.v1 > div > div > div.carousel-card-container__cards.scrollbar"
        ],
        "https://www.jackson.com/financial-professional/ria-and-wealth-manager.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2) > div > div > div.card-container__cards",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.carousel-card-container.v1 > div > div > div.carousel-card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/ria-and-wealth-manager/integrations.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.carousel-card-container.v1 > div > div > div.carousel-card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/ria-and-wealth-manager/making-it-easier.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.carousel-card-container.v1 > div > div > div.carousel-card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/why-jackson/customer-care.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2) > div > div > div.card-container__cards",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.carousel-card-container.v1 > div > div > div.carousel-card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/why-jackson/wholesaler-support.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2) > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/financial-professional/wirehouse.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div > div.card-container__cards"
        ]
      }
    },
    {
      "name": "tabs-section",
      "instances": [
        "div.tab-container.v1"
      ],
      "pageInstances": {
        "https://www.jackson.com/financial-professional/annuity-products/client-needs/tax-deferral.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.tab-container.v1"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/fixed-annuities.html": [
          "#expVar-468268836 > div.xf-content-height div.tab-container.v1"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/registered-index-linked-annuities.html": [
          "#expVar-1656512025 > div.xf-content-height div.tab-container.v1"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/variable-annuities.html": [
          "#expVar-815326180 > div.xf-content-height div.tab-container.v1"
        ],
        "https://www.jackson.com/financial-professional/resources/client-resources.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.tab-container.v1"
        ],
        "https://www.jackson.com/financial-professional/resources/retirement-research.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.tab-container.v1"
        ]
      }
    },
    {
      "name": "contact-form",
      "instances": [
        "div.flexible-width-container.v1"
      ],
      "pageInstances": {
        "https://www.jackson.com/financial-professional/annuity-products/fee-based-annuities.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.experiencefragment"
        ],
        "https://www.jackson.com/financial-professional/ria-and-wealth-manager.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.experiencefragment"
        ],
        "https://www.jackson.com/financial-professional/ria-and-wealth-manager/integrations.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.experiencefragment"
        ],
        "https://www.jackson.com/financial-professional/ria-and-wealth-manager/making-it-easier.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.experiencefragment"
        ],
        "https://www.jackson.com/financial-professional/ria-and-wealth-manager/ria-academy.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.experiencefragment"
        ],
        "https://www.jackson.com/financial-professional/why-jackson/value-added-services.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.flexible-width-container.v1"
        ]
      }
    },
    {
      "name": "hero-banner",
      "instances": [
        "div.full-width-image-buffer.v1",
        "div.no-image-hero"
      ],
      "pageInstances": {
        "https://www.jackson.com/financial-professional/annuity-products/fixed-index-annuities.html": [
          "#expVar-1708939007 > div.xf-content-height > div > div:nth-child(1)",
          "#expVar-1708939007 > div.xf-content-height > div > div:nth-child(3)",
          "#expVar-1708939007 > div.xf-content-height > div > div:nth-child(5)",
          "#expVar-1708939007 > div.xf-content-height > div > div:nth-child(7)"
        ],
        "https://www.jackson.com/financial-professional/bank.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.full-width-image-buffer.v1"
        ],
        "https://www.jackson.com/financial-professional/bank/referral.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
        ],
        "https://www.jackson.com/financial-professional/contact-us.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.contact-us.v1 > div > div.contact-locations > div > div > div.contact-locations__state.contact-locations__state--tennessee > div > div.contact-locations__title"
        ],
        "https://www.jackson.com/financial-professional/credit-union.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.full-width-image-buffer.v1"
        ],
        "https://www.jackson.com/financial-professional/credit-union/referral.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
        ],
        "https://www.jackson.com/financial-professional/independent.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.full-width-image-buffer.v1"
        ],
        "https://www.jackson.com/financial-professional/insurance-professional.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.full-width-image-buffer.v1"
        ],
        "https://www.jackson.com/financial-professional/regional.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.full-width-image-buffer.v1"
        ],
        "https://www.jackson.com/financial-professional/ria-and-wealth-manager.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.full-width-image-buffer.v1"
        ],
        "https://www.jackson.com/financial-professional/why-jackson/financial-strength.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6)"
        ],
        "https://www.jackson.com/financial-professional/why-jackson/value-added-services.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.full-width-image-buffer.v1"
        ],
        "https://www.jackson.com/financial-professional/wirehouse.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.full-width-image-buffer.v1"
        ]
      }
    },
    {
      "name": "contact-us",
      "instances": [
        "div.contact-reason > div",
        "div.contact-us__two-column"
      ],
      "pageInstances": {
        "https://www.jackson.com/financial-professional/contact-us.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.contact-us.v1 > div > div.contact-reason > div:nth-child(1)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.contact-us.v1 > div > div.contact-reason > div:nth-child(2)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.contact-us.v1 > div > div.contact-us__two-column"
        ]
      }
    },
    {
      "name": "account-form",
      "instances": [
        "div.wholesaler-search.base-version > div > form",
        "div.flexible-width-container__columns.full-width > div > div > div > form"
      ],
      "pageInstances": {
        "https://www.jackson.com/financial-professional/find-your-wholesaler.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.wholesaler-search.base-version > div > form"
        ],
        "https://www.jackson.com/financial-professional/accessibility.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.flexible-width-container.v1 > div > div > div.flexible-width-container__columns.full-width > div > div > div > form"
        ]
      }
    },
    {
      "name": "article-filter",
      "instances": [
        "div.article-gallery__header"
      ],
      "pageInstances": {
        "https://www.jackson.com/financial-professional/resources/retirement-articles.html": [
          "#articleList1404948799 > div > div.article-gallery__header"
        ]
      }
    },
    {
      "name": "cards-article",
      "instances": [
        "div.article-gallery__cards"
      ],
      "pageInstances": {
        "https://www.jackson.com/financial-professional/resources/retirement-articles.html": [
          "#articleList1404948799 > div > div.article-gallery__cards"
        ]
      }
    },
    {
      "name": "pagination",
      "instances": [
        "div.article-gallery__footer > div > nav"
      ],
      "pageInstances": {
        "https://www.jackson.com/financial-professional/resources/retirement-articles.html": [
          "#articleList1404948799 > div > div.article-gallery__footer > div > nav"
        ]
      }
    },
    {
      "name": "integration-filter",
      "instances": [
        "div.integrations-filter-container"
      ],
      "pageInstances": {
        "https://www.jackson.com/financial-professional/ria-and-wealth-manager/integrations.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.resource-filter-listing.base-version > div > div > fieldset > div.integrations-filter-container"
        ]
      }
    },
    {
      "name": "cards-partner",
      "instances": [
        "div.resource-filter-listing__block-wrapper",
        "div.resource-filter-listing__additional-options-block-wrapper"
      ],
      "pageInstances": {
        "https://www.jackson.com/financial-professional/ria-and-wealth-manager/integrations.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.resource-filter-listing.base-version > div > div > div.resource-filter-listing__main-container > div.resource-filter-listing__block-wrapper",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.resource-filter-listing.base-version > div > div > div.resource-filter-listing__main-container > div.resource-filter-listing__additional-options-block-wrapper"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "s1",
      "name": "experiencefragment",
      "selector": [
        "div.experiencefragment"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s2",
      "name": "content-wrapper",
      "selector": [
        "div.content-wrapper.v1"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s3",
      "name": "section",
      "selector": [
        "#background-mask"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s4",
      "name": "section",
      "selector": [
        "#cludoSearchProperties"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s5",
      "name": "div",
      "selector": [
        "body > div:nth-of-type(5)"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s6",
      "name": "div",
      "selector": [
        "body > div:nth-of-type(6)"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.jackson.com/financial-professional/annuity-products/client-needs.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/financial-professional/annuity-products/client-needs/growth-potential.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/financial-professional/annuity-products/client-needs/legacy-planning.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/financial-professional/annuity-products/client-needs/lifetime-income.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/financial-professional/annuity-products/client-needs/protection-options.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/annuity-products/client-needs/tax-deferral.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#obbba-resources-tab > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3)",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/financial-professional/annuity-products/fee-based-annuities.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/financial-professional/annuity-products/fixed-annuities.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/financial-professional/annuity-products/fixed-index-annuities.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/financial-professional/annuity-products/registered-index-linked-annuities.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/financial-professional/annuity-products/variable-annuities.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/financial-professional/bank.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/bank/referral.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/contact-us.html": [
      "html > body:nth-child(2) > div:nth-child(18)",
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/credit-union.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/credit-union/referral.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/find-your-wholesaler.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/independent.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/insurance-professional.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/regional.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/resources/advisor-experience-updates.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.content-wrapper.v1 > section:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3)",
      "div.content-wrapper.v1 > section:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3)",
      "div.content-wrapper.v1 > section:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3)",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/financial-professional/resources/annuity-calculator-and-tools.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/resources/client-resources.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/financial-professional/resources/retirement-articles.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/resources/retirement-research.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/ria-and-wealth-manager.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/ria-and-wealth-manager/integrations.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/ria-and-wealth-manager/making-it-easier.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.content-wrapper.v1 > section:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3)",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/financial-professional/ria-and-wealth-manager/ria-academy.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/sitemap.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/why-jackson/customer-care.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/why-jackson/financial-strength.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/why-jackson/value-added-services.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/why-jackson/wholesaler-support.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/wirehouse.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/accessibility.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(23)",
      "html > body:nth-child(2) > div:nth-child(27)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  },
  "fragmentBlocks": [
    {
      "name": "hero-banner",
      "selector": "div.image-herospace"
    },
    {
      "name": "cards-product",
      "selector": "div.card-container.v1 div.card-container__cards"
    },
    {
      "name": "cards-product",
      "selector": "div.promo-card-wrapper"
    },
    {
      "name": "cards-icon",
      "selector": "div.cta-icon-card-wrapper"
    },
    {
      "name": "cards-icon",
      "selector": "div.cta-list-wrapper"
    },
    {
      "name": "columns-feature",
      "selector": "div.feature-50-50.v1"
    },
    {
      "name": "cards-product",
      "selector": "div.cta-product-card-wrapper"
    }
  ]
};

const parsers = {
  'columns-feature': columnsFeatureParser,
  'embed-video': embedVideoParser,
  'cards-icon': cardsIconParser,
  'cards-product': cardsProductParser,
  'tabs-section': tabsSectionParser,
  'contact-form': contactFormParser,
  'hero-banner': heroBannerParser,
  'contact-us': contactUsParser,
  'account-form': accountFormParser,
  'article-filter': articleFilterParser,
  'cards-article': cardsArticleParser,
  'pagination': paginationParser,
  'integration-filter': integrationFilterParser,
  'cards-partner': cardsPartnerParser,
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
