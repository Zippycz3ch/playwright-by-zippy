import type { JSONSchemaType } from 'ajv';

export const quotesSchema: JSONSchemaType<{ quotes: string[] }> = {
    type: "object",
    properties: {
        quotes: {
            type: "array",
            minItems: 1,
            items: {
                type: "string",
                minLength: 1
            }
        }
    },
    required: ["quotes"]
};
