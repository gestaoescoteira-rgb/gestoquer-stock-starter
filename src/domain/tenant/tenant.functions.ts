import { createServerFn } from "@tanstack/react-start";

import { getActiveDemoTenant } from "@/server/services/tenant-service";

/**
 * Public development-only read endpoint for the fictional active Tenant.
 * Do not reuse this endpoint for private or real Tenant data without adding
 * the approved authentication and authorization boundary.
 */
export const getActiveDemoTenantFn = createServerFn({
  method: "GET",
}).handler(async () => getActiveDemoTenant());
