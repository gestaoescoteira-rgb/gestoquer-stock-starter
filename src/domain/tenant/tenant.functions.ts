import { createServerFn } from "@tanstack/react-start";

import {
  getActiveDemoTenant,
  getDemoTenantById,
  listDemoTenants,
} from "@/server/services/tenant-service";

/**
 * Public development-only read endpoint for the fictional active Tenant.
 * Do not reuse this endpoint for private or real Tenant data without adding
 * the approved authentication and authorization boundary.
 */
export const getActiveDemoTenantFn = createServerFn({
  method: "GET",
}).handler(async () => getActiveDemoTenant());

/** Returns the fictional Tenant choices available in the development UI. */
export const listDemoTenantsFn = createServerFn({
  method: "GET",
}).handler(async () => listDemoTenants());

/**
 * Resolves a user-selected fictional Tenant.
 * This endpoint exposes only seeded demonstration records and does not establish
 * an authenticated session, authorization, or production Tenant context.
 */
export const getDemoTenantByIdFn = createServerFn({
  method: "POST",
})
  .inputValidator((data: { tenantId: string }) => data)
  .handler(async ({ data }) => getDemoTenantById(data.tenantId));
