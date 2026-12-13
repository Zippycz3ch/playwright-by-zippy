import type { JSONSchemaType } from 'ajv';
import type { LoginResponse } from '../models/UserData';

export const loginSchema: JSONSchemaType<LoginResponse> = {
    type: "object",
    properties: {
        token: { type: "string", minLength: 1 }
    },
    required: ["token"]
};
