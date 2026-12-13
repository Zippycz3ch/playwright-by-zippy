import type { JSONSchemaType } from 'ajv';
import type { PizzaResponse } from '../models/PizzaResponse';
import { doughSchema } from './doughs';

export const pizzaSchema: JSONSchemaType<PizzaResponse> = {
    type: "object",
    properties: {
        pizza: {
            type: "object",
            properties: {
                id: { type: "integer" },
                name: { type: "string", minLength: 1 },
                dough: doughSchema,
                ingredients: {
                    type: "array",
                    minItems: 1,
                    items: {
                        type: "object",
                        properties: {
                            ID: { type: "integer" },
                            name: { type: "string", minLength: 1 },
                            caloriesPerSlice: { type: "integer", minimum: 0 },
                            vegetarian: { type: "boolean" }
                        },
                        required: ["ID", "name", "caloriesPerSlice", "vegetarian"]
                    }
                },
                tool: { type: "string", minLength: 1 }
            },
            required: ["id", "name", "dough", "ingredients", "tool"]
        },
        calories: { type: "integer", minimum: 0 },
        vegetarian: { type: "boolean" }
    },
    required: ["pizza", "calories", "vegetarian"]
};
