import type { JSONSchemaType } from 'ajv';

export const errorSchema: JSONSchemaType<{ error: string }> = {
    type: "object",
    properties: {
        error: { type: "string", minLength: 1 }
    },
    required: ["error"],
    additionalProperties: false
};
