import { checkResponse, compileSchema } from '../../common/checks';
import { request } from '../../common/request';
import { doughsSchema } from '../../schemas/doughs';

const validateDoughs = compileSchema(doughsSchema);

export async function getDoughs(token: string) {
    const result = await request('/api/doughs', { token });
    return checkResponse(result, 200, 1600, validateDoughs, 'dough catalog');
}
