// The browser entry for app/vendor/vikabase-sdk.js (`pnpm run build:sdk`).
// The page and the trusted skill process import the same bundle, so both talk to
// VikaBase through one copy of the SDK.
export { createBusabaseClient, getRecordByField } from "vikabase-sdk";
export {
  detectAirAppRuntime,
  inspectProvisionedResources,
  provisionDeclaredResources,
  shouldUseLocalAirAppGateway,
  toAirAppWriteOutcome,
} from "vikabase-sdk/airapp";
