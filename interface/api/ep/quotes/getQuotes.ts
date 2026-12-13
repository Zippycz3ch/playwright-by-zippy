import { checkResponse, compileSchema } from '../../common/checks';
import { request } from '../../common/request';
import { quotesSchema } from '../../schemas/quotes';

const validateQuotes = compileSchema(quotesSchema);

export async function getQuotes() {
    return checkResponse(await request('/api/quotes'), 200, 800, validateQuotes, 'quotes');
}
