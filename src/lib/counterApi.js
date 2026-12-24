const COUNTER_URL = "https://abacus.jasoncameron.dev/hit/jinglenote/cards-delivered";

let pageVisitRequest;

function requestCounterValue() {
  return fetch(COUNTER_URL, {
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  }).then(async (response) => {
    if (!response.ok) {
      throw new Error(`Counter request failed (${response.status})`);
    }

    const result = await response.json();
    const value = Number(result?.value);
    if (!Number.isFinite(value)) {
      throw new Error("Counter returned an invalid count");
    }

    return value;
  });
}

export function countWebsiteVisit() {
  if (!pageVisitRequest) {
    pageVisitRequest = requestCounterValue().catch((error) => {
      // Allow a later mount to retry instead of caching the failure forever.
      pageVisitRequest = undefined;
      throw error;
    });
  }

  return pageVisitRequest;
}
