import type { JSONSchemaType } from 'ajv';
import type { CreateUserResponse } from '../models/UserData';

export const userSchema: JSONSchemaType<CreateUserResponse> = {
    type: "object",
    properties: {
        id: { type: "integer", minimum: 1 },
        username: { type: "string", minLength: 1 }
    },
    required: ["id", "username"]
};
