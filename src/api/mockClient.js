const LATENCY_MS = 400;

export function delay(ms = LATENCY_MS) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function mockRequest(handler) {
  await delay();
  return handler();
}
