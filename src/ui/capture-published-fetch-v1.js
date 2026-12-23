// Loads the published Showcase files. A single transient server error must not
// leave the editor without creatures: bounded parallelism, retries, then the
// last good copy kept by the browser.
const RETRY_STATUS = new Set([408, 429, 500, 502, 503, 504]);

export function createCapturePublishedFetchV1({
  fetchImpl = (url, options) => fetch(url, options),
  delaysMs = [500, 1500, 4000],
  concurrency = 12,
  wait = ms => new Promise(resolve => setTimeout(resolve, ms))
} = {}) {
  let active = 0;
  const queue = [];

  // The body is read here so that a transfer cut halfway is retried too.
  async function attempt(url, cache) {
    const response = await fetchImpl(url, { cache });
    const body = await response.arrayBuffer();
    return new Response(body, { status: response.status, headers: response.headers });
  }

  async function load(url) {
    let response = null;
    let failure = null;
    for (let tryIndex = 0; tryIndex <= delaysMs.length; tryIndex += 1) {
      if (tryIndex > 0) await wait(delaysMs[tryIndex - 1]);
      try {
        response = await attempt(url, "no-cache");
        if (!RETRY_STATUS.has(response.status)) return response;
      } catch (error) {
        failure = error;
      }
    }
    try {
      const cached = await attempt(url, "force-cache");
      if (cached.ok) return cached;
    } catch (error) {
      failure = error;
    }
    if (response) return response;
    throw failure;
  }

  return async function capturePublishedFetchV1(url) {
    if (active >= concurrency) await new Promise(resolve => queue.push(resolve));
    else active += 1;
    try {
      return await load(url);
    } finally {
      // Hand the slot straight to the next waiting file.
      const next = queue.shift();
      if (next) next();
      else active -= 1;
    }
  };
}
