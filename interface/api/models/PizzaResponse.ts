interface CatalogItem {
    ID: number;
    name: string;
    caloriesPerSlice: number;
}

export type Dough = CatalogItem;

export interface Ingredient extends CatalogItem {
    vegetarian: boolean;
}

export interface PizzaResponse {
    pizza: {
        id: number;
        name: string;
        dough: Dough;
        ingredients: Ingredient[];
        tool: string;
    };
    calories: number;
    vegetarian: boolean;
}
