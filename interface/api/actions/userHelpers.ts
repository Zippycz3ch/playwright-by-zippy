import { randomBytes } from 'node:crypto';
import { test } from '@playwright/test';
import { postUsers } from '../ep/users/postUsers';

export const demoCredentials = { username: 'default', password: '12345678' };

export function uniqueUsername() {
    return `user_${randomBytes(12).toString('hex')}`;
}

export function setupNewUser() {
    return test.step('Create a unique user via API', async () => {
        const credentials = { username: uniqueUsername(), password: randomBytes(16).toString('hex') };
        await postUsers(credentials);
        return credentials;
    });
}
