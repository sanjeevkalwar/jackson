/* eslint-disable */
/* global WebImporter */

import columnsSidebarParser from './parsers/columns-sidebar.js';
import cardsProductParser from './parsers/cards-product.js';
import cardsToolParser from './parsers/cards-tool.js';
import heroPageParser from './parsers/hero-page.js';
import contactFormParser from './parsers/contact-form.js';
import embedVideoParser from './parsers/embed-video.js';
import heroBannerParser from './parsers/hero-banner.js';
import columnsFeatureParser from './parsers/columns-feature.js';
import cardsIconParser from './parsers/cards-icon.js';
import cardsVideoParser from './parsers/cards-video.js';
import tabsSectionParser from './parsers/tabs-section.js';
import accordionTilesParser from './parsers/accordion-tiles.js';
import productMatchGateParser from './parsers/product-match-gate.js';
import cardsArticleParser from './parsers/cards-article.js';
import tableComparisonParser from './parsers/table-comparison.js';
import integrationFilterParser from './parsers/integration-filter.js';
import cardsPartnerParser from './parsers/cards-partner.js';
import officeLocationsParser from './parsers/office-locations.js';
import cardsLeaderParser from './parsers/cards-leader.js';
import newsFilterParser from './parsers/news-filter.js';
import accordionToggleParser from './parsers/accordion-toggle.js';
import accountFormParser from './parsers/account-form.js';
import accordionImageParser from './parsers/accordion-image.js';
import jacksonCleanupTransformer from './transformers/jackson-cleanup.js';
import jacksonSectionsTransformer from './transformers/jackson-sections.js';

