import path from 'node:path';

const artifactsDir = process.env.TEST_ARTIFACTS_DIR ?? '.';

export default {
  name: 'QuickPizza Playwright Report',
  output: path.join(artifactsDir, 'allure-report'),
  resultsDir: path.join(artifactsDir, 'allure-results'),
  plugins: {
    awesome: {
      options: {
        singleFile: true,
        reportLanguage: 'en'
      },
    },
  },
};
