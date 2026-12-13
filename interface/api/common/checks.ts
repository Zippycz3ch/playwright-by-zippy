import { expect, test } from '@playwright/test';
import Ajv, { type JSONSchemaType, type ValidateFunction } from 'ajv';
import addFormats from 'ajv-formats';
import type { ApiResult } from './request';
import { errorSchema } from '../schemas/error';

const ajv = new Ajv({ allErrors: true, strict: true });
addFormats(ajv);

export function compileSchema<T>(schema: JSONSchemaType<T>): ValidateFunction<T> {
    return ajv.compile(schema);
}

export function checkStatus(result: ApiResult, status: number, maxDurationMs: number): Promise<void> {
    return test.step(`Verify HTTP ${status}`, () => {
        expect(result.status, 'HTTP status').toBe(status);
        expect(result.durationMs, 'Response time in ms').toBeLessThan(maxDurationMs);
    });
}

export async function checkResponse<T>(
    result: ApiResult,
    status: number,
    maxDurationMs: number,
    validate: ValidateFunction<T>
): Promise<T> {
    await checkStatus(result, status, maxDurationMs);
    return test.step('Validate response schema', () => {
        const { data } = result;
        if (!validate(data)) {
            throw new Error(`Response schema validation failed: ${ajv.errorsText(validate.errors)}`);
        }
        return data;
    });
}

export async function checkUnauthorized(result: ApiResult): Promise<void> {
    const { error } = await checkResponse(result, 401, 800, validateError);
    expect(error).toBe('authentication failed');
}

export const validateError = compileSchema(errorSchema);
