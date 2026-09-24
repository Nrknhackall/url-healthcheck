export function classify(response) { const status = response.status >= 200 && response.status < 400 ? 'healthy' : response.status >= 500 ? 'degraded' : 'unhealthy'; return { ...response, status }; }
