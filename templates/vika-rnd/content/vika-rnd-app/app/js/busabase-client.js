import { createBusabaseClient } from '../vendor/vikabase-sdk.js';
export function createRuntimeClient() { return createBusabaseClient({ baseUrl: window.location.origin }); }
