/* Which small picture stands for a company's pattern. */
export const kindOf = pattern => ['kappa', 'lambda', 'star', 'batch'].find(k => pattern.toLowerCase().includes(k)) || 'streaming'
export const KIND_LINK = { kappa: '/architectures/kappa', lambda: '/architectures/lambda', batch: '/architectures/batch', streaming: '/architectures/streaming', star: '/architectures/schemas/star' }
export const KIND_NAME = { kappa: 'Kappa', lambda: 'Lambda', batch: 'Batch', streaming: 'Streaming', star: 'Star schema' }
