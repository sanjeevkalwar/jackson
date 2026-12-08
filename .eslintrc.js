module.exports = {
  root: true,
  extends: [
    'airbnb-base',
    'plugin:json/recommended',
    'plugin:xwalk/recommended',
  ],
  env: {
    browser: true,
  },
  parser: '@babel/eslint-parser',
  parserOptions: {
    allowImportExportEverywhere: true,
    sourceType: 'module',
    requireConfigFile: false,
  },
  rules: {
    'import/extensions': ['error', { js: 'always' }], // require js file extensions in imports
    'linebreak-style': ['error', 'unix'], // enforce unix linebreaks
    'no-param-reassign': [2, { props: false }], // allow modifying properties of param
    // data tables on the site (fund literature, forms library, index rates) have 5-12 columns;
    // table-comparison offers row models up to 12 cells so no column is dropped
    'xwalk/max-cells': ['error', {
      'table-comparison-col-5': 5,
      'table-comparison-col-6': 6,
      'table-comparison-col-7': 7,
      'table-comparison-col-8': 8,
      'table-comparison-col-12': 12,
    }],
  },
};
