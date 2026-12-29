import { createBusabaseClient } from "../vendor/vikabase-sdk.js";
/** @returns {import('vikabase-sdk').BusabaseClient} */
export const createRuntimeClient = () =>
  createBusabaseClient({ baseUrl: window.location.origin });