const PAGE_TEMPLATE = {
  "name": "content-page-sidebar",
  "urls": [
    "https://www.jackson.com/annuities.html",
    "https://www.jackson.com/annuities/benefits-of-annuities.html",
    "https://www.jackson.com/annuities/benefits-of-annuities/growth-potential.html",
    "https://www.jackson.com/annuities/benefits-of-annuities/income-protection.html",
    "https://www.jackson.com/annuities/benefits-of-annuities/legacy-benefits.html",
    "https://www.jackson.com/annuities/benefits-of-annuities/tax-deferral.html",
    "https://www.jackson.com/annuities/fixed-annuities.html",
    "https://www.jackson.com/annuities/fixed-index-annuities.html",
    "https://www.jackson.com/annuities/variable-annuities.html",
    "https://www.jackson.com/annuities/variable-annuities/investment-options.html",
    "https://www.jackson.com/cyber-security.html",
    "https://www.jackson.com/financial-professional/annuity-products.html",
    "https://www.jackson.com/financial-professional/annuity-products/product-match-pro.html",
    "https://www.jackson.com/financial-professional/get-appointed.html",
    "https://www.jackson.com/financial-professional/resources.html",
    "https://www.jackson.com/financial-professional/why-jackson.html",
    "https://www.jackson.com/financial-professionals.html",
    "https://www.jackson.com/financial-professionals/client-conversation-resources.html",
    "https://www.jackson.com/financial-professionals/insurance-professionals.html",
    "https://www.jackson.com/financial-professionals/tools/tax-deferral-calculator.html",
    "https://www.jackson.com/ria-and-wealth-managers.html",
    "https://www.jackson.com/ria-and-wealth-managers/fee-based-annuity-solutions.html",
    "https://www.jackson.com/ria-and-wealth-managers/integration-with-your-practice.html",
    "https://www.jackson.com/ria-and-wealth-managers/making-it-easier-to-do-business.html",
    "https://www.jackson.com/ria-and-wealth-managers/planning-tools-for-your-journey.html",
    "https://www.jackson.com/supplier-management.html",
    "https://www.jackson.com/the-jackson-difference.html",
    "https://www.jackson.com/the-jackson-difference/careers.html",
    "https://www.jackson.com/the-jackson-difference/corporate-responsibility.html",
    "https://www.jackson.com/the-jackson-difference/supporting-our-community.html",
    "https://www.jackson.com/the-jackson-difference/supporting-our-community/grant-application.html",
    "https://www.jackson.com/the-jackson-difference/who-we-are.html",
    "https://www.jackson.com/the-jackson-difference/who-we-are/jnam.html",
    "https://www.jackson.com/the-jackson-difference/who-we-are/jnam/investment-due-diligence.html",
    "https://www.jackson.com/the-jackson-difference/who-we-are/leaders.html",
    "https://www.jackson.com/the-jackson-difference/who-we-are/news.html",
    "https://www.jackson.com/your-financial-future.html",
    "https://www.jackson.com/your-financial-future/calculators-and-tools.html",
    "https://www.jackson.com/your-financial-future/educational-resources.html",
    "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement.html",
    "https://www.jackson.com/your-financial-future/retirement-statistics.html",
    "https://www.jackson.com/annuities/registered-index-linked-annuities.html",
    "https://www.jackson.com/financial-professionals/tools.html",
    "https://www.jackson.com/supplier-management/supplier-registration.html",
    "https://www.jackson.com/supplier-management/supplier-update-profile.html",
    "https://www.jackson.com/the-jackson-difference/environmental-social-governance.html",
    "https://www.jackson.com/the-jackson-difference/financial-strength.html",
    "https://www.jackson.com/the-jackson-difference/inclusion-and-engagement.html",
    "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/create-income-for-life.html",
    "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/grow-your-retirement-assets.html",
    "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/manage-market-volatility.html",
    "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/principal-protection.html",
    "https://www.jackson.com/your-financial-future/your-journey-to-financial-freedom.html",
    "https://www.jackson.com/financial-professionals/get-appointed.html"
  ],
  "description": "Standard content page with an image-and-title header beside a right-hand sidebar of links, followed by card grids, image promos and disclosure text",
  "blocks": [
    {
      "name": "columns-sidebar",
      "instances": [
        "div.aside-layout"
      ],
      "pageInstances": {
        "https://www.jackson.com/annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.aside-layout"
        ],
        "https://www.jackson.com/the-jackson-difference/supporting-our-community.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.aside-layout"
        ],
        "https://www.jackson.com/the-jackson-difference/financial-strength.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.aside-layout"
        ],
        "https://www.jackson.com/the-jackson-difference/inclusion-and-engagement.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.aside-layout"
        ]
      }
    },
    {
      "name": "cards-product",
      "instances": [
        "div.three-column"
      ],
      "pageInstances": {
        "https://www.jackson.com/annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(2) > div > div.two-column"
        ],
        "https://www.jackson.com/annuities/benefits-of-annuities/tax-deferral.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div > div > div"
        ],
        "https://www.jackson.com/financial-professional/annuity-products.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/ria-and-wealth-managers/making-it-easier-to-do-business.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div > div.layout-container > div > div.three-column"
        ],
        "https://www.jackson.com/ria-and-wealth-managers/planning-tools-for-your-journey.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2) > div > div.three-column"
        ],
        "https://www.jackson.com/the-jackson-difference/careers.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
        ],
        "https://www.jackson.com/your-financial-future/calculators-and-tools.html": [
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(2) > div > div > div > div > div.three-column"
        ],
        "https://www.jackson.com/annuities/registered-index-linked-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)"
        ],
        "https://www.jackson.com/financial-professionals/tools.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2) > div > div.three-column"
        ]
      }
    },
    {
      "name": "cards-tool",
      "instances": [],
      "pageInstances": {
        "https://www.jackson.com/annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(3)"
        ],
        "https://www.jackson.com/annuities/benefits-of-annuities/growth-potential.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
        ],
        "https://www.jackson.com/annuities/benefits-of-annuities/income-protection.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
        ],
        "https://www.jackson.com/annuities/benefits-of-annuities/legacy-benefits.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
        ],
        "https://www.jackson.com/annuities/benefits-of-annuities/tax-deferral.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
        ],
        "https://www.jackson.com/annuities/fixed-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)"
        ],
        "https://www.jackson.com/annuities/fixed-index-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)"
        ],
        "https://www.jackson.com/annuities/variable-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(8)"
        ],
        "https://www.jackson.com/financial-professionals/client-conversation-resources.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6)"
        ],
        "https://www.jackson.com/financial-professionals/tools/tax-deferral-calculator.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div.two-column"
        ],
        "https://www.jackson.com/ria-and-wealth-managers.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div.two-column"
        ],
        "https://www.jackson.com/ria-and-wealth-managers/making-it-easier-to-do-business.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div"
        ],
        "https://www.jackson.com/the-jackson-difference/careers.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(8) > div > div"
        ],
        "https://www.jackson.com/the-jackson-difference/supporting-our-community.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
        ],
        "https://www.jackson.com/the-jackson-difference/who-we-are.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div"
        ],
        "https://www.jackson.com/your-financial-future/calculators-and-tools.html": [
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.layout-container"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
        ],
        "https://www.jackson.com/your-financial-future/retirement-statistics.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
        ],
        "https://www.jackson.com/the-jackson-difference/financial-strength.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/create-income-for-life.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/grow-your-retirement-assets.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/manage-market-volatility.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/principal-protection.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
        ],
        "https://www.jackson.com/your-financial-future/your-journey-to-financial-freedom.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
        ],
        "https://www.jackson.com/financial-professionals/get-appointed.html": [
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(4)"
        ]
      }
    },
    {
      "name": "hero-page",
      "instances": [
        "div.herospace"
      ],
      "pageInstances": {
        "https://www.jackson.com/annuities/benefits-of-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.herospace"
        ],
        "https://www.jackson.com/annuities/benefits-of-annuities/growth-potential.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/annuities/benefits-of-annuities/income-protection.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/annuities/benefits-of-annuities/legacy-benefits.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/annuities/benefits-of-annuities/tax-deferral.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/annuities/fixed-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/annuities/fixed-index-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/annuities/variable-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/annuities/variable-annuities/investment-options.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/cyber-security.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/financial-professionals.html": [
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.herospace"
        ],
        "https://www.jackson.com/financial-professionals/client-conversation-resources.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/financial-professionals/insurance-professionals.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/financial-professionals/tools/tax-deferral-calculator.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/ria-and-wealth-managers.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/ria-and-wealth-managers/fee-based-annuity-solutions.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/ria-and-wealth-managers/integration-with-your-practice.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/ria-and-wealth-managers/making-it-easier-to-do-business.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/ria-and-wealth-managers/planning-tools-for-your-journey.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/supplier-management.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/the-jackson-difference.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div > section > div > div.herospace"
        ],
        "https://www.jackson.com/the-jackson-difference/careers.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/the-jackson-difference/corporate-responsibility.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/the-jackson-difference/supporting-our-community/grant-application.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/the-jackson-difference/who-we-are.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/the-jackson-difference/who-we-are/jnam.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/the-jackson-difference/who-we-are/jnam/investment-due-diligence.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/the-jackson-difference/who-we-are/leaders.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/the-jackson-difference/who-we-are/news.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.aside-layout > div > div > div.herospace"
        ],
        "https://www.jackson.com/your-financial-future.html": [
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.herospace",
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(3)",
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(4)",
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(5)",
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(6)"
        ],
        "https://www.jackson.com/your-financial-future/calculators-and-tools.html": [
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.herospace"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/your-financial-future/retirement-statistics.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/annuities/registered-index-linked-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/financial-professionals/tools.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/supplier-management/supplier-registration.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/supplier-management/supplier-update-profile.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/the-jackson-difference/environmental-social-governance.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/create-income-for-life.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/grow-your-retirement-assets.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/manage-market-volatility.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/principal-protection.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ],
        "https://www.jackson.com/your-financial-future/your-journey-to-financial-freedom.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
        ]
      }
    },
    {
      "name": "contact-form",
      "instances": [
        "div.background-container.base-version"
      ],
      "pageInstances": {
        "https://www.jackson.com/ria-and-wealth-managers.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)"
        ],
        "https://www.jackson.com/ria-and-wealth-managers/fee-based-annuity-solutions.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(9)"
        ],
        "https://www.jackson.com/ria-and-wealth-managers/integration-with-your-practice.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)"
        ],
        "https://www.jackson.com/ria-and-wealth-managers/making-it-easier-to-do-business.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)"
        ],
        "https://www.jackson.com/ria-and-wealth-managers/planning-tools-for-your-journey.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(8)"
        ]
      }
    },
    {
      "name": "embed-video",
      "instances": [
        "div.external.v1"
      ],
      "pageInstances": {
        "https://www.jackson.com/annuities/benefits-of-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.layout-container > div > div.one-column"
        ],
        "https://www.jackson.com/financial-professional/annuity-products.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.flexible-width-container.v1 > div > div > div.flexible-width-container__columns.full-width"
        ],
        "https://www.jackson.com/financial-professionals/client-conversation-resources.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div.one-column"
        ],
        "https://www.jackson.com/financial-professionals/tools/tax-deferral-calculator.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.background-container.base-version > div > div > div.external.v1"
        ]
      }
    },
    {
      "name": "hero-banner",
      "instances": [
        "div.background-container.base-version",
        "div.background-container",
        "div.step-progress-bar.base-version"
      ],
      "pageInstances": {
        "https://www.jackson.com/annuities/benefits-of-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(6)"
        ],
        "https://www.jackson.com/annuities/benefits-of-annuities/tax-deferral.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)"
        ],
        "https://www.jackson.com/annuities/variable-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.background-container.base-version"
        ],
        "https://www.jackson.com/financial-professionals/insurance-professionals.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
        ],
        "https://www.jackson.com/ria-and-wealth-managers.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.step-progress-bar.base-version"
        ],
        "https://www.jackson.com/ria-and-wealth-managers/fee-based-annuity-solutions.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6)"
        ],
        "https://www.jackson.com/ria-and-wealth-managers/integration-with-your-practice.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
        ],
        "https://www.jackson.com/ria-and-wealth-managers/making-it-easier-to-do-business.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
        ],
        "https://www.jackson.com/ria-and-wealth-managers/planning-tools-for-your-journey.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
        ],
        "https://www.jackson.com/the-jackson-difference.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div > section > div > div.background-container"
        ],
        "https://www.jackson.com/the-jackson-difference/supporting-our-community/grant-application.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
        ],
        "https://www.jackson.com/the-jackson-difference/who-we-are.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.background-container.base-version"
        ],
        "https://www.jackson.com/the-jackson-difference/who-we-are/jnam.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)"
        ],
        "https://www.jackson.com/the-jackson-difference/who-we-are/leaders.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)"
        ],
        "https://www.jackson.com/your-financial-future/calculators-and-tools.html": [
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(3)"
        ],
        "https://www.jackson.com/financial-professionals/tools.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
        ],
        "https://www.jackson.com/the-jackson-difference/inclusion-and-engagement.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/create-income-for-life.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/grow-your-retirement-assets.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/principal-protection.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
        ]
      }
    },
    {
      "name": "columns-feature",
      "instances": [
        "div.background-container.base-version",
        "div.comparison-highlight-layout",
        "div.partial-width-image-hero.v1",
        "div.feature-accordion.v1",
        "div.comparison-highlight-layout > div > div"
      ],
      "pageInstances": {
        "https://www.jackson.com/annuities/benefits-of-annuities/growth-potential.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.background-container.base-version",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.comparison-highlight-layout"
        ],
        "https://www.jackson.com/annuities/benefits-of-annuities/income-protection.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.background-container.base-version",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.comparison-highlight-layout"
        ],
        "https://www.jackson.com/annuities/benefits-of-annuities/legacy-benefits.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.background-container.base-version",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.comparison-highlight-layout"
        ],
        "https://www.jackson.com/annuities/fixed-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div"
        ],
        "https://www.jackson.com/annuities/fixed-index-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div",
          "#expVar-892326235 > div > div > div > div > div > div > div:nth-child(1)",
          "#expVar-892326235 > div > div > div > div > div > div > div:nth-child(6)",
          "#expVar-892326235 > div > div > div > div > div > div > div:nth-child(8)",
          "#expVar-892326235 > div > div > div > div > div > div > div:nth-child(13)"
        ],
        "https://www.jackson.com/annuities/variable-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div"
        ],
        "https://www.jackson.com/financial-professional/annuity-products.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.partial-width-image-hero.v1",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(8)"
        ],
        "https://www.jackson.com/financial-professional/annuity-products/product-match-pro.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.partial-width-image-hero.v1"
        ],
        "https://www.jackson.com/financial-professional/get-appointed.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.partial-width-image-hero.v1",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.feature-accordion.v1",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)"
        ],
        "https://www.jackson.com/financial-professional/resources.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.partial-width-image-hero.v1",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.flexible-width-container.v1"
        ],
        "https://www.jackson.com/financial-professional/why-jackson.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.partial-width-image-hero.v1",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
        ],
        "https://www.jackson.com/financial-professionals.html": [
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(3)",
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(4)"
        ],
        "https://www.jackson.com/financial-professionals/insurance-professionals.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
        ],
        "https://www.jackson.com/ria-and-wealth-managers.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.comparison-highlight-layout > div > div"
        ],
        "https://www.jackson.com/ria-and-wealth-managers/fee-based-annuity-solutions.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.comparison-highlight-layout",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(8)"
        ],
        "https://www.jackson.com/ria-and-wealth-managers/making-it-easier-to-do-business.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div:nth-child(1)",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div:nth-child(2)"
        ],
        "https://www.jackson.com/the-jackson-difference/corporate-responsibility.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div.comparison-highlight-layout",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div > div.comparison-highlight-layout",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div > div.comparison-highlight-layout",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div > div.comparison-highlight-layout"
        ],
        "https://www.jackson.com/the-jackson-difference/supporting-our-community/grant-application.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
        ],
        "https://www.jackson.com/the-jackson-difference/who-we-are/leaders.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement.html": [
          "#header_copy-1169627654 > div.child-items"
        ],
        "https://www.jackson.com/annuities/registered-index-linked-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div"
        ],
        "https://www.jackson.com/the-jackson-difference/environmental-social-governance.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div.comparison-highlight-layout",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div > div.comparison-highlight-layout",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div > div.comparison-highlight-layout",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div > div.comparison-highlight-layout"
        ],
        "https://www.jackson.com/the-jackson-difference/inclusion-and-engagement.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/create-income-for-life.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/grow-your-retirement-assets.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/manage-market-volatility.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.background-container.base-version"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/principal-protection.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
        ],
        "https://www.jackson.com/your-financial-future/your-journey-to-financial-freedom.html": [
          "#header_copy-1169627654 > div.child-items"
        ],
        "https://www.jackson.com/financial-professionals/get-appointed.html": [
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.background-container.base-version"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.background-container.base-version"
        ]
      }
    },
    {
      "name": "cards-icon",
      "instances": [
        "div.comparison-highlight-layout > div > div",
        "div.three-column",
        "div.carousel-card-container__content",
        "div.comparison-highlight-layout"
      ],
      "pageInstances": {
        "https://www.jackson.com/annuities/benefits-of-annuities/tax-deferral.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div > div.comparison-highlight-layout > div > div"
        ],
        "https://www.jackson.com/annuities/fixed-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div"
        ],
        "https://www.jackson.com/annuities/fixed-index-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div",
          "#jfia5-card > div > div > div.cta-section",
          "#jfiaa5-card > div > div > div.cta-section",
          "#jfia7-card > div > div > div.cta-section",
          "#jfiaa7-card > div > div > div.cta-section",
          "#jpa-card > div > div > div.cta-section",
          "#jia7-card > div > div > div.cta-section",
          "#jiaa7-card > div > div > div.cta-section",
          "#jia10-card > div > div > div.cta-section",
          "#jiaa10-card > div > div > div.cta-section",
          "#mp-card > div > div > div.cta-section",
          "#mpa-card > div > div > div.cta-section"
        ],
        "https://www.jackson.com/annuities/variable-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div"
        ],
        "https://www.jackson.com/financial-professional/get-appointed.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1"
        ],
        "https://www.jackson.com/financial-professional/resources.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.carousel-card-container.v1 > div > div > div.carousel-card-container__content"
        ],
        "https://www.jackson.com/financial-professional/why-jackson.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1"
        ],
        "https://www.jackson.com/financial-professionals.html": [
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.layout-container > div > div.two-column"
        ],
        "https://www.jackson.com/financial-professionals/insurance-professionals.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container"
        ],
        "https://www.jackson.com/ria-and-wealth-managers.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2) > div > div"
        ],
        "https://www.jackson.com/ria-and-wealth-managers/making-it-easier-to-do-business.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2) > div > div.three-column"
        ],
        "https://www.jackson.com/ria-and-wealth-managers/planning-tools-for-your-journey.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div > div > div > div.three-column",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)"
        ],
        "https://www.jackson.com/the-jackson-difference.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div > section > div > div:nth-child(3)",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div > section > div > div:nth-child(4)",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div > section > div > div:nth-child(5)",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div > section > div > div:nth-child(6)"
        ],
        "https://www.jackson.com/the-jackson-difference/careers.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.background-container.base-version > div > div > div > div > div.three-column"
        ],
        "https://www.jackson.com/the-jackson-difference/corporate-responsibility.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div.layout-container",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div > div.layout-container",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div > div.layout-container",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div > div.layout-container"
        ],
        "https://www.jackson.com/the-jackson-difference/supporting-our-community.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)"
        ],
        "https://www.jackson.com/the-jackson-difference/supporting-our-community/grant-application.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div > div.layout-container > div > div"
        ],
        "https://www.jackson.com/the-jackson-difference/who-we-are.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div.two-column"
        ],
        "https://www.jackson.com/the-jackson-difference/who-we-are/jnam.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div > div > div"
        ],
        "https://www.jackson.com/the-jackson-difference/who-we-are/jnam/investment-due-diligence.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div.three-column",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.background-container.base-version > div > div > div > div > div.two-column",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div"
        ],
        "https://www.jackson.com/the-jackson-difference/who-we-are/leaders.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container"
        ],
        "https://www.jackson.com/annuities/registered-index-linked-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div"
        ],
        "https://www.jackson.com/financial-professionals/tools.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div > div > div > div.three-column",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)"
        ],
        "https://www.jackson.com/the-jackson-difference/environmental-social-governance.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div.layout-container",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div > div.layout-container",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div > div.layout-container",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div > div.layout-container"
        ],
        "https://www.jackson.com/the-jackson-difference/inclusion-and-engagement.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div.three-column"
        ],
        "https://www.jackson.com/financial-professionals/get-appointed.html": [
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.comparison-highlight-layout",
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(3) > div > div"
        ]
      }
    },
    {
      "name": "cards-video",
      "instances": [
        "div.background-container.base-version"
      ],
      "pageInstances": {
        "https://www.jackson.com/annuities/benefits-of-annuities/tax-deferral.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div > div.background-container.base-version"
        ]
      }
    },
    {
      "name": "tabs-section",
      "instances": [
        "div.tab.v4.event-setup",
        "div.tab-container.v4"
      ],
      "pageInstances": {
        "https://www.jackson.com/annuities/fixed-annuities.html": [
          "#expVar-1936343968 > div > div > div > div.tab.v4.event-setup"
        ],
        "https://www.jackson.com/annuities/variable-annuities.html": [
          "#expVar-1023500558 > div > div > div > div.tab.v4.event-setup"
        ],
        "https://www.jackson.com/cyber-security.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.tab-container.v4"
        ],
        "https://www.jackson.com/financial-professionals/client-conversation-resources.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.tab-container.v4"
        ],
        "https://www.jackson.com/the-jackson-difference/careers.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.tab-container.v4 > div > div.tab.v4.event-setup"
        ],
        "https://www.jackson.com/your-financial-future/retirement-statistics.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.tab-container.v4 > div > div.tab.v4.event-setup"
        ],
        "https://www.jackson.com/annuities/registered-index-linked-annuities.html": [
          "#expVar-278421067 > div > div > div > div.tab.v4.event-setup"
        ]
      }
    },
    {
      "name": "accordion-tiles",
      "instances": [
        "div.three-column"
      ],
      "pageInstances": {
        "https://www.jackson.com/annuities/variable-annuities/investment-options.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div.three-column"
        ],
        "https://www.jackson.com/supplier-management.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2) > div > div.two-column"
        ]
      }
    },
    {
      "name": "product-match-gate",
      "instances": [
        "div.understanding-feature.v1"
      ],
      "pageInstances": {
        "https://www.jackson.com/financial-professional/annuity-products/product-match-pro.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.understanding-feature.v1"
        ]
      }
    },
    {
      "name": "cards-article",
      "instances": [
        "div.carousel-card-container__cards",
        "div.resource-container-wrapper"
      ],
      "pageInstances": {
        "https://www.jackson.com/financial-professional/resources.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.carousel-card-container.v1 > div > div > div.carousel-card-container__cards"
        ],
        "https://www.jackson.com/your-financial-future/educational-resources.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.resource-filters-gallery.base-version > div > div:nth-child(2) > div.resource-container-wrapper"
        ]
      }
    },
    {
      "name": "table-comparison",
      "instances": [
        "div.table.v3"
      ],
      "pageInstances": {
        "https://www.jackson.com/financial-professionals/insurance-professionals.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2) > div > div > div.table.v3"
        ],
        "https://www.jackson.com/ria-and-wealth-managers/fee-based-annuity-solutions.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.table.v3"
        ],
        "https://www.jackson.com/the-jackson-difference/careers.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div.two-column"
        ]
      }
    },
    {
      "name": "integration-filter",
      "instances": [
        "div.integrations-filter-container"
      ],
      "pageInstances": {
        "https://www.jackson.com/ria-and-wealth-managers/integration-with-your-practice.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div > div > div.integrations-filter-container"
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
        "https://www.jackson.com/ria-and-wealth-managers/integration-with-your-practice.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div > div > div.resource-filter-listing__main-container > div.resource-filter-listing__block-wrapper",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div > div > div.resource-filter-listing__main-container > div.resource-filter-listing__additional-options-block-wrapper"
        ]
      }
    },
    {
      "name": "office-locations",
      "instances": [
        "div.locations-row"
      ],
      "pageInstances": {
        "https://www.jackson.com/the-jackson-difference/careers.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.jackson-locations.base-version > div > div > div.locations-row"
        ]
      }
    },
    {
      "name": "cards-leader",
      "instances": [],
      "pageInstances": {
        "https://www.jackson.com/the-jackson-difference/who-we-are/jnam.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
        ]
      }
    },
    {
      "name": "news-filter",
      "instances": [
        "div.header-block"
      ],
      "pageInstances": {
        "https://www.jackson.com/the-jackson-difference/who-we-are/news.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.aside-layout > div > div > div.press-release-list.base-version > div > div > div.header-block"
        ]
      }
    },
    {
      "name": "accordion-toggle",
      "instances": [
        "div.accordion.base-version"
      ],
      "pageInstances": {
        "https://www.jackson.com/your-financial-future/educational-resources.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.accordion.base-version"
        ]
      }
    },
    {
      "name": "account-form",
      "instances": [
        "div.form"
      ],
      "pageInstances": {
        "https://www.jackson.com/supplier-management/supplier-registration.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div.one-column > div > div > div > div > div.form"
        ],
        "https://www.jackson.com/supplier-management/supplier-update-profile.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div.one-column > div > div > div > div > div.form"
        ]
      }
    },
    {
      "name": "accordion-image",
      "instances": [],
      "pageInstances": {
        "https://www.jackson.com/annuities/benefits-of-annuities.html": [
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(3)"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/create-income-for-life.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/grow-your-retirement-assets.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/manage-market-volatility.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div"
        ],
        "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/principal-protection.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div"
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
      "name": "div",
      "selector": [
        "body > div:nth-of-type(4)"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s5",
      "name": "body-content",
      "selector": [
        "div.body-content.base-version"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s6",
      "name": "content-wrapper",
      "selector": [
        "div.content-wrapper.v1"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s7",
      "name": "section",
      "selector": [
        "#background-mask"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s8",
      "name": "section",
      "selector": [
        "#cludoSearchProperties"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s9",
      "name": "div",
      "selector": [
        "body > div:nth-of-type(5)"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.jackson.com/annuities.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/annuities/benefits-of-annuities.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/annuities/benefits-of-annuities/growth-potential.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/annuities/benefits-of-annuities/income-protection.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/annuities/benefits-of-annuities/legacy-benefits.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/annuities/benefits-of-annuities/tax-deferral.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.body-content.base-version > section:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3)",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/annuities/fixed-annuities.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/annuities/fixed-index-annuities.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/annuities/variable-annuities.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/annuities/variable-annuities/investment-options.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/cyber-security.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.contents.bg-color > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(4) > div:nth-child(1) > div:nth-child(3)",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/financial-professional/annuity-products.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/financial-professional/annuity-products/product-match-pro.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/get-appointed.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professional/resources.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/financial-professional/why-jackson.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professionals.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/financial-professionals/client-conversation-resources.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#trust-owned-annuities-for-trustees",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/financial-professionals/insurance-professionals.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professionals/tools/tax-deferral-calculator.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/ria-and-wealth-managers.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/ria-and-wealth-managers/fee-based-annuity-solutions.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/ria-and-wealth-managers/integration-with-your-practice.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/ria-and-wealth-managers/making-it-easier-to-do-business.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.body-content.base-version > section:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3)",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/ria-and-wealth-managers/planning-tools-for-your-journey.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/supplier-management.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/the-jackson-difference.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/the-jackson-difference/careers.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/the-jackson-difference/corporate-responsibility.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/the-jackson-difference/supporting-our-community.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/the-jackson-difference/supporting-our-community/grant-application.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/the-jackson-difference/who-we-are.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/the-jackson-difference/who-we-are/jnam.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/the-jackson-difference/who-we-are/jnam/investment-due-diligence.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/the-jackson-difference/who-we-are/leaders.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/the-jackson-difference/who-we-are/news.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/calculators-and-tools.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/educational-resources.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/retirement-statistics.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/annuities/registered-index-linked-annuities.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/financial-professionals/tools.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/supplier-management/supplier-registration.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(19)",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/supplier-management/supplier-update-profile.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(20)",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/the-jackson-difference/environmental-social-governance.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(27)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/the-jackson-difference/financial-strength.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(27)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/the-jackson-difference/inclusion-and-engagement.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/create-income-for-life.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/grow-your-retirement-assets.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/manage-market-volatility.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/principal-protection.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/your-financial-future/your-journey-to-financial-freedom.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/financial-professionals/get-appointed.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  },
  "fragmentBlocks": [
    {
      "name": "cards-product",
      "selector": "div.cta-product-card-wrapper"
    }
  ]
};

const parsers = {
  'columns-sidebar': columnsSidebarParser,
  'cards-product': cardsProductParser,
  'cards-tool': cardsToolParser,
  'hero-page': heroPageParser,
  'contact-form': contactFormParser,
  'embed-video': embedVideoParser,
  'hero-banner': heroBannerParser,
  'columns-feature': columnsFeatureParser,
  'cards-icon': cardsIconParser,
  'cards-video': cardsVideoParser,
  'tabs-section': tabsSectionParser,
  'accordion-tiles': accordionTilesParser,
  'product-match-gate': productMatchGateParser,
  'cards-article': cardsArticleParser,
  'table-comparison': tableComparisonParser,
  'integration-filter': integrationFilterParser,
  'cards-partner': cardsPartnerParser,
  'office-locations': officeLocationsParser,
  'cards-leader': cardsLeaderParser,
  'news-filter': newsFilterParser,
  'accordion-toggle': accordionToggleParser,
  'account-form': accountFormParser,
  'accordion-image': accordionImageParser,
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
