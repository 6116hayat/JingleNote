const COUNTER_URL = "https://counterapi.com/api/jinglenote/view/cards-delivered";

let pageVisitRequest;

function requestCounterValue() {
  return new Promise((resolve, reject) => {
    const callbackName = `__jingleCardsDelivered_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const script = document.createElement("script");
    const url = new URL(COUNTER_URL);
    let timeoutId;

    const cleanup = () => {
      window.clearTimeout(timeoutId);
      delete window[callbackName];
      script.remove();
    };

    window[callbackName] = (result) => {
      const value = Number(result?.value);
      cleanup();
      if (!Number.isFinite(value)) {
        reject(new Error("CounterAPI returned an invalid count"));
        return;
      }
      resolve(value);
    };

    script.onerror = () => {
      cleanup();
      reject(new Error("CounterAPI could not be reached"));
    };

    url.searchParams.set("callback", callbackName);
    script.src = url.toString();
    timeoutId = window.setTimeout(() => {
      cleanup();
      reject(new Error("CounterAPI request timed out"));
    }, 10000);
    document.head.appendChild(script);
  });
}

export function countWebsiteVisit() {
  if (!pageVisitRequest) {
    pageVisitRequest = requestCounterValue();
  }

  return pageVisitRequest;
}
