import { test } from '@playwright/test';
import { uniqueUsername } from '../../../interface/api/actions/userHelpers';
import { expectUserCreationError, postUsers } from '../../../interface/api/ep/users/postUsers';
import { allureBehavior, allureSeverity } from '../../allure';
import { createUserExpectations } from './createUserExpectations';

test.describe('POST /api/users - Data Driven', { tag: '@api', ...allureBehavior({ layer: 'integration', epic: 'Accounts', feature: 'Registration', story: 'Create a user' }) }, () => {
    for (const { name, severity, username, password, expected } of createUserExpectations) {
        test(name, allureSeverity(severity), async () => {
            const credentials = { username: username ?? uniqueUsername(), password };
            if (expected.status === 201) {
                await postUsers(credentials);
            } else {
                await expectUserCreationError(credentials, expected);
            }
        });
    }
});
