const COUNTER_URL = "https://counterapi.com/api/jinglenote/view/cards-delivered";

let pageVisitRequest;

export function countWebsiteVisit() {
  if (!pageVisitRequest) {
    pageVisitRequest = fetch(COUNTER_URL, {
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    }).then(async (response) => {
      if (!response.ok) {
        throw new Error(`CounterAPI request failed (${response.status})`);
      }

      const result = await response.json();
      if (!Number.isFinite(Number(result.value))) {
        throw new Error("CounterAPI returned an invalid count");
      }

      return Number(result.value);
    });
  }

  return pageVisitRequest;
}
