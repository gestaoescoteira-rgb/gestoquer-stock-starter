import {
  requireTenantContext,
  type Tenant,
  type TenantContext,
} from "@/domain/tenant/tenant";
import { demoTenantContext } from "@/domain/tenant/demo-tenant";

import {
  developmentDatabase,
  type DevelopmentDatabase,
} from "../data/development-database";

/**
 * Resolves a Tenant through the simulated server-side data adapter.
 * This is development plumbing, not authentication or authorization.
 */
export function getTenantForContext(
  context: TenantContext | null | undefined,
  database: DevelopmentDatabase = developmentDatabase,
): Tenant {
  const activeContext = requireTenantContext(context);
  const tenant = database.tenants.findById(activeContext.tenantId);

  if (!tenant) {
    throw new Error("The active Tenant was not found in the simulated database.");
  }

  return tenant;
}

/** Returns the fixed fictional Tenant used by the development environment. */
export function getActiveDemoTenant(): Tenant {
  return getTenantForContext(demoTenantContext);
}
