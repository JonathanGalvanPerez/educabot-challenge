export const validateMetricsGetInput = (query: any): { author: string } => {
    if(query.author && typeof query.author !== 'string') {
        throw new Error('Invalid or missing author parameter');
    }
    return { author: query.author };
}