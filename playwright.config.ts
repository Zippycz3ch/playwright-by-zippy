import path from 'node:path';
import { defineConfig, devices } from '@playwright/test';
import { config } from 'dotenv';
import { getBaseURL, getReportEnvironment } from './config';

const { error } = config({ path: path.resolve(__dirname, '.env'), quiet: true });
if (error && (!('code' in error) || error.code !== 'ENOENT')) {
  throw error;
}

const artifactsDir = path.resolve(__dirname, process.env.TEST_ARTIFACTS_DIR ?? '.');
const ci = Boolean(process.env.CI);

export default defineConfig({
  testDir: './tests',
  outputDir: path.join(artifactsDir, 'test-results'),
  fullyParallel: true,
  forbidOnly: ci,
  retries: ci ? 2 : 0,
  workers: ci ? 1 : undefined,
  reporter: [
    ['line'],
    ['allure-playwright', {
      detail: false,
      reportMatchers: true,
      resultsDir: path.join(artifactsDir, 'allure-results'),
      globalLabels: { environment: getReportEnvironment() }
    }]
  ],
  use: {
    baseURL: getBaseURL(),
    trace: 'on',
    video: 'on'
  },
  projects: [
    { name: 'API', testDir: './tests/api' },
    { name: 'UI', testDir: './tests/ui', use: devices['Desktop Chrome'] },
    { name: 'Scenarios', testDir: './tests/scenarios', use: devices['Desktop Chrome'] }
  ]
});
