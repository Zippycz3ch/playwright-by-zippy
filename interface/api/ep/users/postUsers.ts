import { expect } from '@playwright/test';
import { checkResponse, checkStatus, compileSchema, validateError } from '../../common/checks';
import { request } from '../../common/request';
import type { CreateUserRequest } from '../../models/UserData';
import { userSchema } from '../../schemas/user';

const validateUser = compileSchema(userSchema);

function requestUserCreation(body: CreateUserRequest) {
    return request('/api/users', { method: 'POST', body });
}

export async function postUsers(credentials: CreateUserRequest) {
    const user = await checkResponse(await requestUserCreation(credentials), 201, 1600, validateUser, 'created user');
    expect(user.username, 'Created account must use the requested username').toBe(credentials.username);
    return user;
}

export async function expectUserCreationError(credentials: CreateUserRequest, expected: { status: 400; message: string } | { status: 500 }) {
    const result = await requestUserCreation(credentials);
    if (expected.status === 500) {
        await checkStatus(result, 500, 1600);
    } else {
        const { error } = await checkResponse(result, 400, 800, validateError, 'API error');
        expect(error, 'Validation error must explain why the account cannot be created').toBe(expected.message);
    }
}
