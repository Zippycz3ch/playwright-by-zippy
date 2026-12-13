import * as allure from 'allure-js-commons';

const visibleBodyEndpoints = new Set(['/api/pizza', '/api/doughs', '/api/quotes']);
const accountEndpoints = new Set(['/api/users', '/api/users/token/login']);
const publicAccountErrors = new Set(['authentication failed', 'username field is empty', 'username field is too long', 'password is empty']);
const redacted = '[redacted]';

function accountResponseBody(text: string): string {
    let data: unknown;
    try {
        data = JSON.parse(text);
    } catch (error) {
        if (!(error instanceof SyntaxError)) throw error;
        return JSON.stringify({ omitted: 'Invalid account response JSON' });
    }

    // Never echo arbitrary account fields or error messages from the server.
    if (typeof data !== 'object' || data === null || Array.isArray(data)) {
        return JSON.stringify({ omitted: 'Unexpected account response' });
    }
    const body = {
        ...('id' in data && typeof data.id === 'number' ? { id: data.id } : {}),
        ...('username' in data ? { username: redacted } : {}),
        ...('token' in data ? { token: redacted } : {}),
        ...('error' in data ? { error: typeof data.error === 'string' && publicAccountErrors.has(data.error) ? data.error : redacted } : {})
    };
    return JSON.stringify(Object.keys(body).length ? body : { omitted: 'Unexpected account response' }, null, 2);
}

export async function reportRequest(url: string, method: string, headers: Headers, body?: object): Promise<void> {
    const { pathname } = new URL(url);
    await allure.step(`Request: ${method} ${pathname}`, async (step) => {
        await step.parameter('Method', method);
        await step.parameter('URL', url);
        await step.parameter('Authentication', headers.has('authorization') ? 'Token (redacted)' : 'None');
        const contentType = headers.get('content-type');
        if (contentType) await step.parameter('Content-Type', contentType);

        if (body === undefined) {
            await step.parameter('Body', '(none)');
        } else if (visibleBodyEndpoints.has(pathname) || accountEndpoints.has(pathname)) {
            const safeBody = accountEndpoints.has(pathname) ? { username: redacted, password: redacted } : body;
            await allure.attachment('Request body', JSON.stringify(safeBody, null, 2), allure.ContentType.JSON);
        } else {
            await step.parameter('Body', 'Omitted: may contain credentials or personal data.');
        }
    });
}

export async function reportResponse(url: string, response: Response, durationMs: number): Promise<void> {
    const { pathname } = new URL(url);
    await allure.step(`Response: HTTP ${response.status} ${response.statusText}`.trim(), async (step) => {
        await step.parameter('HTTP status', String(response.status));
        await step.parameter('Duration (ms)', durationMs.toFixed(2));
        const contentType = response.headers.get('content-type');
        await step.parameter('Content-Type', contentType ?? '(none)');

        const isJson = contentType?.split(';', 1)[0].trim().toLowerCase() === 'application/json';
        if (response.body === null) {
            await step.parameter('Body', '(none)');
        } else if (isJson && visibleBodyEndpoints.has(pathname)) {
            const text = await response.clone().text();
            if (!text) {
                await step.parameter('Body', '(empty)');
                return;
            }
            let json: string;
            try {
                json = JSON.stringify(JSON.parse(text), null, 2);
            } catch (error) {
                if (!(error instanceof SyntaxError)) throw error;
                await step.parameter('Body', 'Omitted: expected valid JSON.');
                return;
            }
            await allure.attachment('Response body', json, allure.ContentType.JSON);
        } else if (isJson && accountEndpoints.has(pathname)) {
            const safeBody = accountResponseBody(await response.clone().text());
            await allure.attachment('Response body', safeBody, allure.ContentType.JSON);
        } else {
            await step.parameter('Body', 'Omitted: body is not approved for reporting or is not JSON.');
        }
    });
}
