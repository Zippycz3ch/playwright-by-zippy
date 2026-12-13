import { test } from '@playwright/test';
import { getBaseURL } from '../../../config';
import { reportRequest, reportResponse } from './reporting';

export interface ApiResult {
    status: number;
    durationMs: number;
    data: unknown;
}

interface RequestOptions {
    method?: 'GET' | 'POST';
    token?: string;
    body?: object;
}

export function request(endpoint: string, { method = 'GET', token, body }: RequestOptions = {}): Promise<ApiResult> {
    return test.step(`${method} ${endpoint}`, async () => {
        const headers = new Headers({ Accept: 'application/json' });
        if (token !== undefined) headers.set('Authorization', `token ${token}`);
        if (body !== undefined) headers.set('Content-Type', 'application/json');

        const url = `${getBaseURL()}${endpoint}`;
        await reportRequest(url, method, headers, body);

        const start = performance.now();
        const response = await fetch(url, { method, headers, body: JSON.stringify(body) });
        const durationMs = performance.now() - start;
        const status = response.status;

        await reportResponse(url, response, durationMs);

        const contentType = response.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase();
        const data: unknown = contentType === 'application/json' ? await response.json() : await response.text();
        return { status, durationMs, data };
    });
}
