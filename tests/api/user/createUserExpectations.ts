import type { SeverityLevel } from '../../allure';

interface CreateUserTestCase {
    name: string;
    severity: SeverityLevel;
    username?: string;
    password: string;
    expected: { status: 201 } | { status: 400; message: string } | { status: 500 };
}

export const createUserExpectations: CreateUserTestCase[] = [
    {
        name: 'Valid user credentials',
        severity: 'critical',
        password: '12345678',
        expected: { status: 201 }
    },
    {
        name: 'Valid password with special characters',
        severity: 'normal',
        password: 'P@ssw0rd!',
        expected: { status: 201 }
    },
    {
        name: 'Valid user with long password',
        severity: 'normal',
        password: 'VeryLongPassword123456789',
        expected: { status: 201 }
    },
    {
        name: 'User cannot be created with empty username',
        severity: 'critical',
        username: '',
        password: '12345678',
        expected: { status: 400, message: 'username field is empty' }
    },
    {
        name: 'User cannot be created with empty password',
        severity: 'critical',
        password: '',
        expected: { status: 400, message: 'password is empty' }
    },
    {
        name: 'User cannot be created with very long username',
        severity: 'normal',
        username: 'a'.repeat(200),
        password: '12345678',
        expected: { status: 400, message: 'username field is too long' }
    },
    {
        name: 'Overlong password returns the current QuickPizza server error',
        severity: 'minor',
        password: 'x'.repeat(500),
        expected: { status: 500 }
    },
    {
        name: 'Username validation runs when both fields are too long',
        severity: 'normal',
        username: 'b'.repeat(150),
        password: 'y'.repeat(300),
        expected: { status: 400, message: 'username field is too long' }
    }
];
