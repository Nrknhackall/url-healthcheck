const DEFAULT_DEGRADED_AFTER_MS = 1_000;
const DEFAULT_UNHEALTHY_AFTER_MS = 5_000;

export function classify(
  response,
  {
    degradedAfterMs = DEFAULT_DEGRADED_AFTER_MS,
    unhealthyAfterMs = DEFAULT_UNHEALTHY_AFTER_MS,
  } = {},
) {
  if (!Number.isFinite(response.durationMs) || response.durationMs < 0) {
    throw new TypeError('durationMs must be a finite, non-negative number');
  }

  if (
    !Number.isFinite(degradedAfterMs) ||
    degradedAfterMs < 0 ||
    !Number.isFinite(unhealthyAfterMs) ||
    unhealthyAfterMs <= degradedAfterMs
  ) {
    throw new RangeError('latency thresholds must be finite and unhealthyAfterMs must exceed degradedAfterMs');
  }

  let status;
  if (response.status >= 500) {
    status = response.durationMs >= unhealthyAfterMs ? 'unhealthy' : 'degraded';
  } else if (response.status >= 200 && response.status < 400) {
    status = response.durationMs >= unhealthyAfterMs
      ? 'unhealthy'
      : response.durationMs >= degradedAfterMs
        ? 'degraded'
        : 'healthy';
  } else {
    status = 'unhealthy';
  }

  return { ...response, status };
}
