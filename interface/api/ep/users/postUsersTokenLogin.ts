import { checkResponse, checkUnauthorized, compileSchema } from '../../common/checks';
import { request } from '../../common/request';
import type { CreateUserRequest } from '../../models/UserData';
import { loginSchema } from '../../schemas/login';

const validateLogin = compileSchema(loginSchema);

function requestLogin(body: CreateUserRequest) {
    return request('/api/users/token/login', { method: 'POST', body });
}

export async function postUsersTokenLogin(credentials: CreateUserRequest) {
    return checkResponse(await requestLogin(credentials), 200, 1600, validateLogin, 'login token');
}

export async function expectLoginUnauthorized(credentials: CreateUserRequest) {
    await checkUnauthorized(await requestLogin(credentials));
}
