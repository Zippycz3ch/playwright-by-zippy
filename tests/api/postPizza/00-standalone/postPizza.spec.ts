import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import * as allure from 'allure-js-commons';
import { getBaseURL } from '../../../../config';
import { apiToken } from '../../../../interface/api/common/accounts';
import { reportRequest, reportResponse } from '../../../../interface/api/common/reporting';
import { pizzaSchema } from '../../../../interface/api/schemas/pizza';
import { allureSeverity } from '../../../allure';

test('POST /api/pizza returns a recommendation (standalone)', { tag: '@api', ...allureSeverity('blocker', { layer: 'integration', epic: 'Ordering', feature: 'Pizza recommendation', story: 'Recommend a pizza' }) }, async () => {
    await allure.description('Send an authenticated pizza request with no restrictions and verify the response status, latency, and complete recommendation contract using fetch and AJV directly.');
    await allure.expectedResult('HTTP 200 in less than 1600 ms, with a JSON body matching the pizza recommendation schema.');

    const { response, durationMs } = await test.step('POST /api/pizza', async () => {
        const url = `${getBaseURL()}/api/pizza`;
        const headers = new Headers({
            'Content-Type': 'application/json',
            Authorization: `token ${apiToken}`
        });
        await reportRequest(url, 'POST', headers, {});
        const start = performance.now();
        const response = await fetch(url, {
            method: 'POST',
            headers,
            body: '{}'
        });
        const durationMs = performance.now() - start;
        await reportResponse(url, response, durationMs);
        return { response, durationMs };
    });

    await test.step('Expect HTTP status 200', () => {
        expect(response.status, 'HTTP status must be 200').toBe(200);
    });
    await test.step('Expect response time < 1600 ms', () => {
        expect(durationMs, 'Response must complete in less than 1600 ms').toBeLessThan(1600);
    });
    await test.step('Expect response to match the pizza recommendation schema', async () => {
        await allure.attachment('Expected JSON schema', JSON.stringify(pizzaSchema, null, 2), allure.ContentType.JSON);
        const data: unknown = await response.json();
        const ajv = new Ajv({ allErrors: true, strict: true });
        const validate = ajv.compile(pizzaSchema);
        if (!validate(data)) {
            throw new Error(`Response schema validation failed: ${ajv.errorsText(validate.errors)}`);
        }
    });
});
