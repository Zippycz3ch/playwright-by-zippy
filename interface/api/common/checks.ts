import { expect, test } from '@playwright/test';
import Ajv, { type JSONSchemaType, type ValidateFunction } from 'ajv';
import addFormats from 'ajv-formats';
import * as allure from 'allure-js-commons';
import type { ApiResult } from './request';
import { errorSchema } from '../schemas/error';

const ajv = new Ajv({ allErrors: true, strict: true });
addFormats(ajv);

export function compileSchema<T>(schema: JSONSchemaType<T>): ValidateFunction<T> {
    return ajv.compile(schema);
}

export async function checkStatus(result: ApiResult, status: number, maxDurationMs: number): Promise<void> {
    await test.step(`Expect HTTP status ${status}`, () => {
        expect(result.status, `HTTP status must be ${status}`).toBe(status);
    });
    await test.step(`Expect response time < ${maxDurationMs} ms`, () => {
        expect(result.durationMs, `Response must complete in less than ${maxDurationMs} ms`).toBeLessThan(maxDurationMs);
    });
}

export async function checkResponse<T>(
    result: ApiResult,
    status: number,
    maxDurationMs: number,
    validate: ValidateFunction<T>,
    schemaName: string
): Promise<T> {
    await checkStatus(result, status, maxDurationMs);
    return test.step(`Expect response to match the ${schemaName} schema`, async () => {
        await allure.attachment('Expected JSON schema', JSON.stringify(validate.schema, null, 2), allure.ContentType.JSON);
        const { data } = result;
        if (!validate(data)) {
            throw new Error(`${schemaName} response schema validation failed: ${ajv.errorsText(validate.errors)}`);
        }
        return data;
    });
}

export async function checkUnauthorized(result: ApiResult): Promise<void> {
    const { error } = await checkResponse(result, 401, 800, validateError, 'API error');
    expect(error, 'Unauthorized response must explain that authentication failed').toBe('authentication failed');
}

export const validateError = compileSchema(errorSchema);
