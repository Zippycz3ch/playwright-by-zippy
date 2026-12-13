export interface CreateUserRequest {
    username: string;
    password: string;
}

export interface CreateUserResponse {
    id: number;
    username: string;
}

export interface LoginResponse {
    token: string;
}