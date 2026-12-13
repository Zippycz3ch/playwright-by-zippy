import { test } from '@playwright/test';
import { uniqueUsername } from '../../../interface/api/actions/userHelpers';
import { expectUserCreationError, postUsers } from '../../../interface/api/ep/users/postUsers';
import { createUserExpectations } from './createUserExpectations';

test.describe('POST /api/users - Data Driven', { tag: '@api' }, () => {
    for (const { name, username, password, expected } of createUserExpectations) {
        test(name, async () => {
            const credentials = { username: username ?? uniqueUsername(), password };
            if (expected.status === 201) {
                await postUsers(credentials);
            } else {
                await expectUserCreationError(credentials, expected);
            }
        });
    }
});
