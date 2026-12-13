import type { JSONSchemaType } from 'ajv';
import type { Dough } from '../models/PizzaResponse';

export const doughSchema: JSONSchemaType<Dough> = {
    type: 'object',
    properties: {
        ID: { type: 'integer' },
        name: { type: 'string', minLength: 1 },
        caloriesPerSlice: { type: 'integer', minimum: 0 }
    },
    required: ['ID', 'name', 'caloriesPerSlice']
};

export const doughsSchema: JSONSchemaType<{ doughs: Dough[] }> = {
    type: 'object',
    properties: {
        doughs: {
            type: 'array',
            items: doughSchema,
            minItems: 1
        }
    },
    required: ['doughs']
};
