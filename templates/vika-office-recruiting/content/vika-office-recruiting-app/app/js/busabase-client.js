import { createBusabaseClient } from "../vendor/vikabase-sdk.js";
/** @returns {import('vikabase-sdk').BusabaseClient} */
export function createRuntimeClient() {
  return createBusabaseClient({ baseUrl: window.location.origin });
}
