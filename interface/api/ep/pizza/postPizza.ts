import { checkResponse, checkUnauthorized, compileSchema } from '../../common/checks';
import { request } from '../../common/request';
import type { PizzaRestrictions } from '../../models/PizzaRestrictions';
import { pizzaSchema } from '../../schemas/pizza';

const validatePizza = compileSchema(pizzaSchema);

function requestPizza(body: PizzaRestrictions, token?: string) {
    return request('/api/pizza', { method: 'POST', token, body });
}

export async function postPizza(token: string, restrictions: PizzaRestrictions = {}) {
    return checkResponse(await requestPizza(restrictions, token), 200, 1600, validatePizza, 'pizza recommendation');
}

export async function expectPizzaUnauthorized(restrictions: PizzaRestrictions = {}) {
    await checkUnauthorized(await requestPizza(restrictions));
}
