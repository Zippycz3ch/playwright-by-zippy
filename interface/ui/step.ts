import { test } from '@playwright/test';

// Boxed so failures point at the calling test line, not the page object internals.
export function uiStep<T>(title: string, body: () => Promise<T>): Promise<T> {
    return test.step(title, body, { box: true });
}
