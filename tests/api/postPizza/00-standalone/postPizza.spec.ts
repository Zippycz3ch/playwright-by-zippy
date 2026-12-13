import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import { getBaseURL } from '../../../../config';
import { apiToken } from '../../../../interface/api/common/accounts';
import { pizzaSchema } from '../../../../interface/api/schemas/pizza';

test('POST /api/pizza returns a recommendation (standalone)', { tag: '@api' }, async () => {
    const { response, durationMs } = await test.step('Send POST /api/pizza with fetch', async () => {
        const start = performance.now();
        const response = await fetch(`${getBaseURL()}/api/pizza`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `token ${apiToken}`
            },
            body: '{}'
        });
        return { response, durationMs: performance.now() - start };
    });

    await test.step('Verify HTTP status, timing, and JSON schema', async () => {
        expect(response.status).toBe(200);
        expect(durationMs, 'Response time in ms').toBeLessThan(1600);

        const data: unknown = await response.json();
        const ajv = new Ajv({ allErrors: true, strict: true });
        const validate = ajv.compile(pizzaSchema);
        if (!validate(data)) {
            throw new Error(`Response schema validation failed: ${ajv.errorsText(validate.errors)}`);
        }
    });
});
